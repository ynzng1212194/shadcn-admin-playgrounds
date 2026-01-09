import { Badge } from '@/components/ui/badge'

const courses = [
  {
    name: 'Introduction to React',
    category: 'Development',
    enrolled: 456,
    completion: 85,
    rating: 4.8,
  },
  {
    name: 'Data Science Fundamentals',
    category: 'Data',
    enrolled: 389,
    completion: 72,
    rating: 4.7,
  },
  {
    name: 'UX Design Principles',
    category: 'Design',
    enrolled: 312,
    completion: 68,
    rating: 4.9,
  },
  {
    name: 'Project Management Basics',
    category: 'Business',
    enrolled: 278,
    completion: 91,
    rating: 4.6,
  },
  {
    name: 'Machine Learning 101',
    category: 'AI',
    enrolled: 234,
    completion: 58,
    rating: 4.5,
  },
]

const categoryColors: Record<string, string> = {
  'Development': 'bg-blue-500',
  'Data': 'bg-green-500',
  'Design': 'bg-purple-500',
  'Business': 'bg-orange-500',
  'AI': 'bg-pink-500',
}

export function CourseProgress() {
  return (
    <div className='space-y-6'>
      {courses.map((course) => (
        <div key={course.name} className='space-y-2'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <div className={`h-2 w-2 rounded-full ${categoryColors[course.category]}`} />
              <span className='text-sm font-medium'>{course.name}</span>
            </div>
            <Badge variant='outline'>{course.enrolled} enrolled</Badge>
          </div>
          <div className='flex items-center gap-2'>
            <div className='h-2 flex-1 overflow-hidden rounded-full bg-muted'>
              <div
                className='h-full bg-primary transition-all'
                style={{ width: `${course.completion}%` }}
              />
            </div>
            <span className='text-xs text-muted-foreground w-12 text-right'>
              {course.completion}%
            </span>
          </div>
          <div className='flex items-center justify-between text-xs text-muted-foreground'>
            <span>{course.category}</span>
            <span>⭐ {course.rating}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
