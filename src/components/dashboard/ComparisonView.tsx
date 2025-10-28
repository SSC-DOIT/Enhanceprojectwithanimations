import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { MetricData } from '../../lib/mockData';
import { Trophy, TrendingUp, Zap, CheckCircle } from 'lucide-react';
import { Progress } from '../ui/progress';
import { AnimatedMetric } from './AnimatedMetric';

interface ComparisonViewProps {
  tieMetrics: MetricData;
  sfdcMetrics: MetricData;
}

export function ComparisonView({ tieMetrics, sfdcMetrics }: ComparisonViewProps) {
  const metrics = [
    {
      label: 'Avg Response Time',
      tieValue: tieMetrics.avgResponseTime,
      sfdcValue: sfdcMetrics.avgResponseTime,
      suffix: ' hrs',
      lowerIsBetter: true,
      icon: TrendingUp
    },
    {
      label: 'Total Tickets Handled',
      tieValue: tieMetrics.totalTickets,
      sfdcValue: sfdcMetrics.totalTickets,
      suffix: '',
      lowerIsBetter: false,
      icon: CheckCircle
    },
    {
      label: 'Automation Savings',
      tieValue: tieMetrics.automationSavings,
      sfdcValue: sfdcMetrics.automationSavings,
      suffix: ' hrs',
      lowerIsBetter: false,
      icon: Zap
    },
    {
      label: 'Month-over-Month Improvement',
      tieValue: tieMetrics.monthOverMonthImprovement,
      sfdcValue: sfdcMetrics.monthOverMonthImprovement,
      suffix: '%',
      lowerIsBetter: false,
      icon: Trophy
    }
  ];

  const getWinner = (tieValue: number, sfdcValue: number, lowerIsBetter: boolean) => {
    if (lowerIsBetter) {
      return tieValue < sfdcValue ? 'TIE' : 'SFDC';
    }
    return tieValue > sfdcValue ? 'TIE' : 'SFDC';
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="mb-2">Platform Performance Comparison</h2>
        <p className="text-muted-foreground">
          Head-to-head metrics showing strengths and opportunities for cross-team learning
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {metrics.map((metric, index) => {
          const winner = getWinner(metric.tieValue, metric.sfdcValue, metric.lowerIsBetter);
          const tiePercentage = metric.lowerIsBetter
            ? (metric.sfdcValue / (metric.tieValue + metric.sfdcValue)) * 100
            : (metric.tieValue / (metric.tieValue + metric.sfdcValue)) * 100;

          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <metric.icon className="h-5 w-5 text-muted-foreground" />
                    <CardTitle className="text-base">{metric.label}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* TIE Platform */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">TIE Platform</span>
                        {winner === 'TIE' && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', delay: 0.5 }}
                          >
                            <Trophy className="h-4 w-4 text-yellow-500" />
                          </motion.div>
                        )}
                      </div>
                      <span className="text-blue-600">
                        <AnimatedMetric 
                          value={metric.tieValue} 
                          suffix={metric.suffix}
                          decimals={metric.suffix === ' hrs' ? 1 : 0}
                        />
                      </span>
                    </div>
                    <Progress value={winner === 'TIE' ? tiePercentage : 100 - tiePercentage} className="h-2" />
                  </div>

                  {/* SFDC Platform */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">SFDC Platform</span>
                        {winner === 'SFDC' && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', delay: 0.5 }}
                          >
                            <Trophy className="h-4 w-4 text-yellow-500" />
                          </motion.div>
                        )}
                      </div>
                      <span className="text-purple-600">
                        <AnimatedMetric 
                          value={metric.sfdcValue} 
                          suffix={metric.suffix}
                          decimals={metric.suffix === ' hrs' ? 1 : 0}
                        />
                      </span>
                    </div>
                    <Progress value={winner === 'SFDC' ? 100 - tiePercentage : tiePercentage} className="h-2" />
                  </div>

                  {/* Difference */}
                  <div className="pt-2 border-t">
                    <p className="text-xs text-muted-foreground text-center">
                      {winner} leads by{' '}
                      <span className="text-foreground">
                        {Math.abs(metric.tieValue - metric.sfdcValue).toFixed(metric.suffix === ' hrs' ? 1 : 0)}
                        {metric.suffix}
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Overall Winner Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-2 border-blue-500/30">
          <CardContent className="p-6 text-center">
            <h3 className="mb-2">🎯 Both Teams Excelling!</h3>
            <p className="text-muted-foreground">
              TIE and SFDC teams are both showing exceptional performance with strong month-over-month improvements.
              Continue sharing best practices and automation strategies for collective success.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
