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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  FileText,
  Plus,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  Download,
  Eye,
  MoreHorizontal
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const assignments = [
  {
    id: 1,
    title: 'React Component Architecture',
    course: 'Introduction to React',
    dueDate: '2024-01-25',
    submissions: 42,
    totalStudents: 56,
    status: 'Active',
    avgScore: 85,
  },
  {
    id: 2,
    title: 'Data Visualization Project',
    course: 'Data Science Fundamentals',
    dueDate: '2024-01-28',
    submissions: 28,
    totalStudents: 45,
    status: 'Active',
    avgScore: null,
  },
  {
    id: 3,
    title: 'UX Case Study Analysis',
    course: 'UX Design Principles',
    dueDate: '2024-01-20',
    submissions: 38,
    totalStudents: 38,
    status: 'Grading',
    avgScore: 78,
  },
  {
    id: 4,
    title: 'Project Plan Template',
    course: 'Project Management Basics',
    dueDate: '2024-01-18',
    submissions: 52,
    totalStudents: 52,
    status: 'Completed',
    avgScore: 92,
  },
]

const recentSubmissions = [
  { id: 1, student: 'John Doe', assignment: 'React Component Architecture', submittedAt: '2024-01-19 10:30 AM', status: 'Pending Review', avatar: '/avatars/01.png' },
  { id: 2, student: 'Jane Smith', assignment: 'React Component Architecture', submittedAt: '2024-01-19 09:15 AM', status: 'Graded', score: 88, avatar: '/avatars/02.png' },
  { id: 3, student: 'Mike Johnson', assignment: 'Data Visualization Project', submittedAt: '2024-01-19 08:45 AM', status: 'Pending Review', avatar: '/avatars/03.png' },
  { id: 4, student: 'Sarah Wilson', assignment: 'UX Case Study Analysis', submittedAt: '2024-01-18 11:20 PM', status: 'Graded', score: 95, avatar: '/avatars/04.png' },
  { id: 5, student: 'Tom Brown', assignment: 'React Component Architecture', submittedAt: '2024-01-18 10:00 PM', status: 'Late', avatar: '/avatars/05.png' },
]

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'Active': 'default',
  'Grading': 'secondary',
  'Completed': 'outline',
  'Pending Review': 'secondary',
  'Graded': 'default',
  'Late': 'destructive',
}

export function Assignments() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>Assignments</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>Assignment Management</h1>
            <p className='text-muted-foreground'>
              Create, manage, and grade student assignments
            </p>
          </div>
          <Button>
            <Plus className='mr-2 h-4 w-4' />
            Create Assignment
          </Button>
        </div>

        {/* Stats Cards */}
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>Active Assignments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>12</div>
              <p className='text-xs text-muted-foreground'>Across all courses</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>Pending Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>48</div>
              <p className='text-xs text-muted-foreground'>Submissions to grade</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>Avg. Submission Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>89%</div>
              <p className='text-xs text-muted-foreground'>On-time submissions</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>Avg. Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>84%</div>
              <p className='text-xs text-muted-foreground'>This semester</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue='all' className='space-y-4'>
          <TabsList>
            <TabsTrigger value='all'>All Assignments</TabsTrigger>
            <TabsTrigger value='submissions'>Recent Submissions</TabsTrigger>
            <TabsTrigger value='grading'>Needs Grading</TabsTrigger>
          </TabsList>

          <TabsContent value='all' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>All Assignments</CardTitle>
                <CardDescription>Manage course assignments</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Assignment</TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Submissions</TableHead>
                      <TableHead>Avg. Score</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className='text-right'>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {assignments.map((assignment) => (
                      <TableRow key={assignment.id}>
                        <TableCell className='font-medium'>
                          <div className='flex items-center gap-2'>
                            <FileText className='h-4 w-4 text-muted-foreground' />
                            {assignment.title}
                          </div>
                        </TableCell>
                        <TableCell>{assignment.course}</TableCell>
                        <TableCell>
                          <div className='flex items-center gap-1'>
                            <Calendar className='h-3 w-3 text-muted-foreground' />
                            {assignment.dueDate}
                          </div>
                        </TableCell>
                        <TableCell>
                          {assignment.submissions}/{assignment.totalStudents}
                        </TableCell>
                        <TableCell>
                          {assignment.avgScore ? `${assignment.avgScore}%` : '-'}
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusColors[assignment.status]}>
                            {assignment.status}
                          </Badge>
                        </TableCell>
                        <TableCell className='text-right'>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant='ghost' size='icon'>
                                <MoreHorizontal className='h-4 w-4' />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align='end'>
                              <DropdownMenuItem>
                                <Eye className='mr-2 h-4 w-4' /> View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Download className='mr-2 h-4 w-4' /> Download All
                              </DropdownMenuItem>
                              <DropdownMenuItem>Edit</DropdownMenuItem>
                              <DropdownMenuItem className='text-destructive'>
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='submissions' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Recent Submissions</CardTitle>
                <CardDescription>Latest student submissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className='space-y-4'>
                  {recentSubmissions.map((submission) => (
                    <div key={submission.id} className='flex items-center justify-between rounded-lg border p-4'>
                      <div className='flex items-center gap-4'>
                        <Avatar className='h-10 w-10'>
                          <AvatarImage src={submission.avatar} />
                          <AvatarFallback>
                            {submission.student.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className='font-medium'>{submission.student}</div>
                          <div className='text-sm text-muted-foreground'>
                            {submission.assignment}
                          </div>
                          <div className='flex items-center gap-1 text-xs text-muted-foreground'>
                            <Clock className='h-3 w-3' />
                            {submission.submittedAt}
                          </div>
                        </div>
                      </div>
                      <div className='flex items-center gap-4'>
                        <Badge variant={statusColors[submission.status]}>
                          {submission.status === 'Graded' ? (
                            <span className='flex items-center gap-1'>
                              <CheckCircle className='h-3 w-3' />
                              {submission.score}%
                            </span>
                          ) : submission.status === 'Late' ? (
                            <span className='flex items-center gap-1'>
                              <AlertCircle className='h-3 w-3' />
                              Late
                            </span>
                          ) : (
                            submission.status
                          )}
                        </Badge>
                        <Button variant='outline' size='sm'>
                          Review
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='grading' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Needs Grading</CardTitle>
                <CardDescription>Submissions awaiting review</CardDescription>
              </CardHeader>
              <CardContent>
                <div className='space-y-4'>
                  {recentSubmissions
                    .filter(s => s.status === 'Pending Review' || s.status === 'Late')
                    .map((submission) => (
                      <div key={submission.id} className='flex items-center justify-between rounded-lg border p-4'>
                        <div className='flex items-center gap-4'>
                          <Avatar className='h-10 w-10'>
                            <AvatarImage src={submission.avatar} />
                            <AvatarFallback>
                              {submission.student.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className='font-medium'>{submission.student}</div>
                            <div className='text-sm text-muted-foreground'>
                              {submission.assignment}
                            </div>
                          </div>
                        </div>
                        <div className='flex items-center gap-2'>
                          <Button variant='outline' size='sm'>
                            <Eye className='mr-2 h-4 w-4' />
                            View
                          </Button>
                          <Button size='sm'>Grade</Button>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </Main>
    </>
  )
}
