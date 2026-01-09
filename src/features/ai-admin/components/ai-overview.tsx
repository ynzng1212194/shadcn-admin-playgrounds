import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'

const data = [
  { date: 'Jan 1', requests: 45000, tokens: 12000000 },
  { date: 'Jan 5', requests: 52000, tokens: 14500000 },
  { date: 'Jan 10', requests: 48000, tokens: 13200000 },
  { date: 'Jan 15', requests: 61000, tokens: 16800000 },
  { date: 'Jan 20', requests: 55000, tokens: 15100000 },
  { date: 'Jan 25', requests: 67000, tokens: 18500000 },
  { date: 'Jan 30', requests: 72000, tokens: 19800000 },
]

export function AIOverview() {
  return (
    <ResponsiveContainer width='100%' height={350}>
      <AreaChart data={data}>
        <XAxis
          dataKey='date'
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
          formatter={(value, name) => [
            name === 'requests' ? (value ?? 0).toLocaleString() : `${(Number(value ?? 0) / 1000000).toFixed(1)}M`,
            name === 'requests' ? 'API Requests' : 'Tokens Used'
          ]}
        />
        <Area
          type='monotone'
          dataKey='requests'
          stackId='1'
          stroke='hsl(var(--primary))'
          fill='hsl(var(--primary) / 0.2)'
          name='requests'
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
