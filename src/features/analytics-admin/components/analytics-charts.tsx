import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { 
  Bar, 
  BarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  Area,
  AreaChart,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar
} from 'recharts'

const trafficSourceData = [
  { source: 'Organic Search', visits: 45000 },
  { source: 'Direct', visits: 32000 },
  { source: 'Social Media', visits: 18000 },
  { source: 'Referral', visits: 12000 },
  { source: 'Email', visits: 8000 },
]

const deviceData = [
  { name: 'Desktop', value: 55, color: 'hsl(var(--primary))' },
  { name: 'Mobile', value: 35, color: 'hsl(var(--primary) / 0.7)' },
  { name: 'Tablet', value: 10, color: 'hsl(var(--primary) / 0.4)' },
]

const conversionFunnelData = [
  { stage: 'Visitors', count: 10000 },
  { stage: 'Sign Ups', count: 2500 },
  { stage: 'Active Users', count: 1800 },
  { stage: 'Paid Users', count: 450 },
  { stage: 'Enterprise', count: 85 },
]

const performanceData = [
  { metric: 'Load Time', value: 85 },
  { metric: 'Uptime', value: 99 },
  { metric: 'Error Rate', value: 92 },
  { metric: 'API Response', value: 88 },
  { metric: 'User Satisfaction', value: 78 },
  { metric: 'Performance Score', value: 90 },
]

const realtimeData = [
  { time: '00:00', users: 120 },
  { time: '04:00', users: 45 },
  { time: '08:00', users: 380 },
  { time: '12:00', users: 520 },
  { time: '16:00', users: 680 },
  { time: '20:00', users: 420 },
  { time: 'Now', users: 345 },
]

export function AnalyticsCharts() {
  return (
    <div className='grid gap-4 md:grid-cols-2'>
      <Card>
        <CardHeader>
          <CardTitle>Traffic Sources</CardTitle>
          <CardDescription>Visitors by acquisition channel</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <BarChart data={trafficSourceData} layout='vertical'>
              <XAxis type='number' stroke='#888888' fontSize={12} />
              <YAxis dataKey='source' type='category' stroke='#888888' fontSize={12} width={100} />
              <Tooltip
                contentStyle={{
                  background: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
              />
              <Bar dataKey='visits' fill='hsl(var(--primary))' radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Device Distribution</CardTitle>
          <CardDescription>Users by device type</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <PieChart>
              <Pie
                data={deviceData}
                cx='50%'
                cy='50%'
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey='value'
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {deviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Conversion Funnel</CardTitle>
          <CardDescription>User journey stages</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <AreaChart data={conversionFunnelData}>
              <XAxis dataKey='stage' stroke='#888888' fontSize={10} />
              <YAxis stroke='#888888' fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
              />
              <Area
                type='monotone'
                dataKey='count'
                stroke='hsl(var(--primary))'
                fill='hsl(var(--primary) / 0.2)'
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Performance Metrics</CardTitle>
          <CardDescription>System health overview</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <RadarChart data={performanceData}>
              <PolarGrid stroke='hsl(var(--border))' />
              <PolarAngleAxis dataKey='metric' stroke='#888888' fontSize={10} />
              <Radar
                name='Score'
                dataKey='value'
                stroke='hsl(var(--primary))'
                fill='hsl(var(--primary) / 0.2)'
                strokeWidth={2}
              />
              <Tooltip
                contentStyle={{
                  background: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className='md:col-span-2'>
        <CardHeader>
          <CardTitle>Real-time Users</CardTitle>
          <CardDescription>Active users throughout the day</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={200}>
            <AreaChart data={realtimeData}>
              <XAxis dataKey='time' stroke='#888888' fontSize={12} />
              <YAxis stroke='#888888' fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
              />
              <Area
                type='monotone'
                dataKey='users'
                stroke='hsl(var(--primary))'
                fill='hsl(var(--primary) / 0.3)'
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
