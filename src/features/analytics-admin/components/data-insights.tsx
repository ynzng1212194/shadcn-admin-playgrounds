import { Badge } from '@/components/ui/badge'
import { TrendingUp, TrendingDown, AlertTriangle, Lightbulb } from 'lucide-react'

const insights = [
  {
    type: 'positive',
    title: 'User Growth Spike',
    description: 'User signups increased by 34% compared to last week',
    icon: TrendingUp,
    badge: '+34%',
  },
  {
    type: 'negative',
    title: 'Bounce Rate Alert',
    description: 'Landing page bounce rate increased to 65%',
    icon: TrendingDown,
    badge: '65%',
  },
  {
    type: 'warning',
    title: 'Traffic Anomaly',
    description: 'Unusual traffic pattern detected from APAC region',
    icon: AlertTriangle,
    badge: 'Review',
  },
  {
    type: 'info',
    title: 'Recommendation',
    description: 'Consider A/B testing the checkout flow for better conversion',
    icon: Lightbulb,
    badge: 'Tip',
  },
  {
    type: 'positive',
    title: 'Revenue Trend',
    description: 'MRR on track to exceed quarterly target by 12%',
    icon: TrendingUp,
    badge: '+12%',
  },
]

const typeStyles: Record<string, string> = {
  positive: 'text-green-500',
  negative: 'text-red-500',
  warning: 'text-yellow-500',
  info: 'text-blue-500',
}

const badgeVariants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  positive: 'default',
  negative: 'destructive',
  warning: 'secondary',
  info: 'outline',
}

export function DataInsights() {
  return (
    <div className='space-y-6'>
      {insights.map((insight, index) => (
        <div key={index} className='flex items-start gap-4'>
          <div className={`mt-0.5 ${typeStyles[insight.type]}`}>
            <insight.icon className='h-5 w-5' />
          </div>
          <div className='flex-1 space-y-1'>
            <div className='flex items-center gap-2'>
              <p className='text-sm font-medium'>{insight.title}</p>
              <Badge variant={badgeVariants[insight.type]} className='text-xs'>
                {insight.badge}
              </Badge>
            </div>
            <p className='text-sm text-muted-foreground'>
              {insight.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
