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
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Briefcase, 
  Users, 
  Eye, 
  Clock, 
  Plus,
  GripVertical,
  MoreHorizontal,
  Calendar,
  MapPin
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface Candidate {
  id: number
  name: string
  email: string
  avatar: string
  position: string
  appliedDate: string
}

interface Stage {
  id: string
  title: string
  color: string
  candidates: Candidate[]
}

const stages: Stage[] = [
  {
    id: 'applied',
    title: 'Applied',
    color: 'bg-slate-500',
    candidates: [
      { id: 1, name: 'John Doe', email: 'john@email.com', avatar: '/avatars/01.png', position: 'Frontend Developer', appliedDate: '2024-01-18' },
      { id: 2, name: 'Jane Smith', email: 'jane@email.com', avatar: '/avatars/02.png', position: 'Frontend Developer', appliedDate: '2024-01-17' },
      { id: 3, name: 'Mike Johnson', email: 'mike@email.com', avatar: '/avatars/03.png', position: 'Backend Developer', appliedDate: '2024-01-16' },
    ],
  },
  {
    id: 'screening',
    title: 'Screening',
    color: 'bg-blue-500',
    candidates: [
      { id: 4, name: 'Sarah Wilson', email: 'sarah@email.com', avatar: '/avatars/04.png', position: 'UX Designer', appliedDate: '2024-01-15' },
      { id: 5, name: 'Tom Brown', email: 'tom@email.com', avatar: '/avatars/05.png', position: 'Product Manager', appliedDate: '2024-01-14' },
    ],
  },
  {
    id: 'interview',
    title: 'Interview',
    color: 'bg-yellow-500',
    candidates: [
      { id: 6, name: 'Emily Davis', email: 'emily@email.com', avatar: '/avatars/06.png', position: 'DevOps Engineer', appliedDate: '2024-01-10' },
      { id: 7, name: 'Chris Lee', email: 'chris@email.com', avatar: '/avatars/01.png', position: 'Data Analyst', appliedDate: '2024-01-09' },
      { id: 8, name: 'Anna Martinez', email: 'anna@email.com', avatar: '/avatars/02.png', position: 'Marketing Lead', appliedDate: '2024-01-08' },
      { id: 9, name: 'David Kim', email: 'david@email.com', avatar: '/avatars/03.png', position: 'Sales Rep', appliedDate: '2024-01-07' },
    ],
  },
  {
    id: 'offer',
    title: 'Offer',
    color: 'bg-green-500',
    candidates: [
      { id: 10, name: 'Lisa Anderson', email: 'lisa@email.com', avatar: '/avatars/04.png', position: 'Senior Developer', appliedDate: '2024-01-05' },
    ],
  },
  {
    id: 'hired',
    title: 'Hired',
    color: 'bg-emerald-600',
    candidates: [
      { id: 11, name: 'Robert Chen', email: 'robert@email.com', avatar: '/avatars/05.png', position: 'Tech Lead', appliedDate: '2024-01-01' },
    ],
  },
]

const jobs = [
  { id: 1, title: 'Senior Frontend Developer', department: 'Engineering', location: 'Remote', applicants: 45, status: 'Open', posted: '2024-01-10' },
  { id: 2, title: 'Product Manager', department: 'Product', location: 'New York', applicants: 32, status: 'Open', posted: '2024-01-08' },
  { id: 3, title: 'UX Designer', department: 'Design', location: 'San Francisco', applicants: 28, status: 'Open', posted: '2024-01-05' },
  { id: 4, title: 'DevOps Engineer', department: 'Engineering', location: 'Remote', applicants: 19, status: 'Open', posted: '2024-01-03' },
]

export function ApplicantTracking() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>Applicant Tracking System</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>Applicant Tracking System</h1>
            <p className='text-muted-foreground'>
              Manage job postings and track candidates through the hiring pipeline
            </p>
          </div>
          <Button>
            <Plus className='mr-2 h-4 w-4' />
            Post New Job
          </Button>
        </div>

        {/* Stats Cards */}
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Active Jobs</CardTitle>
              <Briefcase className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>12</div>
              <p className='text-xs text-muted-foreground'>4 urgent positions</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Total Applicants</CardTitle>
              <Users className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>156</div>
              <p className='text-xs text-muted-foreground'>+23 this week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>In Interview</CardTitle>
              <Eye className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>24</div>
              <p className='text-xs text-muted-foreground'>8 scheduled today</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Time to Hire</CardTitle>
              <Clock className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>18 days</div>
              <p className='text-xs text-muted-foreground'>Avg. this month</p>
            </CardContent>
          </Card>
        </div>

        {/* Active Jobs */}
        <Card className='mb-6'>
          <CardHeader>
            <CardTitle>Active Job Postings</CardTitle>
            <CardDescription>Currently open positions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
              {jobs.map((job) => (
                <Card key={job.id} className='cursor-pointer transition-shadow hover:shadow-md'>
                  <CardHeader className='pb-2'>
                    <CardTitle className='text-base'>{job.title}</CardTitle>
                    <CardDescription>{job.department}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className='flex items-center gap-2 text-sm text-muted-foreground'>
                      <MapPin className='h-3 w-3' />
                      {job.location}
                    </div>
                    <div className='mt-2 flex items-center gap-2 text-sm text-muted-foreground'>
                      <Users className='h-3 w-3' />
                      {job.applicants} applicants
                    </div>
                    <div className='mt-2 flex items-center gap-2 text-sm text-muted-foreground'>
                      <Calendar className='h-3 w-3' />
                      Posted {job.posted}
                    </div>
                    <Badge className='mt-3' variant='outline'>
                      {job.status}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Kanban Board */}
        <Card>
          <CardHeader>
            <CardTitle>Hiring Pipeline</CardTitle>
            <CardDescription>Drag and drop candidates between stages</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className='w-full'>
              <div className='flex gap-4 pb-4' style={{ minWidth: '1000px' }}>
                {stages.map((stage) => (
                  <div
                    key={stage.id}
                    className='flex w-72 flex-shrink-0 flex-col rounded-lg bg-muted/50'
                  >
                    <div className='flex items-center justify-between p-4'>
                      <div className='flex items-center gap-2'>
                        <div className={`h-3 w-3 rounded-full ${stage.color}`} />
                        <h3 className='font-semibold'>{stage.title}</h3>
                        <Badge variant='secondary' className='ml-1'>
                          {stage.candidates.length}
                        </Badge>
                      </div>
                      <Button variant='ghost' size='icon' className='h-8 w-8'>
                        <Plus className='h-4 w-4' />
                      </Button>
                    </div>
                    <ScrollArea className='h-[400px] px-2'>
                      <div className='space-y-2 p-2'>
                        {stage.candidates.map((candidate) => (
                          <Card
                            key={candidate.id}
                            className='cursor-grab active:cursor-grabbing'
                          >
                            <CardContent className='p-3'>
                              <div className='flex items-start gap-3'>
                                <GripVertical className='mt-1 h-4 w-4 text-muted-foreground' />
                                <Avatar className='h-8 w-8'>
                                  <AvatarImage src={candidate.avatar} />
                                  <AvatarFallback>
                                    {candidate.name
                                      .split(' ')
                                      .map((n) => n[0])
                                      .join('')}
                                  </AvatarFallback>
                                </Avatar>
                                <div className='flex-1 space-y-1'>
                                  <div className='flex items-center justify-between'>
                                    <p className='text-sm font-medium'>
                                      {candidate.name}
                                    </p>
                                    <DropdownMenu>
                                      <DropdownMenuTrigger asChild>
                                        <Button
                                          variant='ghost'
                                          className='h-6 w-6 p-0'
                                        >
                                          <MoreHorizontal className='h-4 w-4' />
                                        </Button>
                                      </DropdownMenuTrigger>
                                      <DropdownMenuContent align='end'>
                                        <DropdownMenuItem>
                                          View Profile
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                          Schedule Interview
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                          Send Email
                                        </DropdownMenuItem>
                                        <DropdownMenuItem className='text-destructive'>
                                          Reject
                                        </DropdownMenuItem>
                                      </DropdownMenuContent>
                                    </DropdownMenu>
                                  </div>
                                  <p className='text-xs text-muted-foreground'>
                                    {candidate.position}
                                  </p>
                                  <p className='text-xs text-muted-foreground'>
                                    Applied: {candidate.appliedDate}
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </Main>
    </>
  )
}
