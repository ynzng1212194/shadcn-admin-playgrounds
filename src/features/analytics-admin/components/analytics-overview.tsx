import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

const data = [
  { name: 'Jan', users: 4000, sessions: 8400, pageviews: 24000 },
  { name: 'Feb', users: 3000, sessions: 6800, pageviews: 18900 },
  { name: 'Mar', users: 5000, sessions: 9800, pageviews: 29800 },
  { name: 'Apr', users: 4500, sessions: 8900, pageviews: 26700 },
  { name: 'May', users: 6000, sessions: 11200, pageviews: 35600 },
  { name: 'Jun', users: 5500, sessions: 10500, pageviews: 32100 },
  { name: 'Jul', users: 7000, sessions: 12800, pageviews: 42000 },
  { name: 'Aug', users: 6500, sessions: 11900, pageviews: 38700 },
  { name: 'Sep', users: 8000, sessions: 14200, pageviews: 48000 },
  { name: 'Oct', users: 7500, sessions: 13500, pageviews: 45000 },
  { name: 'Nov', users: 9000, sessions: 16100, pageviews: 54000 },
  { name: 'Dec', users: 8500, sessions: 15200, pageviews: 51000 },
]

export function AnalyticsOverview() {
  return (
    <ResponsiveContainer width='100%' height={350}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray='3 3' stroke='hsl(var(--border))' />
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
        <Line
          type='monotone'
          dataKey='users'
          stroke='hsl(var(--primary))'
          strokeWidth={2}
          dot={false}
          name='Users'
        />
        <Line
          type='monotone'
          dataKey='sessions'
          stroke='hsl(var(--primary) / 0.6)'
          strokeWidth={2}
          dot={false}
          name='Sessions'
        />
        <Line
          type='monotone'
          dataKey='pageviews'
          stroke='hsl(var(--primary) / 0.3)'
          strokeWidth={2}
          dot={false}
          name='Page Views'
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
