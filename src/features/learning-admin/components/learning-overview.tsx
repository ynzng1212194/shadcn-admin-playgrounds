import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'

const data = [
  { day: 'Mon', lessons: 245, quizzes: 45, assignments: 32 },
  { day: 'Tue', lessons: 312, quizzes: 58, assignments: 41 },
  { day: 'Wed', lessons: 278, quizzes: 52, assignments: 38 },
  { day: 'Thu', lessons: 356, quizzes: 67, assignments: 45 },
  { day: 'Fri', lessons: 289, quizzes: 55, assignments: 35 },
  { day: 'Sat', lessons: 198, quizzes: 38, assignments: 22 },
  { day: 'Sun', lessons: 167, quizzes: 32, assignments: 18 },
]

export function LearningOverview() {
  return (
    <ResponsiveContainer width='100%' height={350}>
      <BarChart data={data}>
        <XAxis
          dataKey='day'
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
        />
        <Tooltip
          contentStyle={{
            background: 'hsl(var(--background))',
            border: '1px solid hsl(var(--border))',
            borderRadius: '6px',
          }}
        />
        <Bar dataKey='lessons' fill='hsl(var(--primary))' radius={[4, 4, 0, 0]} name='Lessons Completed' />
        <Bar dataKey='quizzes' fill='hsl(var(--primary) / 0.6)' radius={[4, 4, 0, 0]} name='Quizzes Taken' />
        <Bar dataKey='assignments' fill='hsl(var(--primary) / 0.3)' radius={[4, 4, 0, 0]} name='Assignments Submitted' />
      </BarChart>
    </ResponsiveContainer>
  )
}
