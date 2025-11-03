import * as Asana from 'asana';
import { Ticket, MetricData, TrendDataPoint, CategoryData } from './mockData';
import { calculateBusinessHours } from './businessHours';

// Initialize Asana client
const client = Asana.ApiClient.instance;
const token = client.authentications['token'];
token.accessToken = import.meta.env.VITE_ASANA_ACCESS_TOKEN;

const tasksApiInstance = new Asana.TasksApi();
const workspacesApiInstance = new Asana.WorkspacesApi();
const projectsApiInstance = new Asana.ProjectsApi();

// Configuration from environment
const WORKSPACE_GID = import.meta.env.VITE_ASANA_WORKSPACE_GID;
const PROJECT_GIDS = import.meta.env.VITE_ASANA_PROJECT_GIDS?.split(',').filter(Boolean) || [];

// Map Asana task priority to numeric priority (1-11)
const mapPriority = (customFields: any[]): number => {
  const priorityField = customFields.find(f => f.name?.toLowerCase().includes('priority'));
  if (priorityField?.display_value) {
    // Try to extract numeric value
    const match = priorityField.display_value.match(/\d+/);
    if (match) return parseInt(match[0]);

    // Fallback mapping for text-based priorities
    const value = priorityField.display_value.toLowerCase();
    if (value.includes('critical') || value.includes('highest')) return 11;
    if (value.includes('high')) return 8;
    if (value.includes('medium')) return 5;
    if (value.includes('low')) return 3;
  }
  return 5; // default medium priority
};

// Map Asana task to platform (TIE or SFDC)
const mapPlatform = (customFields: any[], tags: any[]): 'TIE' | 'SFDC' => {
  // Check custom fields for platform
  const platformField = customFields.find(f =>
    f.name?.toLowerCase().includes('platform') ||
    f.name?.toLowerCase().includes('system')
  );

  if (platformField?.display_value) {
    const value = platformField.display_value.toLowerCase();
    if (value.includes('tie')) return 'TIE';
    if (value.includes('sfdc') || value.includes('salesforce')) return 'SFDC';
  }

  // Check tags
  const tag = tags.find(t =>
    t.name.toLowerCase().includes('tie') ||
    t.name.toLowerCase().includes('sfdc') ||
    t.name.toLowerCase().includes('salesforce')
  );

  if (tag) {
    const tagName = tag.name.toLowerCase();
    if (tagName.includes('tie')) return 'TIE';
    if (tagName.includes('sfdc') || tagName.includes('salesforce')) return 'SFDC';
  }

  // Default to TIE
  return 'TIE';
};

// Extract category from Asana task
const extractCategory = (customFields: any[], tags: any[]): string => {
  const categoryField = customFields.find(f =>
    f.name?.toLowerCase().includes('category') ||
    f.name?.toLowerCase().includes('type')
  );

  if (categoryField?.display_value) {
    return categoryField.display_value;
  }

  // Fallback to first tag if no category field
  if (tags.length > 0) {
    return tags[0].name;
  }

  return 'Other';
};

// Check if task was automated
const checkIfAutomated = (customFields: any[]): boolean => {
  const automationField = customFields.find(f =>
    f.name?.toLowerCase().includes('automated') ||
    f.name?.toLowerCase().includes('automation')
  );

  if (automationField) {
    return automationField.display_value?.toLowerCase() === 'yes' ||
           automationField.display_value?.toLowerCase() === 'true';
  }

  return false;
};

// Transform Asana task to Ticket
const transformAsanaTaskToTicket = (task: any): Ticket => {
  const createdAt = new Date(task.created_at);
  const completedAt = task.completed_at ? new Date(task.completed_at) : undefined;

  // Find first comment/story as first response indicator
  // In a real implementation, you'd fetch task stories to get actual first response
  const firstResponseAt = task.modified_at ? new Date(task.modified_at) : undefined;

  const platform = mapPlatform(task.custom_fields || [], task.tags || []);
  const priority = mapPriority(task.custom_fields || []);
  const category = extractCategory(task.custom_fields || [], task.tags || []);
  const wasAutomated = checkIfAutomated(task.custom_fields || []);

  // Calculate response time in business hours
  let responseTime: number | undefined;
  if (firstResponseAt) {
    responseTime = calculateBusinessHours(createdAt, firstResponseAt);
  }

  // Calculate resolution time in business hours
  let resolutionTime: number | undefined;
  if (completedAt) {
    resolutionTime = calculateBusinessHours(createdAt, completedAt);
  }

  // Map Asana completion status to our status
  let status: 'open' | 'pending' | 'resolved' = 'open';
  if (task.completed) {
    status = 'resolved';
  } else if (task.assignee_status === 'pending' || task.assignee_status === 'upcoming') {
    status = 'pending';
  }

  return {
    id: task.gid,
    platform,
    priority,
    assignee: task.assignee?.name || 'Unassigned',
    department: task.memberships?.[0]?.section?.name || 'General',
    summary: task.name,
    createdAt,
    firstResponseAt,
    resolvedAt: completedAt,
    responseTime,
    resolutionTime,
    status,
    category,
    wasAutomated,
    automationRuleName: wasAutomated ? 'Auto-handled via Asana' : undefined
  };
};

// Fetch all tasks from Asana
export const fetchAsanaTasks = async (): Promise<Ticket[]> => {
  const tickets: Ticket[] = [];

  try {
    if (!WORKSPACE_GID) {
      console.warn('No Asana workspace GID configured. Using mock data.');
      return [];
    }

    const opts = {
      opt_fields: [
        'name',
        'gid',
        'created_at',
        'modified_at',
        'completed',
        'completed_at',
        'assignee',
        'assignee.name',
        'custom_fields',
        'custom_fields.name',
        'custom_fields.display_value',
        'tags',
        'tags.name',
        'memberships',
        'memberships.section',
        'memberships.section.name',
        'assignee_status'
      ].join(','),
      limit: 100,
      completed_since: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString() // Last year
    };

    if (PROJECT_GIDS.length > 0) {
      // Fetch from specific projects
      for (const projectGid of PROJECT_GIDS) {
        const response = await tasksApiInstance.getTasksForProject(projectGid, opts);
        response.data.forEach((task: any) => {
          tickets.push(transformAsanaTaskToTicket(task));
        });
      }
    } else {
      // Fetch from workspace
      const response = await tasksApiInstance.getTasksForWorkspace(WORKSPACE_GID, opts);
      response.data.forEach((task: any) => {
        tickets.push(transformAsanaTaskToTicket(task));
      });
    }

    return tickets;
  } catch (error) {
    console.error('Error fetching Asana tasks:', error);
    throw error;
  }
};

// Calculate metrics from tickets
export const calculateMetrics = (tickets: Ticket[], platform?: 'TIE' | 'SFDC'): MetricData => {
  const filteredTickets = platform
    ? tickets.filter(t => t.platform === platform)
    : tickets;

  const totalTickets = filteredTickets.length;
  const resolvedTickets = filteredTickets.filter(t => t.status === 'resolved').length;
  const pendingTickets = filteredTickets.filter(t => t.status === 'pending').length;

  // Calculate average response time
  const ticketsWithResponse = filteredTickets.filter(t => t.responseTime !== undefined);
  const avgResponseTime = ticketsWithResponse.length > 0
    ? ticketsWithResponse.reduce((sum, t) => sum + (t.responseTime || 0), 0) / ticketsWithResponse.length
    : 0;

  // Calculate automation savings
  const automatedTickets = filteredTickets.filter(t => t.wasAutomated);
  const automationSavings = automatedTickets.reduce((sum, t) => {
    // Estimate 4 hours saved per automated ticket
    return sum + 4;
  }, 0);

  const automationRate = totalTickets > 0
    ? (automatedTickets.length / totalTickets) * 100
    : 0;

  const costSavings = automationSavings * 75; // $75/hour

  return {
    avgResponseTime: parseFloat(avgResponseTime.toFixed(1)),
    totalTickets,
    resolvedTickets,
    pendingTickets,
    automationSavings: Math.round(automationSavings),
    monthOverMonthImprovement: 0, // Would need historical data
    automationRate: parseFloat(automationRate.toFixed(1)),
    costSavings
  };
};

// Calculate trend data from tickets
export const calculateTrendData = (tickets: Ticket[], platform?: 'TIE' | 'SFDC'): TrendDataPoint[] => {
  const filteredTickets = platform
    ? tickets.filter(t => t.platform === platform)
    : tickets;

  // Group by month
  const monthlyData = new Map<string, { tickets: Ticket[], automated: number }>();

  filteredTickets.forEach(ticket => {
    const monthKey = ticket.createdAt.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short'
    });

    if (!monthlyData.has(monthKey)) {
      monthlyData.set(monthKey, { tickets: [], automated: 0 });
    }

    const data = monthlyData.get(monthKey)!;
    data.tickets.push(ticket);
    if (ticket.wasAutomated) data.automated++;
  });

  // Convert to TrendDataPoint array
  const trendData: TrendDataPoint[] = [];
  monthlyData.forEach((data, month) => {
    const ticketsWithResponse = data.tickets.filter(t => t.responseTime !== undefined);
    const avgResponseTime = ticketsWithResponse.length > 0
      ? ticketsWithResponse.reduce((sum, t) => sum + (t.responseTime || 0), 0) / ticketsWithResponse.length
      : 0;

    const automationRate = data.tickets.length > 0
      ? (data.automated / data.tickets.length) * 100
      : 0;

    trendData.push({
      month,
      avgResponseTime: parseFloat(avgResponseTime.toFixed(1)),
      ticketVolume: data.tickets.length,
      automationRate: parseFloat(automationRate.toFixed(1))
    });
  });

  return trendData.slice(-12); // Last 12 months
};

// Calculate category data from tickets
export const calculateCategoryData = (tickets: Ticket[], platform?: 'TIE' | 'SFDC'): CategoryData[] => {
  const filteredTickets = platform
    ? tickets.filter(t => t.platform === platform)
    : tickets;

  // Group by category
  const categoryMap = new Map<string, Ticket[]>();

  filteredTickets.forEach(ticket => {
    if (!categoryMap.has(ticket.category)) {
      categoryMap.set(ticket.category, []);
    }
    categoryMap.get(ticket.category)!.push(ticket);
  });

  // Convert to CategoryData array
  const categoryData: CategoryData[] = [];
  categoryMap.forEach((tickets, category) => {
    const ticketsWithResponse = tickets.filter(t => t.responseTime !== undefined);
    const avgResponseTime = ticketsWithResponse.length > 0
      ? ticketsWithResponse.reduce((sum, t) => sum + (t.responseTime || 0), 0) / ticketsWithResponse.length
      : 0;

    categoryData.push({
      category,
      count: tickets.length,
      avgResponseTime: parseFloat(avgResponseTime.toFixed(1))
    });
  });

  return categoryData.sort((a, b) => b.count - a.count);
};

// Get critical tickets (priority >= 10)
export const getCriticalTickets = (tickets: Ticket[]): Ticket[] => {
  return tickets
    .filter(t => t.priority >= 10 && t.status !== 'resolved')
    .sort((a, b) => b.priority - a.priority);
};

// Get recent tickets (last 10)
export const getRecentTickets = (tickets: Ticket[]): Ticket[] => {
  return [...tickets]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 10);
};
