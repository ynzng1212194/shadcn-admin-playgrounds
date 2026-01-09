import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts'

const hiringTrendData = [
  { month: 'Jan', hires: 12, departures: 4 },
  { month: 'Feb', hires: 15, departures: 3 },
  { month: 'Mar', hires: 18, departures: 5 },
  { month: 'Apr', hires: 14, departures: 2 },
  { month: 'May', hires: 16, departures: 4 },
  { month: 'Jun', hires: 22, departures: 3 },
]

const departmentData = [
  { name: 'Engineering', value: 45, color: 'hsl(var(--primary))' },
  { name: 'Product', value: 20, color: 'hsl(var(--primary) / 0.8)' },
  { name: 'Design', value: 15, color: 'hsl(var(--primary) / 0.6)' },
  { name: 'Marketing', value: 12, color: 'hsl(var(--primary) / 0.4)' },
  { name: 'Sales', value: 8, color: 'hsl(var(--primary) / 0.2)' },
]

const sourceData = [
  { source: 'LinkedIn', candidates: 245 },
  { source: 'Job Boards', candidates: 189 },
  { source: 'Referrals', candidates: 134 },
  { source: 'Career Site', candidates: 98 },
  { source: 'Other', candidates: 45 },
]

export function HRAnalytics() {
  return (
    <div className='grid gap-4 md:grid-cols-2'>
      <Card>
        <CardHeader>
          <CardTitle>Hiring vs Departures</CardTitle>
          <CardDescription>Monthly trend analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <AreaChart data={hiringTrendData}>
              <XAxis dataKey='month' stroke='#888888' fontSize={12} />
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
                dataKey='hires'
                stackId='1'
                stroke='hsl(var(--primary))'
                fill='hsl(var(--primary) / 0.5)'
                name='New Hires'
              />
              <Area
                type='monotone'
                dataKey='departures'
                stackId='2'
                stroke='hsl(var(--destructive))'
                fill='hsl(var(--destructive) / 0.5)'
                name='Departures'
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Hiring by Department</CardTitle>
          <CardDescription>Distribution of open positions</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <PieChart>
              <Pie
                data={departmentData}
                cx='50%'
                cy='50%'
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey='value'
              >
                {departmentData.map((entry, index) => (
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
            {departmentData.map((item) => (
              <div key={item.name} className='flex items-center gap-2'>
                <div
                  className='h-3 w-3 rounded-full'
                  style={{ backgroundColor: item.color }}
                />
                <span className='text-sm text-muted-foreground'>{item.name}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className='md:col-span-2'>
        <CardHeader>
          <CardTitle>Candidate Sources</CardTitle>
          <CardDescription>Where candidates are coming from</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='space-y-4'>
            {sourceData.map((item) => (
              <div key={item.source} className='flex items-center gap-4'>
                <div className='w-24 text-sm font-medium'>{item.source}</div>
                <div className='flex-1'>
                  <div className='h-4 overflow-hidden rounded-full bg-muted'>
                    <div
                      className='h-full bg-primary transition-all'
                      style={{
                        width: `${(item.candidates / 245) * 100}%`,
                      }}
                    />
                  </div>
                </div>
                <div className='w-12 text-right text-sm text-muted-foreground'>
                  {item.candidates}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
