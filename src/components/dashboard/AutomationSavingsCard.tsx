import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Zap, TrendingUp, DollarSign, CalendarDays } from 'lucide-react';
import { AnimatedMetric } from './AnimatedMetric';
import { Separator } from '../ui/separator';

interface AutomationSavingsCardProps {
  platform: 'TIE' | 'SFDC';
  totalHoursSaved: number;
  totalTicketsAutomated: number;
  avgHoursSavedPerTicket: number;
  automationRate: number;
  costSavings: {
    total: number;
    projected30Day: number;
    projected90Day: number;
    projected365Day: number;
  };
  ruleBreakdown: Array<{
    ruleName: string;
    category: string;
    ticketsProcessed: number;
    hoursSaved: number;
    avgTimeSavedPerTicket: number;
  }>;
}

export function AutomationSavingsCard({
  platform,
  totalHoursSaved,
  totalTicketsAutomated,
  avgHoursSavedPerTicket,
  automationRate,
  costSavings,
  ruleBreakdown
}: AutomationSavingsCardProps) {
  const platformColor = platform === 'TIE' ? 'blue' : 'purple';
  const platformGradient = platform === 'TIE' 
    ? 'from-blue-500 to-blue-600' 
    : 'from-purple-500 to-purple-600';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <Card className="overflow-hidden">
        <CardHeader className={`bg-gradient-to-br ${platformGradient} text-white`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="h-6 w-6" />
              <CardTitle className="text-white">Automation Impact Analysis</CardTitle>
            </div>
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              {platform} Platform
            </Badge>
          </div>
          <p className="text-sm text-white/90 mt-2">
            Real-time automation savings calculated using business hours only (8am-5pm, M-F, excluding holidays)
          </p>
        </CardHeader>

        <CardContent className="p-6 space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Total Hours Saved</p>
              <p className="text-2xl">
                <AnimatedMetric value={totalHoursSaved} suffix=" hrs" />
              </p>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Tickets Automated</p>
              <p className="text-2xl">
                <AnimatedMetric value={totalTicketsAutomated} />
              </p>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Avg Time/Ticket</p>
              <p className="text-2xl">
                <AnimatedMetric value={avgHoursSavedPerTicket} decimals={1} suffix=" hrs" />
              </p>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Automation Rate</p>
              <p className="text-2xl">
                <AnimatedMetric value={automationRate} decimals={1} suffix="%" />
              </p>
            </div>
          </div>

          <Separator />

          {/* Cost Savings */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="h-5 w-5 text-green-600" />
              <h4>Cost Savings @ $75/hour</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Total Realized</p>
                <p className="text-2xl text-green-600">
                  $<AnimatedMetric value={costSavings.total} />
                </p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">30-Day Projection</p>
                <p className="text-2xl">
                  $<AnimatedMetric value={costSavings.projected30Day} />
                </p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">90-Day Projection</p>
                <p className="text-2xl">
                  $<AnimatedMetric value={costSavings.projected90Day} />
                </p>
              </div>
              <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Annual Projection</p>
                <p className="text-2xl text-blue-600">
                  $<AnimatedMetric value={costSavings.projected365Day} />
                </p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Rule Breakdown */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <CalendarDays className="h-5 w-5 text-muted-foreground" />
              <h4>Automation Rule Performance</h4>
            </div>
            <div className="space-y-3">
              {ruleBreakdown.map((rule, index) => (
                <motion.div
                  key={rule.ruleName}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-sm">{rule.ruleName}</p>
                      <Badge variant="secondary" className="text-xs mt-1">
                        {rule.category}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-green-600">
                        {rule.hoursSaved.toFixed(0)} hrs saved
                      </p>
                      <p className="text-xs text-muted-foreground">
                        ${(rule.hoursSaved * 75).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{rule.ticketsProcessed} tickets</span>
                    <span>•</span>
                    <span>{rule.avgTimeSavedPerTicket.toFixed(1)} hrs/ticket avg</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Methodology Note */}
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground">
              <strong>Calculation Methodology:</strong> All time savings calculated using business hours only 
              (8am-5pm, Monday-Friday, excluding 10 US federal holidays). Projections based on current 
              automation rate and historical ticket volume trends. Cost savings assume $75/hour average 
              support cost (industry standard for Tier 1-2 support).
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
