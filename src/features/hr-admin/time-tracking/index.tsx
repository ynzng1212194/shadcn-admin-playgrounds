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
import { Clock, Timer, Download, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'

const attendanceData = [
  { day: 'Mon', present: 145, absent: 5, late: 8 },
  { day: 'Tue', present: 148, absent: 3, late: 7 },
  { day: 'Wed', present: 142, absent: 8, late: 10 },
  { day: 'Thu', present: 150, absent: 2, late: 6 },
  { day: 'Fri', present: 140, absent: 10, late: 12 },
]

const employees = [
  {
    id: 1,
    name: 'John Smith',
    department: 'Engineering',
    clockIn: '09:02 AM',
    clockOut: '06:15 PM',
    hoursWorked: '9h 13m',
    status: 'Present',
    avatar: '/avatars/01.png',
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    department: 'Design',
    clockIn: '09:15 AM',
    clockOut: '-',
    hoursWorked: '7h 45m',
    status: 'Working',
    avatar: '/avatars/02.png',
  },
  {
    id: 3,
    name: 'Michael Chen',
    department: 'Product',
    clockIn: '08:45 AM',
    clockOut: '05:30 PM',
    hoursWorked: '8h 45m',
    status: 'Present',
    avatar: '/avatars/03.png',
  },
  {
    id: 4,
    name: 'Emily Davis',
    department: 'Marketing',
    clockIn: '09:35 AM',
    clockOut: '-',
    hoursWorked: '7h 25m',
    status: 'Late',
    avatar: '/avatars/04.png',
  },
  {
    id: 5,
    name: 'James Wilson',
    department: 'Sales',
    clockIn: '-',
    clockOut: '-',
    hoursWorked: '-',
    status: 'Absent',
    avatar: '/avatars/05.png',
  },
  {
    id: 6,
    name: 'Lisa Anderson',
    department: 'HR',
    clockIn: '08:55 AM',
    clockOut: '05:00 PM',
    hoursWorked: '8h 05m',
    status: 'Present',
    avatar: '/avatars/06.png',
  },
]

const leaveRequests = [
  { id: 1, employee: 'David Kim', type: 'Vacation', from: '2024-01-25', to: '2024-01-28', status: 'Pending', days: 4 },
  { id: 2, employee: 'Amanda Foster', type: 'Sick Leave', from: '2024-01-20', to: '2024-01-21', status: 'Approved', days: 2 },
  { id: 3, employee: 'Robert Martinez', type: 'Personal', from: '2024-01-22', to: '2024-01-22', status: 'Approved', days: 1 },
  { id: 4, employee: 'Jennifer White', type: 'Vacation', from: '2024-02-01', to: '2024-02-10', status: 'Pending', days: 10 },
]

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'Present': 'default',
  'Working': 'default',
  'Late': 'secondary',
  'Absent': 'destructive',
  'Pending': 'outline',
  'Approved': 'default',
  'Rejected': 'destructive',
}

export function TimeTracking() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>Time & Attendance</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>Time & Attendance</h1>
            <p className='text-muted-foreground'>
              Track employee work hours and attendance
            </p>
          </div>
          <div className='flex items-center gap-2'>
            <Button variant='outline'>
              <Download className='mr-2 h-4 w-4' />
              Export Report
            </Button>
            <Button>
              <Clock className='mr-2 h-4 w-4' />
              Clock In/Out
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Present Today</CardTitle>
              <CheckCircle className='h-4 w-4 text-green-500' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>145</div>
              <p className='text-xs text-muted-foreground'>Out of 158 employees</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Late Today</CardTitle>
              <AlertTriangle className='h-4 w-4 text-yellow-500' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>8</div>
              <p className='text-xs text-muted-foreground'>5.5% of workforce</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Absent Today</CardTitle>
              <XCircle className='h-4 w-4 text-red-500' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>5</div>
              <p className='text-xs text-muted-foreground'>3 on leave, 2 unexcused</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Avg. Hours/Day</CardTitle>
              <Timer className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>8h 24m</div>
              <p className='text-xs text-muted-foreground'>This week</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue='today' className='space-y-4'>
          <TabsList>
            <TabsTrigger value='today'>Today's Attendance</TabsTrigger>
            <TabsTrigger value='weekly'>Weekly Overview</TabsTrigger>
            <TabsTrigger value='leaves'>Leave Requests</TabsTrigger>
          </TabsList>

          <TabsContent value='today' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Today's Attendance</CardTitle>
                <CardDescription>Real-time employee attendance tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Clock In</TableHead>
                      <TableHead>Clock Out</TableHead>
                      <TableHead>Hours Worked</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {employees.map((employee) => (
                      <TableRow key={employee.id}>
                        <TableCell>
                          <div className='flex items-center gap-3'>
                            <Avatar className='h-8 w-8'>
                              <AvatarImage src={employee.avatar} />
                              <AvatarFallback>
                                {employee.name
                                  .split(' ')
                                  .map((n) => n[0])
                                  .join('')}
                              </AvatarFallback>
                            </Avatar>
                            <span className='font-medium'>{employee.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>{employee.department}</TableCell>
                        <TableCell>{employee.clockIn}</TableCell>
                        <TableCell>{employee.clockOut}</TableCell>
                        <TableCell>{employee.hoursWorked}</TableCell>
                        <TableCell>
                          <Badge variant={statusColors[employee.status]}>
                            {employee.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='weekly' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Weekly Attendance Overview</CardTitle>
                <CardDescription>Attendance trends for the current week</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width='100%' height={350}>
                  <BarChart data={attendanceData}>
                    <XAxis dataKey='day' stroke='#888888' fontSize={12} />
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

          <TabsContent value='leaves' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Leave Requests</CardTitle>
                <CardDescription>Pending and recent leave requests</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>From</TableHead>
                      <TableHead>To</TableHead>
                      <TableHead>Days</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className='text-right'>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leaveRequests.map((request) => (
                      <TableRow key={request.id}>
                        <TableCell className='font-medium'>{request.employee}</TableCell>
                        <TableCell>{request.type}</TableCell>
                        <TableCell>{request.from}</TableCell>
                        <TableCell>{request.to}</TableCell>
                        <TableCell>{request.days}</TableCell>
                        <TableCell>
                          <Badge variant={statusColors[request.status]}>
                            {request.status}
                          </Badge>
                        </TableCell>
                        <TableCell className='text-right'>
                          {request.status === 'Pending' && (
                            <div className='flex justify-end gap-2'>
                              <Button size='sm' variant='outline'>
                                Approve
                              </Button>
                              <Button size='sm' variant='destructive'>
                                Reject
                              </Button>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </Main>
    </>
  )
}
