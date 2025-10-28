# Technical Specifications for Lovable Implementation

## Detailed Component Implementations

This document provides granular, copy-paste-ready code specifications for implementing each component in Lovable.

---

## 1. ANIMATED BACKGROUND COMPONENT

### Full Implementation
```typescript
// components/AnimatedBackground.tsx
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface Line {
  id: number
  x1: number
  y1: number
  x2: number
  y2: number
  duration: number
}

export function AnimatedBackground() {
  const [lines, setLines] = useState<Line[]>([])
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    return () => window.removeEventListener('resize', updateDimensions)
  }, [])

  useEffect(() => {
    if (dimensions.width === 0) return

    const generateLines = () => {
      const newLines: Line[] = []
      for (let i = 0; i < 30; i++) {
        newLines.push({
          id: i,
          x1: Math.random() * dimensions.width,
          y1: Math.random() * dimensions.height,
          x2: Math.random() * dimensions.width,
          y2: Math.random() * dimensions.height,
          duration: 3 + Math.random() * 4,
        })
      }
      setLines(newLines)
    }

    generateLines()
  }, [dimensions])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      <svg width="100%" height="100%" className="absolute inset-0">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {lines.map((line) => (
          <motion.line
            key={line.id}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="url(#lineGradient)"
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: line.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </svg>

      {/* Grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
    </div>
  )
}
```

---

## 2. ANIMATED METRIC COMPONENT

### Number Counting Animation
```typescript
// components/AnimatedMetric.tsx
import { useEffect, useState } from 'react'

interface AnimatedMetricProps {
  value: number
  suffix?: string
  prefix?: string
  decimals?: number
}

export function AnimatedMetric({
  value,
  suffix = '',
  prefix = '',
  decimals = 0
}: AnimatedMetricProps) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const duration = 2000 // 2 seconds
    const steps = 60
    const stepValue = value / steps
    const stepTime = duration / steps

    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      if (currentStep >= steps) {
        setDisplayValue(value)
        clearInterval(timer)
      } else {
        setDisplayValue(stepValue * currentStep)
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [value])

  return (
    <span>
      {prefix}
      {displayValue.toFixed(decimals)}
      {suffix}
    </span>
  )
}
```

---

## 3. METRIC CARD COMPONENT

### Complete Implementation
```typescript
// components/dashboard/MetricCard.tsx
import { motion } from 'framer-motion'
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AnimatedMetric } from '@/components/AnimatedMetric'

interface MetricCardProps {
  title: string
  value: number
  suffix?: string
  prefix?: string
  decimals?: number
  icon: LucideIcon
  trend?: number
  trendLabel?: string
  delay?: number
  color?: 'blue' | 'green' | 'purple' | 'orange'
}

const colorStyles = {
  blue: 'from-blue-500 to-blue-600',
  green: 'from-green-500 to-green-600',
  purple: 'from-purple-500 to-purple-600',
  orange: 'from-orange-500 to-orange-600'
}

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
  const isPositiveTrend = trend && trend > 0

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

        {/* Animated bottom accent */}
        <motion.div
          className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${colorStyles[color]}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: delay + 0.3 }}
          style={{ transformOrigin: 'left' }}
        />
      </Card>
    </motion.div>
  )
}
```

---

## 4. CRITICAL TICKET CARD

### Full Implementation
```typescript
// components/dashboard/CriticalTicketCard.tsx
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, Clock } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

interface Ticket {
  id: string
  platform: 'TIE' | 'SFDC'
  priority: number
  assignee: string
  department: string
  summary: string
  createdAt: Date
  status: 'open' | 'pending' | 'resolved'
  category: string
}

interface CriticalTicketCardProps {
  ticket: Ticket
  delay?: number
}

export function CriticalTicketCard({ ticket, delay = 0 }: CriticalTicketCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.01, x: 5 }}
    >
      <Card className="border-red-500/50 bg-red-500/5 hover:border-red-500 transition-colors">
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <AlertCircle className="h-5 w-5 text-red-500" />
              </motion.div>
              <Badge variant="destructive" className="font-mono">
                {ticket.id}
              </Badge>
              <Badge
                variant="outline"
                className={
                  ticket.platform === 'TIE'
                    ? 'border-blue-500 text-blue-500'
                    : 'border-purple-500 text-purple-500'
                }
              >
                {ticket.platform}
              </Badge>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {formatDistanceToNow(ticket.createdAt, { addSuffix: true })}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Assignee: </span>
                <span>{ticket.assignee}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Dept: </span>
                <span>{ticket.department}</span>
              </div>
            </div>

            <p className="text-sm line-clamp-2">{ticket.summary}</p>

            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {ticket.category}
              </Badge>
              <Badge
                variant={ticket.status === 'open' ? 'default' : 'secondary'}
                className="text-xs"
              >
                {ticket.status}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
```

---

## 5. TREND CHART COMPONENT

### Recharts Configuration
```typescript
// components/dashboard/TrendChart.tsx
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'

interface TrendDataPoint {
  month: string
  avgResponseTime: number
  ticketVolume: number
  automationRate: number
}

interface TrendChartProps {
  data: TrendDataPoint[]
  title: string
  platform: 'TIE' | 'SFDC'
}

export function TrendChart({ data, title, platform }: TrendChartProps) {
  const platformColor = platform === 'TIE' ? '#3b82f6' : '#8b5cf6'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <p className="text-sm text-muted-foreground">
            12-month rolling performance showing continuous improvement
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <defs>
                  <linearGradient id={`gradient-${platform}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={platformColor} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={platformColor} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis
                  yAxisId="left"
                  tick={{ fontSize: 12 }}
                  label={{ value: 'Response Time (hrs)', angle: -90, position: 'insideLeft' }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fontSize: 12 }}
                  label={{ value: 'Automation Rate (%)', angle: 90, position: 'insideRight' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    border: 'none',
                    borderRadius: '8px',
                    color: 'white'
                  }}
                />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="avgResponseTime"
                  stroke={platformColor}
                  strokeWidth={3}
                  name="Avg Response Time"
                  dot={{ fill: platformColor, r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="automationRate"
                  stroke="#10b981"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Automation Rate"
                  dot={{ fill: '#10b981', r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg"
          >
            <p className="text-sm">
              <span className="text-green-600">
                🎉 {((data[0].avgResponseTime - data[data.length - 1].avgResponseTime) / data[0].avgResponseTime * 100).toFixed(1)}% improvement
              </span>
              {' '}in response time over the past 12 months
            </p>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
```

---

## 6. MAIN APP STRUCTURE

### Application Layout
```typescript
// App.tsx
import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AnimatedBackground } from '@/components/AnimatedBackground'
import { MetricCard } from '@/components/dashboard/MetricCard'
import { CriticalTicketCard } from '@/components/dashboard/CriticalTicketCard'
import { TrendChart } from '@/components/dashboard/TrendChart'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  AlertCircle,
  Clock,
  CheckCircle2,
  Zap,
  BarChart3,
  Activity,
  GitCompare
} from 'lucide-react'

export default function App() {
  const [selectedView, setSelectedView] = useState<'dashboard' | 'tie' | 'sfdc' | 'comparison'>('dashboard')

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
              <Badge variant="outline" className="px-3 py-1">
                <Activity className="h-3 w-3 mr-1" />
                Live Data
              </Badge>
            </div>
          </div>
        </div>
      </motion.header>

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

          {/* Tab Content */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Dashboard content */}
          </TabsContent>

          <TabsContent value="tie" className="space-y-6">
            {/* TIE content */}
          </TabsContent>

          <TabsContent value="sfdc" className="space-y-6">
            {/* SFDC content */}
          </TabsContent>

          <TabsContent value="comparison" className="space-y-6">
            {/* Comparison content */}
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
        </div>
      </motion.footer>
    </div>
  )
}
```

---

## 7. TAILWIND CONFIGURATION

### tailwind.config.ts
```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)',
        },
        destructive: {
          DEFAULT: 'var(--destructive)',
          foreground: 'var(--destructive-foreground)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
        },
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'pulse-subtle': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        'pulse-subtle': 'pulse-subtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}

export default config
```

---

## 8. MOCK DATA STRUCTURE

### Sample Data Generation
```typescript
// lib/mockData.ts
export interface Ticket {
  id: string
  platform: 'TIE' | 'SFDC'
  priority: number
  assignee: string
  department: string
  summary: string
  createdAt: Date
  status: 'open' | 'pending' | 'resolved'
  category: string
}

export const criticalTickets: Ticket[] = [
  {
    id: 'TIE-10234',
    platform: 'TIE',
    priority: 11,
    assignee: 'Sarah Chen',
    department: 'Security Operations',
    summary: 'Critical security vulnerability detected in production environment',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: 'open',
    category: 'Security'
  },
  {
    id: 'SFDC-7891',
    platform: 'SFDC',
    priority: 11,
    assignee: 'Emily Rodriguez',
    department: 'Customer Success',
    summary: 'Enterprise client reporting complete service outage',
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    status: 'open',
    category: 'Critical Outage'
  }
]

export const tieMetrics = {
  avgResponseTime: 2.8,
  totalTickets: 1847,
  resolvedTickets: 1623,
  automationSavings: 2340,
  monthOverMonthImprovement: 18.5,
  automationRate: 52,
  costSavings: 175500
}

export const tieTrendData = [
  { month: 'Nov 2024', avgResponseTime: 5.8, ticketVolume: 145, automationRate: 12 },
  { month: 'Dec 2024', avgResponseTime: 5.3, ticketVolume: 152, automationRate: 15 },
  { month: 'Jan 2025', avgResponseTime: 4.9, ticketVolume: 148, automationRate: 18 },
  // ... more data points
]
```

---

## 9. UTILITY FUNCTIONS

### Date Formatting
```typescript
// lib/utils.ts
import { formatDistanceToNow, format } from 'date-fns'

export function formatRelativeTime(date: Date): string {
  return formatDistanceToNow(date, { addSuffix: true })
}

export function formatDateTime(date: Date): string {
  return format(date, 'MMM d, yyyy h:mm a')
}
```

### Number Formatting
```typescript
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatNumber(value: number, decimals: number = 0): string {
  return value.toFixed(decimals)
}

export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`
}
```

---

## 10. RESPONSIVE DESIGN BREAKPOINTS

### Mobile-First Approach
```typescript
// Tailwind breakpoints
const breakpoints = {
  sm: '640px',   // Small devices
  md: '768px',   // Tablets
  lg: '1024px',  // Desktops
  xl: '1280px',  // Large desktops
  '2xl': '1536px' // Extra large
}

// Usage in components
className="
  grid
  grid-cols-1          // Mobile: 1 column
  md:grid-cols-2       // Tablet: 2 columns
  lg:grid-cols-4       // Desktop: 4 columns
  gap-4
"
```

---

## 11. ANIMATION PATTERNS

### Reusable Motion Variants
```typescript
// lib/animations.ts
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export const fadeInLeft = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.4 }
}

export const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.4 }
}

export const hoverScale = {
  whileHover: { scale: 1.02 },
  transition: { duration: 0.2 }
}

export const slideRight = {
  whileHover: { x: 5 },
  transition: { duration: 0.2 }
}
```

---

## 12. PERFORMANCE OPTIMIZATION

### Lazy Loading Pattern
```typescript
import { lazy, Suspense } from 'react'

const TrendChart = lazy(() => import('./components/dashboard/TrendChart'))
const CategoryChart = lazy(() => import('./components/dashboard/CategoryChart'))

// Usage
<Suspense fallback={<ChartSkeleton />}>
  <TrendChart data={data} title="Trend Analysis" platform="TIE" />
</Suspense>
```

### Memoization Strategy
```typescript
import { useMemo } from 'react'

// Expensive calculations
const analytics = useMemo(
  () => analyzeAutomationAnalytics(tickets, rules),
  [tickets, rules]
)

const filteredTickets = useMemo(
  () => tickets.filter(t => t.priority === 11),
  [tickets]
)
```

---

## 13. ACCESSIBILITY ENHANCEMENTS

### ARIA Labels
```typescript
<button aria-label="Close dialog">
  <X className="h-4 w-4" />
</button>

<div role="status" aria-live="polite">
  {loadingState && 'Loading data...'}
</div>
```

### Keyboard Navigation
```typescript
onKeyDown={(e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    handleAction()
  }
}}
```

---

## 14. ERROR BOUNDARIES

### Error Handling Component
```typescript
// components/ErrorBoundary.tsx
import { Component, ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h2>Something went wrong</h2>
            <button onClick={() => this.setState({ hasError: false })}>
              Try again
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
```

---

## 15. TESTING UTILITIES

### Component Test Example
```typescript
// __tests__/MetricCard.test.tsx
import { render, screen } from '@testing-library/react'
import { MetricCard } from '@/components/dashboard/MetricCard'
import { Clock } from 'lucide-react'

describe('MetricCard', () => {
  it('renders metric value correctly', () => {
    render(
      <MetricCard
        title="Response Time"
        value={2.8}
        suffix=" hrs"
        icon={Clock}
        color="blue"
      />
    )

    expect(screen.getByText('Response Time')).toBeInTheDocument()
    expect(screen.getByText(/2\.8/)).toBeInTheDocument()
  })

  it('shows trend indicator when provided', () => {
    render(
      <MetricCard
        title="Response Time"
        value={2.8}
        icon={Clock}
        trend={-18.5}
        trendLabel="improvement"
      />
    )

    expect(screen.getByText('18.5%')).toBeInTheDocument()
    expect(screen.getByText('improvement')).toBeInTheDocument()
  })
})
```

---

## IMPLEMENTATION TIMELINE

### Week 1: Foundation
- [ ] Set up Lovable project
- [ ] Install all dependencies
- [ ] Configure Tailwind with theme variables
- [ ] Create base UI components (Card, Badge, Button, etc.)
- [ ] Implement AnimatedBackground

### Week 2: Core Components
- [ ] Build MetricCard with animations
- [ ] Build CriticalTicketCard
- [ ] Implement AnimatedMetric
- [ ] Create mock data structure

### Week 3: Data Visualization
- [ ] Implement TrendChart with Recharts
- [ ] Build CategoryChart
- [ ] Create AutomationSavingsCard
- [ ] Build TicketTable

### Week 4: Integration & Polish
- [ ] Assemble main App layout
- [ ] Implement tab navigation
- [ ] Add all animations
- [ ] Responsive design testing
- [ ] Performance optimization

### Week 5: Testing & Deployment
- [ ] Cross-browser testing
- [ ] Accessibility audit
- [ ] Performance profiling
- [ ] Final polish
- [ ] Deploy to Lovable

---

## CONCLUSION

This technical specification provides everything needed to recreate the Ticket Response Analytics Dashboard in Lovable with high fidelity. Follow the implementation timeline, use the provided code snippets, and refer to the original codebase for any edge cases.

**Key Success Factors:**
1. Exact color matching (use oklch values)
2. Animation timing precision
3. Consistent spacing/padding
4. Proper component composition
5. Performance optimization from day one

Good luck with your Lovable implementation!
