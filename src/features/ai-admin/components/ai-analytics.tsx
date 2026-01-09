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
  Line,
  LineChart
} from 'recharts'

const modelPerformance = [
  { model: 'GPT-4', accuracy: 98, latency: 320 },
  { model: 'GPT-3.5', accuracy: 94, latency: 180 },
  { model: 'Claude', accuracy: 96, latency: 250 },
  { model: 'Llama', accuracy: 89, latency: 150 },
  { model: 'Custom', accuracy: 92, latency: 200 },
]

const usageDistribution = [
  { name: 'Chatbot', value: 45, color: 'hsl(var(--primary))' },
  { name: 'Code Review', value: 28, color: 'hsl(var(--primary) / 0.8)' },
  { name: 'AI Detection', value: 15, color: 'hsl(var(--primary) / 0.6)' },
  { name: 'Content Gen', value: 8, color: 'hsl(var(--primary) / 0.4)' },
  { name: 'Other', value: 4, color: 'hsl(var(--primary) / 0.2)' },
]

const responseTimeData = [
  { hour: '00:00', time: 180 },
  { hour: '04:00', time: 150 },
  { hour: '08:00', time: 280 },
  { hour: '12:00', time: 350 },
  { hour: '16:00', time: 320 },
  { hour: '20:00', time: 250 },
  { hour: '24:00', time: 190 },
]

const errorRates = [
  { category: 'Timeout', count: 45 },
  { category: 'Rate Limit', count: 32 },
  { category: 'Invalid Input', count: 28 },
  { category: 'Model Error', count: 15 },
  { category: 'Auth Error', count: 8 },
]

export function AIAnalytics() {
  return (
    <div className='grid gap-4 md:grid-cols-2'>
      <Card>
        <CardHeader>
          <CardTitle>Model Performance</CardTitle>
          <CardDescription>Accuracy and latency comparison</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <BarChart data={modelPerformance}>
              <XAxis dataKey='model' stroke='#888888' fontSize={12} />
              <YAxis stroke='#888888' fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
              />
              <Bar dataKey='accuracy' fill='hsl(var(--primary))' radius={[4, 4, 0, 0]} name='Accuracy %' />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Usage Distribution</CardTitle>
          <CardDescription>Requests by tool type</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <PieChart>
              <Pie
                data={usageDistribution}
                cx='50%'
                cy='50%'
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey='value'
              >
                {usageDistribution.map((entry, index) => (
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
          <div className='mt-4 flex flex-wrap justify-center gap-4'>
            {usageDistribution.map((item) => (
              <div key={item.name} className='flex items-center gap-2'>
                <div
                  className='h-3 w-3 rounded-full'
                  style={{ backgroundColor: item.color }}
                />
                <span className='text-sm text-muted-foreground'>
                  {item.name} ({item.value}%)
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Response Time Trend</CardTitle>
          <CardDescription>Average latency throughout the day</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <LineChart data={responseTimeData}>
              <XAxis dataKey='hour' stroke='#888888' fontSize={12} />
              <YAxis stroke='#888888' fontSize={12} tickFormatter={(value) => `${value}ms`} />
              <Tooltip
                contentStyle={{
                  background: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
                formatter={(value) => [`${value}ms`, 'Response Time']}
              />
              <Line
                type='monotone'
                dataKey='time'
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
          <CardTitle>Error Distribution</CardTitle>
          <CardDescription>Errors by category</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <BarChart data={errorRates} layout='vertical'>
              <XAxis type='number' stroke='#888888' fontSize={12} />
              <YAxis dataKey='category' type='category' stroke='#888888' fontSize={12} width={80} />
              <Tooltip
                contentStyle={{
                  background: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
              />
              <Bar dataKey='count' fill='hsl(var(--destructive) / 0.8)' radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
