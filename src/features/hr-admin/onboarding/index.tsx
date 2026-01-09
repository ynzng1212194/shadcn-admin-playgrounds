import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Checkbox } from '@/components/ui/checkbox'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { UserPlus, Calendar, FileText, Laptop, Building, Users, CheckCircle2 } from 'lucide-react'

const newHires = [
  {
    id: 1,
    name: 'Emily Davis',
    email: 'emily.davis@company.com',
    position: 'UX Designer',
    department: 'Design',
    startDate: '2024-01-22',
    progress: 75,
    avatar: '/avatars/03.png',
    tasks: [
      { id: 1, task: 'Complete paperwork', completed: true },
      { id: 2, task: 'Set up workstation', completed: true },
      { id: 3, task: 'Meet team members', completed: true },
      { id: 4, task: 'Complete orientation training', completed: false },
      { id: 5, task: 'Access to tools setup', completed: false },
    ],
  },
  {
    id: 2,
    name: 'David Kim',
    email: 'david.kim@company.com',
    position: 'Backend Developer',
    department: 'Engineering',
    startDate: '2024-01-22',
    progress: 40,
    avatar: '/avatars/04.png',
    tasks: [
      { id: 1, task: 'Complete paperwork', completed: true },
      { id: 2, task: 'Set up workstation', completed: true },
      { id: 3, task: 'Meet team members', completed: false },
      { id: 4, task: 'Complete orientation training', completed: false },
      { id: 5, task: 'Access to tools setup', completed: false },
    ],
  },
  {
    id: 3,
    name: 'Amanda Foster',
    email: 'amanda.foster@company.com',
    position: 'Sales Representative',
    department: 'Sales',
    startDate: '2024-01-29',
    progress: 20,
    avatar: '/avatars/05.png',
    tasks: [
      { id: 1, task: 'Complete paperwork', completed: true },
      { id: 2, task: 'Set up workstation', completed: false },
      { id: 3, task: 'Meet team members', completed: false },
      { id: 4, task: 'Complete orientation training', completed: false },
      { id: 5, task: 'Access to tools setup', completed: false },
    ],
  },
]

const onboardingStats = [
  { title: 'New Hires This Month', value: 8, icon: UserPlus, description: 'Starting soon' },
  { title: 'In Onboarding', value: 12, icon: Users, description: 'Currently active' },
  { title: 'Completed', value: 45, icon: CheckCircle2, description: 'This quarter' },
  { title: 'Avg. Completion Time', value: '5 days', icon: Calendar, description: 'Target: 7 days' },
]

export function EmployeeOnboarding() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>Employee Onboarding</div>
        <div className='ms-auto flex items-center space-x-4'>
          <Search />
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      <Main>
        <div className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <h1 className='text-2xl font-bold tracking-tight'>Employee Onboarding</h1>
            <p className='text-muted-foreground'>
              Track and manage new employee onboarding progress
            </p>
          </div>
          <Button>
            <UserPlus className='mr-2 h-4 w-4' />
            Add New Hire
          </Button>
        </div>

        {/* Stats Cards */}
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {onboardingStats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                <CardTitle className='text-sm font-medium'>{stat.title}</CardTitle>
                <stat.icon className='h-4 w-4 text-muted-foreground' />
              </CardHeader>
              <CardContent>
                <div className='text-2xl font-bold'>{stat.value}</div>
                <p className='text-xs text-muted-foreground'>{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Onboarding Checklist Template */}
        <Card className='mb-6'>
          <CardHeader>
            <CardTitle>Onboarding Checklist Template</CardTitle>
            <CardDescription>Standard tasks for all new hires</CardDescription>
          </CardHeader>
          <CardContent>
            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-5'>
              <div className='flex items-center gap-3 rounded-lg border p-4'>
                <div className='rounded-full bg-primary/10 p-2'>
                  <FileText className='h-5 w-5 text-primary' />
                </div>
                <div>
                  <div className='font-medium'>Paperwork</div>
                  <div className='text-sm text-muted-foreground'>Day 1</div>
                </div>
              </div>
              <div className='flex items-center gap-3 rounded-lg border p-4'>
                <div className='rounded-full bg-primary/10 p-2'>
                  <Laptop className='h-5 w-5 text-primary' />
                </div>
                <div>
                  <div className='font-medium'>Workstation</div>
                  <div className='text-sm text-muted-foreground'>Day 1-2</div>
                </div>
              </div>
              <div className='flex items-center gap-3 rounded-lg border p-4'>
                <div className='rounded-full bg-primary/10 p-2'>
                  <Users className='h-5 w-5 text-primary' />
                </div>
                <div>
                  <div className='font-medium'>Team Meet</div>
                  <div className='text-sm text-muted-foreground'>Day 2-3</div>
                </div>
              </div>
              <div className='flex items-center gap-3 rounded-lg border p-4'>
                <div className='rounded-full bg-primary/10 p-2'>
                  <Building className='h-5 w-5 text-primary' />
                </div>
                <div>
                  <div className='font-medium'>Orientation</div>
                  <div className='text-sm text-muted-foreground'>Day 3-5</div>
                </div>
              </div>
              <div className='flex items-center gap-3 rounded-lg border p-4'>
                <div className='rounded-full bg-primary/10 p-2'>
                  <CheckCircle2 className='h-5 w-5 text-primary' />
                </div>
                <div>
                  <div className='font-medium'>Complete</div>
                  <div className='text-sm text-muted-foreground'>Day 5-7</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* New Hires in Progress */}
        <div className='grid gap-6 lg:grid-cols-2 xl:grid-cols-3'>
          {newHires.map((hire) => (
            <Card key={hire.id}>
              <CardHeader>
                <div className='flex items-center gap-4'>
                  <Avatar className='h-12 w-12'>
                    <AvatarImage src={hire.avatar} />
                    <AvatarFallback>
                      {hire.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className='text-lg'>{hire.name}</CardTitle>
                    <CardDescription>{hire.position}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className='mb-4 flex items-center justify-between text-sm'>
                  <span className='text-muted-foreground'>Start Date: {hire.startDate}</span>
                  <Badge variant='outline'>{hire.department}</Badge>
                </div>

                <div className='mb-4'>
                  <div className='mb-2 flex items-center justify-between text-sm'>
                    <span>Progress</span>
                    <span className='font-medium'>{hire.progress}%</span>
                  </div>
                  <Progress value={hire.progress} className='h-2' />
                </div>

                <div className='space-y-3'>
                  {hire.tasks.map((task) => (
                    <div key={task.id} className='flex items-center gap-3'>
                      <Checkbox checked={task.completed} disabled />
                      <span
                        className={`text-sm ${
                          task.completed ? 'text-muted-foreground line-through' : ''
                        }`}
                      >
                        {task.task}
                      </span>
                    </div>
                  ))}
                </div>

                <Button variant='outline' className='mt-4 w-full'>
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </Main>
    </>
  )
}

// Simple Progress component if not available
function Progress({ value, className }: { value: number; className?: string }) {
  return (
    <div className={`w-full overflow-hidden rounded-full bg-muted ${className}`}>
      <div
        className='h-full bg-primary transition-all'
        style={{ width: `${value}%` }}
      />
    </div>
  )
}
