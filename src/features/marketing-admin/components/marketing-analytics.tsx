import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Line, LineChart } from 'recharts'

const channelData = [
  { channel: 'Email', leads: 450, conversions: 45 },
  { channel: 'Social', leads: 380, conversions: 38 },
  { channel: 'PPC', leads: 320, conversions: 48 },
  { channel: 'Organic', leads: 280, conversions: 35 },
  { channel: 'Referral', leads: 180, conversions: 27 },
]

const audienceData = [
  { name: '18-24', value: 15, color: 'hsl(var(--primary))' },
  { name: '25-34', value: 35, color: 'hsl(var(--primary) / 0.8)' },
  { name: '35-44', value: 25, color: 'hsl(var(--primary) / 0.6)' },
  { name: '45-54', value: 15, color: 'hsl(var(--primary) / 0.4)' },
  { name: '55+', value: 10, color: 'hsl(var(--primary) / 0.2)' },
]

const conversionData = [
  { week: 'W1', rate: 1.2 },
  { week: 'W2', rate: 1.5 },
  { week: 'W3', rate: 1.8 },
  { week: 'W4', rate: 1.6 },
  { week: 'W5', rate: 2.0 },
  { week: 'W6', rate: 2.2 },
  { week: 'W7', rate: 1.9 },
  { week: 'W8', rate: 2.4 },
]

const topContentData = [
  { content: 'Product Demo Video', views: 45000, engagement: '8.5%' },
  { content: 'How-to Guide', views: 32000, engagement: '12.3%' },
  { content: 'Customer Success Story', views: 28000, engagement: '15.2%' },
  { content: 'Industry Report', views: 21000, engagement: '18.5%' },
  { content: 'Webinar Recording', views: 18000, engagement: '22.1%' },
]

export function MarketingAnalytics() {
  return (
    <div className='grid gap-4 md:grid-cols-2'>
      <Card>
        <CardHeader>
          <CardTitle>Channel Performance</CardTitle>
          <CardDescription>Leads and conversions by channel</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <BarChart data={channelData} layout='vertical'>
              <XAxis type='number' stroke='#888888' fontSize={12} />
              <YAxis dataKey='channel' type='category' stroke='#888888' fontSize={12} width={60} />
              <Tooltip
                contentStyle={{
                  background: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
              />
              <Bar dataKey='leads' fill='hsl(var(--primary))' radius={[0, 4, 4, 0]} name='Leads' />
              <Bar dataKey='conversions' fill='hsl(var(--primary) / 0.5)' radius={[0, 4, 4, 0]} name='Conversions' />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Audience Demographics</CardTitle>
          <CardDescription>Age distribution of audience</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <PieChart>
              <Pie
                data={audienceData}
                cx='50%'
                cy='50%'
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey='value'
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {audienceData.map((entry, index) => (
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
          <CardTitle>Conversion Rate Trend</CardTitle>
          <CardDescription>Weekly conversion rate</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <LineChart data={conversionData}>
              <XAxis dataKey='week' stroke='#888888' fontSize={12} />
              <YAxis stroke='#888888' fontSize={12} tickFormatter={(value) => `${value}%`} />
              <Tooltip
                contentStyle={{
                  background: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
                formatter={(value) => [`${value}%`, 'Conversion Rate']}
              />
              <Line
                type='monotone'
                dataKey='rate'
                stroke='hsl(var(--primary))'
                strokeWidth={2}
                dot={{ fill: 'hsl(var(--primary))' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Top Performing Content</CardTitle>
          <CardDescription>Most viewed content this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='space-y-4'>
            {topContentData.map((item, index) => (
              <div key={item.content} className='flex items-center gap-4'>
                <div className='flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium'>
                  {index + 1}
                </div>
                <div className='flex-1'>
                  <div className='text-sm font-medium'>{item.content}</div>
                  <div className='text-xs text-muted-foreground'>
                    {item.views.toLocaleString()} views • {item.engagement} engagement
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
