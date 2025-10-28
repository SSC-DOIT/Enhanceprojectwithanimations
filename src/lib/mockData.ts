export interface Ticket {
  id: string;
  platform: 'TIE' | 'SFDC';
  priority: number;
  assignee: string;
  department: string;
  summary: string;
  createdAt: Date;
  firstResponseAt?: Date;
  resolvedAt?: Date;
  responseTime?: number; // in business hours (8am-5pm, M-F only)
  resolutionTime?: number; // in business hours
  status: 'open' | 'pending' | 'resolved';
  category: string;
  wasAutomated?: boolean;
  automationRuleName?: string;
}

export interface MetricData {
  avgResponseTime: number; // in business hours
  totalTickets: number;
  resolvedTickets: number;
  pendingTickets: number;
  automationSavings: number; // in business hours
  monthOverMonthImprovement: number; // percentage
  automationRate: number; // percentage of tickets automated
  costSavings: number; // dollar value of automation savings
}

export interface TrendDataPoint {
  month: string;
  avgResponseTime: number;
  ticketVolume: number;
  automationRate: number;
}

export interface CategoryData {
  category: string;
  count: number;
  avgResponseTime: number;
}

// Critical Level 11 Priority Tickets
export const criticalTickets: Ticket[] = [
  {
    id: 'TIE-10234',
    platform: 'TIE',
    priority: 11,
    assignee: 'Sarah Chen',
    department: 'Security Operations',
    summary: 'Critical security vulnerability detected in production environment affecting authentication service. Immediate investigation required to prevent potential data breach.',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    status: 'open',
    category: 'Security'
  },
  {
    id: 'TIE-10235',
    platform: 'TIE',
    priority: 11,
    assignee: 'Marcus Johnson',
    department: 'Infrastructure',
    summary: 'Production database cluster experiencing high latency and connection timeouts. Customer-facing services degraded. Root cause analysis in progress.',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    status: 'pending',
    category: 'Infrastructure'
  },
  {
    id: 'SFDC-7891',
    platform: 'SFDC',
    priority: 11,
    assignee: 'Emily Rodriguez',
    department: 'Customer Success',
    summary: 'Enterprise client (Fortune 500) reporting complete service outage affecting 50k+ end users. Escalation to engineering team required immediately.',
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
    status: 'open',
    category: 'Critical Outage'
  },
  {
    id: 'SFDC-7892',
    platform: 'SFDC',
    priority: 11,
    assignee: 'David Kim',
    department: 'Platform Operations',
    summary: 'Payment processing gateway failure causing transaction delays for multiple high-value customers. Financial impact estimated at $500k+ per hour of downtime.',
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
    status: 'pending',
    category: 'Payment Systems'
  }
];

// Recent tickets
export const recentTickets: Ticket[] = [
  {
    id: 'TIE-10236',
    platform: 'TIE',
    priority: 7,
    assignee: 'Alex Thompson',
    department: 'Application Support',
    summary: 'User reporting intermittent login failures on mobile app. Error logs show API timeout issues.',
    createdAt: new Date(Date.now() - 30 * 60 * 1000),
    firstResponseAt: new Date(Date.now() - 15 * 60 * 1000),
    responseTime: 2.5, // business hours
    status: 'pending',
    category: 'Application',
    wasAutomated: false
  },
  {
    id: 'SFDC-7893',
    platform: 'SFDC',
    priority: 5,
    assignee: 'Rachel Park',
    department: 'Customer Support',
    summary: 'Customer requesting data export for GDPR compliance. Standard procedure, priority normal.',
    createdAt: new Date(Date.now() - 45 * 60 * 1000),
    firstResponseAt: new Date(Date.now() - 30 * 60 * 1000),
    resolvedAt: new Date(Date.now() - 5 * 60 * 1000),
    responseTime: 0.8, // business hours
    resolutionTime: 3.2,
    status: 'resolved',
    category: 'Data Request',
    wasAutomated: true,
    automationRuleName: 'Auto-GDPR Request Handler'
  },
  {
    id: 'TIE-10237',
    platform: 'TIE',
    priority: 6,
    assignee: 'James Wilson',
    department: 'Network Operations',
    summary: 'VPN connectivity issues reported by remote team members in APAC region.',
    createdAt: new Date(Date.now() - 60 * 60 * 1000),
    firstResponseAt: new Date(Date.now() - 45 * 60 * 1000),
    responseTime: 2.2, // business hours
    status: 'pending',
    category: 'Network',
    wasAutomated: false
  },
  {
    id: 'SFDC-7894',
    platform: 'SFDC',
    priority: 8,
    assignee: 'Olivia Martinez',
    department: 'Sales Operations',
    summary: 'CRM integration with third-party tool showing sync delays. Sales team blocked on quote generation.',
    createdAt: new Date(Date.now() - 75 * 60 * 1000),
    firstResponseAt: new Date(Date.now() - 50 * 60 * 1000),
    responseTime: 3.5, // business hours
    status: 'open',
    category: 'Integration',
    wasAutomated: false
  },
  {
    id: 'TIE-10238',
    platform: 'TIE',
    priority: 4,
    assignee: 'Chris Anderson',
    department: 'IT Support',
    summary: 'Software license renewal request for development tools. Standard procurement process.',
    createdAt: new Date(Date.now() - 90 * 60 * 1000),
    firstResponseAt: new Date(Date.now() - 80 * 60 * 1000),
    resolvedAt: new Date(Date.now() - 10 * 60 * 1000),
    responseTime: 1.1, // business hours
    resolutionTime: 6.5,
    status: 'resolved',
    category: 'Licensing',
    wasAutomated: true,
    automationRuleName: 'License Request Auto-Router'
  },
  {
    id: 'SFDC-7895',
    platform: 'SFDC',
    priority: 6,
    assignee: 'Sophie Turner',
    department: 'Customer Success',
    summary: 'Client onboarding process stalled due to missing API credentials. Account manager following up.',
    createdAt: new Date(Date.now() - 120 * 60 * 1000),
    firstResponseAt: new Date(Date.now() - 90 * 60 * 1000),
    responseTime: 4.2, // business hours
    status: 'pending',
    category: 'Onboarding',
    wasAutomated: false
  }
];

// TIE Platform Metrics (all times in business hours: 8am-5pm, M-F only)
export const tieMetrics: MetricData = {
  avgResponseTime: 2.8, // business hours - improved from 5.8 one year ago
  totalTickets: 1847,
  resolvedTickets: 1623,
  pendingTickets: 187,
  automationSavings: 2340, // business hours saved through automation
  monthOverMonthImprovement: 18.5,
  automationRate: 52, // 52% of tickets now handled with automation
  costSavings: 175500 // $75/hr * 2340 hours = $175,500 saved
};

// SFDC Platform Metrics (all times in business hours: 8am-5pm, M-F only)
export const sfdcMetrics: MetricData = {
  avgResponseTime: 2.3, // business hours - improved from 5.2 one year ago
  totalTickets: 2156,
  resolvedTickets: 1989,
  pendingTickets: 142,
  automationSavings: 3120, // business hours saved through automation
  monthOverMonthImprovement: 22.3,
  automationRate: 65, // 65% of tickets now handled with automation
  costSavings: 234000 // $75/hr * 3120 hours = $234,000 saved
};

// 12-Month Trend Data for TIE
export const tieTrendData: TrendDataPoint[] = [
  { month: 'Nov 2024', avgResponseTime: 5.8, ticketVolume: 145, automationRate: 12 },
  { month: 'Dec 2024', avgResponseTime: 5.3, ticketVolume: 152, automationRate: 15 },
  { month: 'Jan 2025', avgResponseTime: 4.9, ticketVolume: 148, automationRate: 18 },
  { month: 'Feb 2025', avgResponseTime: 4.6, ticketVolume: 156, automationRate: 22 },
  { month: 'Mar 2025', avgResponseTime: 4.2, ticketVolume: 162, automationRate: 28 },
  { month: 'Apr 2025', avgResponseTime: 3.9, ticketVolume: 158, automationRate: 32 },
  { month: 'May 2025', avgResponseTime: 3.7, ticketVolume: 164, automationRate: 38 },
  { month: 'Jun 2025', avgResponseTime: 3.5, ticketVolume: 159, automationRate: 42 },
  { month: 'Jul 2025', avgResponseTime: 3.4, ticketVolume: 167, automationRate: 45 },
  { month: 'Aug 2025', avgResponseTime: 3.3, ticketVolume: 161, automationRate: 48 },
  { month: 'Sep 2025', avgResponseTime: 3.2, ticketVolume: 169, automationRate: 52 },
  { month: 'Oct 2025', avgResponseTime: 3.2, ticketVolume: 157, automationRate: 55 }
];

// 12-Month Trend Data for SFDC
export const sfdcTrendData: TrendDataPoint[] = [
  { month: 'Nov 2024', avgResponseTime: 5.2, ticketVolume: 168, automationRate: 18 },
  { month: 'Dec 2024', avgResponseTime: 4.8, ticketVolume: 174, automationRate: 22 },
  { month: 'Jan 2025', avgResponseTime: 4.4, ticketVolume: 171, automationRate: 26 },
  { month: 'Feb 2025', avgResponseTime: 4.1, ticketVolume: 179, automationRate: 31 },
  { month: 'Mar 2025', avgResponseTime: 3.8, ticketVolume: 185, automationRate: 36 },
  { month: 'Apr 2025', avgResponseTime: 3.5, ticketVolume: 182, automationRate: 42 },
  { month: 'May 2025', avgResponseTime: 3.3, ticketVolume: 188, automationRate: 47 },
  { month: 'Jun 2025', avgResponseTime: 3.1, ticketVolume: 184, automationRate: 52 },
  { month: 'Jul 2025', avgResponseTime: 3.0, ticketVolume: 191, automationRate: 56 },
  { month: 'Aug 2025', avgResponseTime: 2.9, ticketVolume: 186, automationRate: 60 },
  { month: 'Sep 2025', avgResponseTime: 2.8, ticketVolume: 193, automationRate: 63 },
  { month: 'Oct 2025', avgResponseTime: 2.8, ticketVolume: 188, automationRate: 65 }
];

// Category breakdown for TIE (times in business hours)
export const tieCategoryData: CategoryData[] = [
  { category: 'Infrastructure', count: 387, avgResponseTime: 2.4 },
  { category: 'Application', count: 542, avgResponseTime: 2.7 },
  { category: 'Security', count: 234, avgResponseTime: 1.6 },
  { category: 'Network', count: 298, avgResponseTime: 3.0 },
  { category: 'Licensing', count: 156, avgResponseTime: 3.6 },
  { category: 'Other', count: 230, avgResponseTime: 3.2 }
];

// Category breakdown for SFDC (times in business hours)
export const sfdcCategoryData: CategoryData[] = [
  { category: 'Customer Support', count: 654, avgResponseTime: 2.0 },
  { category: 'Sales Operations', count: 423, avgResponseTime: 2.3 },
  { category: 'Integration', count: 312, avgResponseTime: 2.8 },
  { category: 'Data Request', count: 278, avgResponseTime: 1.5 },
  { category: 'Onboarding', count: 267, avgResponseTime: 2.9 },
  { category: 'Other', count: 222, avgResponseTime: 2.5 }
];

// Automation Rules
import { AutomationRule } from './automationAnalytics';

export const tieAutomationRules: AutomationRule[] = [
  {
    id: 'tie-auto-1',
    name: 'License Request Auto-Router',
    category: 'Licensing',
    avgTimeSavedPerTicket: 4.5, // business hours
    applicableTicketCount: 156,
    implementedDate: new Date('2024-03-15')
  },
  {
    id: 'tie-auto-2',
    name: 'Network Alert Auto-Classifier',
    category: 'Network',
    avgTimeSavedPerTicket: 2.8,
    applicableTicketCount: 154,
    implementedDate: new Date('2024-05-01')
  },
  {
    id: 'tie-auto-3',
    name: 'Application Error Auto-Triage',
    category: 'Application',
    avgTimeSavedPerTicket: 3.2,
    applicableTicketCount: 281,
    implementedDate: new Date('2024-06-10')
  },
  {
    id: 'tie-auto-4',
    name: 'Security Alert Enrichment',
    category: 'Security',
    avgTimeSavedPerTicket: 5.5,
    applicableTicketCount: 121,
    implementedDate: new Date('2024-07-20')
  }
];

export const sfdcAutomationRules: AutomationRule[] = [
  {
    id: 'sfdc-auto-1',
    name: 'Auto-GDPR Request Handler',
    category: 'Data Request',
    avgTimeSavedPerTicket: 6.2,
    applicableTicketCount: 181,
    implementedDate: new Date('2024-02-01')
  },
  {
    id: 'sfdc-auto-2',
    name: 'Customer Support Bot Pre-filter',
    category: 'Customer Support',
    avgTimeSavedPerTicket: 2.5,
    applicableTicketCount: 425,
    implementedDate: new Date('2024-04-15')
  },
  {
    id: 'sfdc-auto-3',
    name: 'Sales Ops Auto-Assignment',
    category: 'Sales Operations',
    avgTimeSavedPerTicket: 3.8,
    applicableTicketCount: 274,
    implementedDate: new Date('2024-05-22')
  },
  {
    id: 'sfdc-auto-4',
    name: 'Onboarding Credential Auto-Provisioner',
    category: 'Onboarding',
    avgTimeSavedPerTicket: 7.5,
    applicableTicketCount: 174,
    implementedDate: new Date('2024-08-01')
  },
  {
    id: 'sfdc-auto-5',
    name: 'Integration Health Auto-Monitor',
    category: 'Integration',
    avgTimeSavedPerTicket: 4.1,
    applicableTicketCount: 162,
    implementedDate: new Date('2024-09-10')
  }
];
