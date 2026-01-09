import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { 
  Area, 
  AreaChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar
} from 'recharts'

const engagementData = [
  { week: 'W1', active: 1200, lessons: 2400, time: 3.2 },
  { week: 'W2', active: 1350, lessons: 2800, time: 3.5 },
  { week: 'W3', active: 1280, lessons: 2600, time: 3.3 },
  { week: 'W4', active: 1450, lessons: 3100, time: 3.8 },
  { week: 'W5', active: 1520, lessons: 3400, time: 4.0 },
  { week: 'W6', active: 1680, lessons: 3800, time: 4.2 },
]

const categoryDistribution = [
  { name: 'Development', value: 35, color: 'hsl(var(--primary))' },
  { name: 'Design', value: 22, color: 'hsl(var(--primary) / 0.8)' },
  { name: 'Business', value: 18, color: 'hsl(var(--primary) / 0.6)' },
  { name: 'Data Science', value: 15, color: 'hsl(var(--primary) / 0.4)' },
  { name: 'Other', value: 10, color: 'hsl(var(--primary) / 0.2)' },
]

const skillsData = [
  { skill: 'Problem Solving', score: 85 },
  { skill: 'Critical Thinking', score: 78 },
  { skill: 'Communication', score: 72 },
  { skill: 'Technical Skills', score: 90 },
  { skill: 'Creativity', score: 68 },
  { skill: 'Collaboration', score: 82 },
]

const performanceMetrics = [
  { metric: 'Quiz Pass Rate', value: '89%', change: '+3%' },
  { metric: 'Assignment Completion', value: '94%', change: '+5%' },
  { metric: 'Avg. Session Duration', value: '45 min', change: '+8 min' },
  { metric: 'Course Dropout Rate', value: '12%', change: '-2%' },
]

export function LearningAnalytics() {
  return (
    <div className='grid gap-4 md:grid-cols-2'>
      <Card>
        <CardHeader>
          <CardTitle>Engagement Trends</CardTitle>
          <CardDescription>Weekly learning activity</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <AreaChart data={engagementData}>
              <XAxis dataKey='week' stroke='#888888' fontSize={12} />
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
                dataKey='active'
                stackId='1'
                stroke='hsl(var(--primary))'
                fill='hsl(var(--primary) / 0.3)'
                name='Active Students'
              />
              <Area
                type='monotone'
                dataKey='lessons'
                stackId='2'
                stroke='hsl(var(--primary) / 0.7)'
                fill='hsl(var(--primary) / 0.5)'
                name='Lessons Viewed'
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Course Categories</CardTitle>
          <CardDescription>Distribution of enrollments</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <PieChart>
              <Pie
                data={categoryDistribution}
                cx='50%'
                cy='50%'
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey='value'
              >
                {categoryDistribution.map((entry, index) => (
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
            {categoryDistribution.map((item) => (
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
          <CardTitle>Skills Assessment</CardTitle>
          <CardDescription>Average skill scores across students</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={300}>
            <RadarChart data={skillsData}>
              <PolarGrid stroke='hsl(var(--border))' />
              <PolarAngleAxis dataKey='skill' stroke='#888888' fontSize={10} />
              <Radar
                name='Score'
                dataKey='score'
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

      <Card>
        <CardHeader>
          <CardTitle>Performance Metrics</CardTitle>
          <CardDescription>Key learning indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='grid grid-cols-2 gap-4'>
            {performanceMetrics.map((item) => (
              <div key={item.metric} className='rounded-lg border p-4'>
                <div className='text-sm text-muted-foreground'>{item.metric}</div>
                <div className='mt-1 text-2xl font-bold'>{item.value}</div>
                <div className={`mt-1 text-sm ${
                  item.change.startsWith('+') ? 'text-green-500' : 
                  item.change.startsWith('-') && item.metric.includes('Dropout') ? 'text-green-500' : 'text-muted-foreground'
                }`}>
                  {item.change} from last month
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
