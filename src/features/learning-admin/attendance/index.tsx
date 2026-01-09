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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  CheckCircle,
  XCircle,
  Clock,
  Download,
  TrendingUp,
  AlertTriangle
} from 'lucide-react'
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'

const attendanceData = [
  { date: 'Mon', present: 145, absent: 8, late: 12 },
  { date: 'Tue', present: 152, absent: 5, late: 8 },
  { date: 'Wed', present: 148, absent: 10, late: 7 },
  { date: 'Thu', present: 155, absent: 3, late: 7 },
  { date: 'Fri', present: 140, absent: 15, late: 10 },
]

const students = [
  { id: 1, name: 'John Doe', email: 'john@school.edu', course: 'React Fundamentals', attendance: 95, status: 'Present', avatar: '/avatars/01.png' },
  { id: 2, name: 'Jane Smith', email: 'jane@school.edu', course: 'Data Science', attendance: 88, status: 'Present', avatar: '/avatars/02.png' },
  { id: 3, name: 'Mike Johnson', email: 'mike@school.edu', course: 'UX Design', attendance: 78, status: 'Late', avatar: '/avatars/03.png' },
  { id: 4, name: 'Sarah Wilson', email: 'sarah@school.edu', course: 'React Fundamentals', attendance: 92, status: 'Present', avatar: '/avatars/04.png' },
  { id: 5, name: 'Tom Brown', email: 'tom@school.edu', course: 'Data Science', attendance: 65, status: 'Absent', avatar: '/avatars/05.png' },
  { id: 6, name: 'Emily Davis', email: 'emily@school.edu', course: 'Project Management', attendance: 100, status: 'Present', avatar: '/avatars/06.png' },
]

const classes = [
  { id: 1, name: 'React Fundamentals', time: '9:00 AM', students: 45, present: 42, absent: 2, late: 1 },
  { id: 2, name: 'Data Science 101', time: '10:30 AM', students: 38, present: 35, absent: 2, late: 1 },
  { id: 3, name: 'UX Design Principles', time: '1:00 PM', students: 32, present: 30, absent: 1, late: 1 },
  { id: 4, name: 'Project Management', time: '2:30 PM', students: 28, present: 26, absent: 1, late: 1 },
]

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'Present': 'default',
  'Absent': 'destructive',
  'Late': 'secondary',
}

export function Attendance() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>Attendance Tracking</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>Attendance Tracking</h1>
            <p className='text-muted-foreground'>
              Monitor and manage student attendance
            </p>
          </div>
          <div className='flex gap-2'>
            <Button variant='outline'>
              <Download className='mr-2 h-4 w-4' />
              Export Report
            </Button>
            <Button>
              <CheckCircle className='mr-2 h-4 w-4' />
              Take Attendance
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Today's Attendance</CardTitle>
              <CheckCircle className='h-4 w-4 text-green-500' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>92%</div>
              <p className='text-xs text-muted-foreground'>152 out of 165 students</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Absent Today</CardTitle>
              <XCircle className='h-4 w-4 text-red-500' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>8</div>
              <p className='text-xs text-muted-foreground'>5% of students</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Late Arrivals</CardTitle>
              <Clock className='h-4 w-4 text-yellow-500' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>5</div>
              <p className='text-xs text-muted-foreground'>3% of students</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Weekly Average</CardTitle>
              <TrendingUp className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>94%</div>
              <p className='text-xs text-muted-foreground'>+2% from last week</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue='today' className='space-y-4'>
          <TabsList>
            <TabsTrigger value='today'>Today's Classes</TabsTrigger>
            <TabsTrigger value='students'>By Student</TabsTrigger>
            <TabsTrigger value='trends'>Trends</TabsTrigger>
          </TabsList>

          <TabsContent value='today' className='space-y-4'>
            <div className='grid gap-4 md:grid-cols-2'>
              {classes.map((cls) => (
                <Card key={cls.id}>
                  <CardHeader>
                    <div className='flex items-center justify-between'>
                      <div>
                        <CardTitle className='text-lg'>{cls.name}</CardTitle>
                        <CardDescription>{cls.time}</CardDescription>
                      </div>
                      <Button variant='outline' size='sm'>
                        View Details
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-6'>
                        <div className='text-center'>
                          <div className='text-2xl font-bold text-green-500'>{cls.present}</div>
                          <div className='text-xs text-muted-foreground'>Present</div>
                        </div>
                        <div className='text-center'>
                          <div className='text-2xl font-bold text-red-500'>{cls.absent}</div>
                          <div className='text-xs text-muted-foreground'>Absent</div>
                        </div>
                        <div className='text-center'>
                          <div className='text-2xl font-bold text-yellow-500'>{cls.late}</div>
                          <div className='text-xs text-muted-foreground'>Late</div>
                        </div>
                      </div>
                      <div className='text-right'>
                        <div className='text-sm font-medium'>
                          {Math.round((cls.present / cls.students) * 100)}%
                        </div>
                        <div className='text-xs text-muted-foreground'>
                          Attendance Rate
                        </div>
                      </div>
                    </div>
                    <div className='mt-4 h-2 overflow-hidden rounded-full bg-muted'>
                      <div
                        className='h-full bg-green-500'
                        style={{ width: `${(cls.present / cls.students) * 100}%` }}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value='students' className='space-y-4'>
            <Card>
              <CardHeader>
                <div className='flex items-center justify-between'>
                  <div>
                    <CardTitle>Student Attendance</CardTitle>
                    <CardDescription>Individual attendance records</CardDescription>
                  </div>
                  <Select defaultValue='all'>
                    <SelectTrigger className='w-[180px]'>
                      <SelectValue placeholder='Filter by course' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='all'>All Courses</SelectItem>
                      <SelectItem value='react'>React Fundamentals</SelectItem>
                      <SelectItem value='data'>Data Science</SelectItem>
                      <SelectItem value='ux'>UX Design</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead>Attendance Rate</TableHead>
                      <TableHead>Today's Status</TableHead>
                      <TableHead className='text-right'>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell>
                          <div className='flex items-center gap-3'>
                            <Avatar className='h-8 w-8'>
                              <AvatarImage src={student.avatar} />
                              <AvatarFallback>
                                {student.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className='font-medium'>{student.name}</div>
                              <div className='text-sm text-muted-foreground'>{student.email}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{student.course}</TableCell>
                        <TableCell>
                          <div className='flex items-center gap-2'>
                            <div className='h-2 w-24 overflow-hidden rounded-full bg-muted'>
                              <div
                                className={`h-full ${
                                  student.attendance >= 90 ? 'bg-green-500' :
                                  student.attendance >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${student.attendance}%` }}
                              />
                            </div>
                            <span className='text-sm font-medium'>{student.attendance}%</span>
                            {student.attendance < 75 && (
                              <AlertTriangle className='h-4 w-4 text-red-500' />
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusColors[student.status]}>
                            {student.status}
                          </Badge>
                        </TableCell>
                        <TableCell className='text-right'>
                          <Button variant='ghost' size='sm'>
                            View History
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='trends' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Weekly Attendance Trends</CardTitle>
                <CardDescription>Attendance patterns over the week</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width='100%' height={350}>
                  <BarChart data={attendanceData}>
                    <XAxis dataKey='date' stroke='#888888' fontSize={12} />
                    <YAxis stroke='#888888' fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        background: 'hsl(var(--background))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '6px',
                      }}
                    />
                    <Bar dataKey='present' fill='hsl(142, 76%, 36%)' radius={[4, 4, 0, 0]} name='Present' />
                    <Bar dataKey='late' fill='hsl(45, 93%, 47%)' radius={[4, 4, 0, 0]} name='Late' />
                    <Bar dataKey='absent' fill='hsl(0, 84%, 60%)' radius={[4, 4, 0, 0]} name='Absent' />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </Main>
    </>
  )
}
