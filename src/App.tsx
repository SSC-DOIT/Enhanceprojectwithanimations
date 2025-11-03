import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { AnimatedBackground } from './components/AnimatedBackground';
import { CriticalTicketCard } from './components/dashboard/CriticalTicketCard';
import { MetricCard } from './components/dashboard/MetricCard';
import { TrendChart } from './components/dashboard/TrendChart';
import { CategoryChart } from './components/dashboard/CategoryChart';
import { TicketTable } from './components/dashboard/TicketTable';
import { ComparisonView } from './components/dashboard/ComparisonView';
import { AutomationSavingsCard } from './components/dashboard/AutomationSavingsCard';
import { useAsanaData } from './hooks/useAsanaData';
import { analyzeAutomationAnalytics } from './lib/automationAnalytics';
import {
  AlertCircle,
  Clock,
  CheckCircle2,
  TrendingUp,
  Zap,
  BarChart3,
  Activity,
  GitCompare,
  Loader2,
  Database,
  CloudOff
} from 'lucide-react';
import { Badge } from './components/ui/badge';
import { Separator } from './components/ui/separator';

export default function App() {
  const [selectedView, setSelectedView] = useState<'dashboard' | 'tie' | 'sfdc' | 'comparison'>('dashboard');

  // Fetch live Asana data or use mock data
  const {
    criticalTickets,
    recentTickets,
    tieMetrics,
    sfdcMetrics,
    tieTrendData,
    sfdcTrendData,
    tieCategoryData,
    sfdcCategoryData,
    tieAutomationRules,
    sfdcAutomationRules,
    allTickets,
    loading,
    error,
    isLiveData
  } = useAsanaData();

  const tieCritical = criticalTickets.filter(t => t.platform === 'TIE');
  const sfdcCritical = criticalTickets.filter(t => t.platform === 'SFDC');

  // Use live tickets or generate mock tickets for automation analytics
  const allTieTickets = useMemo(() => {
    if (isLiveData && allTickets.length > 0) {
      return allTickets.filter(t => t.platform === 'TIE');
    }

    // Fallback to generating mock tickets if no live data
    const tickets = [...recentTickets.filter(t => t.platform === 'TIE')];
    for (let i = 0; i < tieMetrics.totalTickets; i++) {
      tickets.push({
        id: `TIE-${10000 + i}`,
        platform: 'TIE' as const,
        priority: Math.floor(Math.random() * 10) + 1,
        assignee: 'Mock User',
        department: 'Mock Dept',
        summary: 'Mock ticket',
        createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000),
        status: 'resolved' as const,
        category: tieCategoryData[Math.floor(Math.random() * tieCategoryData.length)].category,
        wasAutomated: Math.random() < (tieMetrics.automationRate / 100)
      });
    }
    return tickets;
  }, [isLiveData, allTickets, recentTickets, tieMetrics, tieCategoryData]);

  const allSfdcTickets = useMemo(() => {
    if (isLiveData && allTickets.length > 0) {
      return allTickets.filter(t => t.platform === 'SFDC');
    }

    // Fallback to generating mock tickets if no live data
    const tickets = [...recentTickets.filter(t => t.platform === 'SFDC')];
    for (let i = 0; i < sfdcMetrics.totalTickets; i++) {
      tickets.push({
        id: `SFDC-${7000 + i}`,
        platform: 'SFDC' as const,
        priority: Math.floor(Math.random() * 10) + 1,
        assignee: 'Mock User',
        department: 'Mock Dept',
        summary: 'Mock ticket',
        createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000),
        status: 'resolved' as const,
        category: sfdcCategoryData[Math.floor(Math.random() * sfdcCategoryData.length)].category,
        wasAutomated: Math.random() < (sfdcMetrics.automationRate / 100)
      });
    }
    return tickets;
  }, [isLiveData, allTickets, recentTickets, sfdcMetrics, sfdcCategoryData]);

  const tieAutomationAnalytics = useMemo(() => 
    analyzeAutomationAnalytics(allTieTickets, tieAutomationRules),
    [allTieTickets]
  );

  const sfdcAutomationAnalytics = useMemo(() => 
    analyzeAutomationAnalytics(allSfdcTickets, sfdcAutomationRules),
    [allSfdcTickets]
  );

  return (
    <div className="min-h-screen bg-background relative">
      <AnimatedBackground />
      
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                Ticket Response Analytics
              </h1>
              <p className="text-sm text-muted-foreground">
                Strategic performance dashboard • 12-month rolling analysis
              </p>
            </div>
            <div className="flex items-center gap-2">
              {loading ? (
                <Badge variant="outline" className="px-3 py-1">
                  <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                  Loading...
                </Badge>
              ) : isLiveData ? (
                <Badge variant="outline" className="px-3 py-1 border-green-500 text-green-500">
                  <Database className="h-3 w-3 mr-1" />
                  Live Asana Data
                </Badge>
              ) : (
                <Badge variant="outline" className="px-3 py-1 border-orange-500 text-orange-500">
                  <CloudOff className="h-3 w-3 mr-1" />
                  Demo Data
                </Badge>
              )}
            </div>
          </div>
        </div>
      </motion.header>

      {/* Error Display */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto px-4 py-4"
        >
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold mb-1">Error Loading Asana Data</h3>
                <p className="text-xs text-muted-foreground">{error}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Falling back to demo data. Please check your Asana API configuration in the .env file.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Main Navigation */}
      <div className="container mx-auto px-4 py-6">
        <Tabs value={selectedView} onValueChange={(v) => setSelectedView(v as any)}>
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="dashboard" className="gap-2">
              <AlertCircle className="h-4 w-4" />
              Command Center
            </TabsTrigger>
            <TabsTrigger value="tie" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              TIE Analytics
            </TabsTrigger>
            <TabsTrigger value="sfdc" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              SFDC Analytics
            </TabsTrigger>
            <TabsTrigger value="comparison" className="gap-2">
              <GitCompare className="h-4 w-4" />
              Comparison
            </TabsTrigger>
          </TabsList>

          {/* Dashboard View - Command Center */}
          <TabsContent value="dashboard" className="space-y-6">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-center space-y-4">
                  <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary" />
                  <p className="text-muted-foreground">Loading Asana data...</p>
                </div>
              </div>
            ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
                {/* Methodology Note */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-6"
                >
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <h3 className="text-sm mb-1">Business Hours Methodology</h3>
                      <p className="text-xs text-muted-foreground">
                        All response times and automation savings are calculated using <strong>business hours only</strong> 
                        (8am-5pm, Monday-Friday, excluding 10 US federal holidays). This provides accurate, actionable metrics 
                        for operational planning and ROI justification. Cost savings assume $75/hour average support cost.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Critical Alerts Section */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <AlertCircle className="h-6 w-6 text-red-500" />
                    <h2>Critical Attention Required - Level 11 Priority</h2>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    {/* TIE Critical */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="outline" className="border-blue-500 text-blue-500">
                          TIE Platform
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {tieCritical.length} critical tickets
                        </span>
                      </div>
                      <div className="space-y-3">
                        {tieCritical.map((ticket, index) => (
                          <CriticalTicketCard key={ticket.id} ticket={ticket} delay={index * 0.1} />
                        ))}
                      </div>
                    </div>

                    {/* SFDC Critical */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="outline" className="border-purple-500 text-purple-500">
                          SFDC Platform
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {sfdcCritical.length} critical tickets
                        </span>
                      </div>
                      <div className="space-y-3">
                        {sfdcCritical.map((ticket, index) => (
                          <CriticalTicketCard key={ticket.id} ticket={ticket} delay={index * 0.1} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Quick Metrics */}
                <div>
                  <h3 className="mb-4">At-a-Glance Performance</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <MetricCard
                      title="TIE Avg Response"
                      value={tieMetrics.avgResponseTime}
                      suffix=" hrs"
                      decimals={1}
                      icon={Clock}
                      trend={-tieMetrics.monthOverMonthImprovement}
                      trendLabel="vs last month"
                      color="blue"
                      delay={0}
                    />
                    <MetricCard
                      title="SFDC Avg Response"
                      value={sfdcMetrics.avgResponseTime}
                      suffix=" hrs"
                      decimals={1}
                      icon={Clock}
                      trend={-sfdcMetrics.monthOverMonthImprovement}
                      trendLabel="vs last month"
                      color="purple"
                      delay={0.1}
                    />
                    <MetricCard
                      title="Total Automation Savings"
                      value={tieMetrics.automationSavings + sfdcMetrics.automationSavings}
                      suffix=" hrs"
                      icon={Zap}
                      trend={25}
                      trendLabel="this month"
                      color="green"
                      delay={0.2}
                    />
                    <MetricCard
                      title="Combined Resolution Rate"
                      value={((tieMetrics.resolvedTickets + sfdcMetrics.resolvedTickets) / (tieMetrics.totalTickets + sfdcMetrics.totalTickets)) * 100}
                      suffix="%"
                      decimals={1}
                      icon={CheckCircle2}
                      trend={8}
                      trendLabel="improvement"
                      color="orange"
                      delay={0.3}
                    />
                  </div>
                </div>

                {/* Recent Tickets Across Platforms */}
                <TicketTable
                  tickets={recentTickets}
                  title="Newest Tickets - All Platforms"
                  showPlatform={true}
                />
            </motion.div>
            )}
          </TabsContent>

          {/* TIE Platform Analytics */}
          <TabsContent value="tie" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-blue-500 text-blue-500 px-4 py-2">
                    TIE Platform
                  </Badge>
                  <h2>Deep Dive Analytics</h2>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <MetricCard
                    title="Avg Response Time"
                    value={tieMetrics.avgResponseTime}
                    suffix=" hrs"
                    decimals={1}
                    icon={Clock}
                    trend={-tieMetrics.monthOverMonthImprovement}
                    trendLabel="improvement"
                    color="blue"
                  />
                  <MetricCard
                    title="Total Tickets"
                    value={tieMetrics.totalTickets}
                    icon={AlertCircle}
                    color="blue"
                    delay={0.1}
                  />
                  <MetricCard
                    title="Resolved Tickets"
                    value={tieMetrics.resolvedTickets}
                    icon={CheckCircle2}
                    trend={12}
                    color="green"
                    delay={0.2}
                  />
                  <MetricCard
                    title="Automation Savings"
                    value={tieMetrics.automationSavings}
                    suffix=" hrs"
                    icon={Zap}
                    trend={tieMetrics.monthOverMonthImprovement}
                    color="purple"
                    delay={0.3}
                  />
                </div>

                {/* Automation Savings Analysis */}
                <AutomationSavingsCard
                  platform="TIE"
                  totalHoursSaved={tieAutomationAnalytics.totalHoursSaved}
                  totalTicketsAutomated={tieAutomationAnalytics.totalTicketsAutomated}
                  avgHoursSavedPerTicket={tieAutomationAnalytics.avgHoursSavedPerTicket}
                  automationRate={tieAutomationAnalytics.automationRate}
                  costSavings={tieAutomationAnalytics.costSavings}
                  ruleBreakdown={tieAutomationAnalytics.ruleBreakdown}
                />

                {/* Trend Analysis */}
                <TrendChart
                  data={tieTrendData}
                  title="12-Month Performance Trend"
                  platform="TIE"
                />

                {/* Category Breakdown */}
                <CategoryChart
                  data={tieCategoryData}
                  title="Ticket Category Distribution"
                  platform="TIE"
                />

                {/* Recent Tickets */}
                <TicketTable
                  tickets={recentTickets.filter(t => t.platform === 'TIE')}
                  title="Recent TIE Tickets"
                  showPlatform={false}
                />
            </motion.div>
          </TabsContent>

          {/* SFDC Platform Analytics */}
          <TabsContent value="sfdc" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-purple-500 text-purple-500 px-4 py-2">
                    SFDC Platform
                  </Badge>
                  <h2>Deep Dive Analytics</h2>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <MetricCard
                    title="Avg Response Time"
                    value={sfdcMetrics.avgResponseTime}
                    suffix=" hrs"
                    decimals={1}
                    icon={Clock}
                    trend={-sfdcMetrics.monthOverMonthImprovement}
                    trendLabel="improvement"
                    color="purple"
                  />
                  <MetricCard
                    title="Total Tickets"
                    value={sfdcMetrics.totalTickets}
                    icon={AlertCircle}
                    color="purple"
                    delay={0.1}
                  />
                  <MetricCard
                    title="Resolved Tickets"
                    value={sfdcMetrics.resolvedTickets}
                    icon={CheckCircle2}
                    trend={15}
                    color="green"
                    delay={0.2}
                  />
                  <MetricCard
                    title="Automation Savings"
                    value={sfdcMetrics.automationSavings}
                    suffix=" hrs"
                    icon={Zap}
                    trend={sfdcMetrics.monthOverMonthImprovement}
                    color="orange"
                    delay={0.3}
                  />
                </div>

                {/* Automation Savings Analysis */}
                <AutomationSavingsCard
                  platform="SFDC"
                  totalHoursSaved={sfdcAutomationAnalytics.totalHoursSaved}
                  totalTicketsAutomated={sfdcAutomationAnalytics.totalTicketsAutomated}
                  avgHoursSavedPerTicket={sfdcAutomationAnalytics.avgHoursSavedPerTicket}
                  automationRate={sfdcAutomationAnalytics.automationRate}
                  costSavings={sfdcAutomationAnalytics.costSavings}
                  ruleBreakdown={sfdcAutomationAnalytics.ruleBreakdown}
                />

                {/* Trend Analysis */}
                <TrendChart
                  data={sfdcTrendData}
                  title="12-Month Performance Trend"
                  platform="SFDC"
                />

                {/* Category Breakdown */}
                <CategoryChart
                  data={sfdcCategoryData}
                  title="Ticket Category Distribution"
                  platform="SFDC"
                />

                {/* Recent Tickets */}
                <TicketTable
                  tickets={recentTickets.filter(t => t.platform === 'SFDC')}
                  title="Recent SFDC Tickets"
                  showPlatform={false}
                />
            </motion.div>
          </TabsContent>

          {/* Comparison View */}
          <TabsContent value="comparison" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ComparisonView tieMetrics={tieMetrics} sfdcMetrics={sfdcMetrics} />
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="relative border-t mt-12 py-6"
      >
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Ticket Response Analytics Platform • Real-time operational insights</p>
          <p className="mt-1">Data updated continuously • 12-month rolling analysis</p>
        </div>
      </motion.footer>
    </div>
  );
}
