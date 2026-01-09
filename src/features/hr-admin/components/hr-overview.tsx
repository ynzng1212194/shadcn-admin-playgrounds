import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'

const data = [
  { name: 'Jan', applications: 45, hired: 12 },
  { name: 'Feb', applications: 52, hired: 15 },
  { name: 'Mar', applications: 61, hired: 18 },
  { name: 'Apr', applications: 48, hired: 14 },
  { name: 'May', applications: 55, hired: 16 },
  { name: 'Jun', applications: 67, hired: 22 },
  { name: 'Jul', applications: 72, hired: 24 },
  { name: 'Aug', applications: 58, hired: 19 },
  { name: 'Sep', applications: 65, hired: 21 },
  { name: 'Oct', applications: 78, hired: 26 },
  { name: 'Nov', applications: 82, hired: 28 },
  { name: 'Dec', applications: 70, hired: 23 },
]

export function HROverview() {
  return (
    <ResponsiveContainer width='100%' height={350}>
      <BarChart data={data}>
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
          tickFormatter={(value) => `${value}`}
        />
        <Tooltip
          contentStyle={{
            background: 'hsl(var(--background))',
            border: '1px solid hsl(var(--border))',
            borderRadius: '6px',
          }}
        />
        <Bar dataKey='applications' fill='hsl(var(--primary))' radius={[4, 4, 0, 0]} name='Applications' />
        <Bar dataKey='hired' fill='hsl(var(--primary) / 0.5)' radius={[4, 4, 0, 0]} name='Hired' />
      </BarChart>
    </ResponsiveContainer>
  )
}
