import { Badge } from '@/components/ui/badge'

const campaigns = [
  {
    name: 'Summer Sale 2024',
    type: 'Email',
    status: 'Active',
    progress: 78,
    metrics: { sent: 15000, opened: 3750, clicked: 480 },
  },
  {
    name: 'Product Launch',
    type: 'Social',
    status: 'Active',
    progress: 45,
    metrics: { reach: 50000, engagement: 2500, shares: 320 },
  },
  {
    name: 'Brand Awareness',
    type: 'PPC',
    status: 'Active',
    progress: 62,
    metrics: { impressions: 125000, clicks: 4000, conversions: 120 },
  },
  {
    name: 'Newsletter Weekly',
    type: 'Email',
    status: 'Active',
    progress: 100,
    metrics: { sent: 8500, opened: 2125, clicked: 340 },
  },
  {
    name: 'Influencer Collab',
    type: 'Social',
    status: 'Scheduled',
    progress: 0,
    metrics: { reach: 0, engagement: 0, shares: 0 },
  },
]

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'Active': 'default',
  'Scheduled': 'secondary',
  'Completed': 'outline',
  'Paused': 'destructive',
}

const typeColors: Record<string, string> = {
  'Email': 'bg-blue-500',
  'Social': 'bg-pink-500',
  'PPC': 'bg-green-500',
}

export function CampaignPerformance() {
  return (
    <div className='space-y-6'>
      {campaigns.map((campaign) => (
        <div key={campaign.name} className='space-y-2'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <div className={`h-2 w-2 rounded-full ${typeColors[campaign.type]}`} />
              <span className='text-sm font-medium'>{campaign.name}</span>
            </div>
            <Badge variant={statusColors[campaign.status]}>
              {campaign.status}
            </Badge>
          </div>
          <div className='flex items-center gap-2'>
            <Progress value={campaign.progress} className='h-2' />
            <span className='text-xs text-muted-foreground w-8'>
              {campaign.progress}%
            </span>
          </div>
          <div className='flex gap-4 text-xs text-muted-foreground'>
            {campaign.type === 'Email' && (
              <>
                <span>Sent: {campaign.metrics.sent?.toLocaleString()}</span>
                <span>Opened: {campaign.metrics.opened?.toLocaleString()}</span>
              </>
            )}
            {campaign.type === 'Social' && (
              <>
                <span>Reach: {campaign.metrics.reach?.toLocaleString()}</span>
                <span>Engagement: {campaign.metrics.engagement?.toLocaleString()}</span>
              </>
            )}
            {campaign.type === 'PPC' && (
              <>
                <span>Impressions: {campaign.metrics.impressions?.toLocaleString()}</span>
                <span>Clicks: {campaign.metrics.clicks?.toLocaleString()}</span>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

// Simple Progress component
function Progress({ value, className }: { value: number; className?: string }) {
  return (
    <div className={`flex-1 overflow-hidden rounded-full bg-muted ${className}`}>
      <div
        className='h-full bg-primary transition-all'
        style={{ width: `${value}%` }}
      />
    </div>
  )
}
