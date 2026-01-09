import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'

const data = [
  { name: 'Jan', impressions: 4000, clicks: 240, conversions: 24 },
  { name: 'Feb', impressions: 3000, clicks: 198, conversions: 22 },
  { name: 'Mar', impressions: 5000, clicks: 350, conversions: 35 },
  { name: 'Apr', impressions: 4500, clicks: 290, conversions: 29 },
  { name: 'May', impressions: 6000, clicks: 420, conversions: 42 },
  { name: 'Jun', impressions: 5500, clicks: 385, conversions: 38 },
  { name: 'Jul', impressions: 7000, clicks: 490, conversions: 49 },
  { name: 'Aug', impressions: 6500, clicks: 455, conversions: 46 },
  { name: 'Sep', impressions: 8000, clicks: 560, conversions: 56 },
  { name: 'Oct', impressions: 7500, clicks: 525, conversions: 53 },
  { name: 'Nov', impressions: 9000, clicks: 630, conversions: 63 },
  { name: 'Dec', impressions: 8500, clicks: 595, conversions: 60 },
]

export function MarketingOverview() {
  return (
    <ResponsiveContainer width='100%' height={350}>
      <AreaChart data={data}>
        <XAxis
          dataKey='name'
          stroke='#888888'
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke='#888888'
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value / 1000}k`}
        />
        <Tooltip
          contentStyle={{
            background: 'hsl(var(--background))',
            border: '1px solid hsl(var(--border))',
            borderRadius: '6px',
          }}
        />
        <Area
          type='monotone'
          dataKey='impressions'
          stackId='1'
          stroke='hsl(var(--primary))'
          fill='hsl(var(--primary) / 0.2)'
          name='Impressions'
        />
        <Area
          type='monotone'
          dataKey='clicks'
          stackId='2'
          stroke='hsl(var(--primary) / 0.7)'
          fill='hsl(var(--primary) / 0.4)'
          name='Clicks'
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
