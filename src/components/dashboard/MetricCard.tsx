import { motion } from 'motion/react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { AnimatedMetric } from './AnimatedMetric';

interface MetricCardProps {
  title: string;
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  icon: LucideIcon;
  trend?: number;
  trendLabel?: string;
  delay?: number;
  color?: 'blue' | 'green' | 'purple' | 'orange';
}

const colorStyles = {
  blue: 'from-blue-500 to-blue-600',
  green: 'from-green-500 to-green-600',
  purple: 'from-purple-500 to-purple-600',
  orange: 'from-orange-500 to-orange-600'
};

export function MetricCard({
  title,
  value,
  suffix = '',
  prefix = '',
  decimals = 0,
  icon: Icon,
  trend,
  trendLabel,
  delay = 0,
  color = 'blue'
}: MetricCardProps) {
  const isPositiveTrend = trend && trend > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02 }}
    >
      <Card className="relative overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm">{title}</CardTitle>
          <div className={`p-2 rounded-lg bg-gradient-to-br ${colorStyles[color]}`}>
            <Icon className="h-4 w-4 text-white" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl">
            <AnimatedMetric 
              value={value} 
              suffix={suffix} 
              prefix={prefix}
              decimals={decimals}
            />
          </div>
          {trend !== undefined && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.5 }}
              className={`flex items-center gap-1 mt-2 text-sm ${
                isPositiveTrend ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {isPositiveTrend ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>{Math.abs(trend)}%</span>
              {trendLabel && <span className="text-muted-foreground ml-1">{trendLabel}</span>}
            </motion.div>
          )}
        </CardContent>

        {/* Animated background accent */}
        <motion.div
          className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${colorStyles[color]}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: delay + 0.3 }}
          style={{ transformOrigin: 'left' }}
        />
      </Card>
    </motion.div>
  );
}
