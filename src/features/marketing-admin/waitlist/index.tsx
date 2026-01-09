import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { 
  Users, 
  TrendingUp, 
  Mail, 
  Clock,
  Download,
  Filter,
  Search as SearchIcon,
  Star,
  Send,
  MoreHorizontal,
  ExternalLink,
  Copy
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'

const waitlistEntries = [
  { id: 1, email: 'john@example.com', name: 'John Doe', referrals: 5, position: 1, joinedAt: '2024-01-01', status: 'Priority' },
  { id: 2, email: 'jane@example.com', name: 'Jane Smith', referrals: 3, position: 2, joinedAt: '2024-01-02', status: 'Verified' },
  { id: 3, email: 'mike@example.com', name: 'Mike Johnson', referrals: 2, position: 3, joinedAt: '2024-01-03', status: 'Verified' },
  { id: 4, email: 'sarah@example.com', name: 'Sarah Wilson', referrals: 1, position: 4, joinedAt: '2024-01-05', status: 'Pending' },
  { id: 5, email: 'david@example.com', name: 'David Chen', referrals: 0, position: 5, joinedAt: '2024-01-06', status: 'Pending' },
  { id: 6, email: 'emily@example.com', name: 'Emily Davis', referrals: 4, position: 6, joinedAt: '2024-01-07', status: 'Verified' },
  { id: 7, email: 'chris@example.com', name: 'Chris Lee', referrals: 0, position: 7, joinedAt: '2024-01-08', status: 'Pending' },
  { id: 8, email: 'amanda@example.com', name: 'Amanda Foster', referrals: 2, position: 8, joinedAt: '2024-01-10', status: 'Verified' },
]

const growthData = [
  { date: 'Jan 1', signups: 45 },
  { date: 'Jan 3', signups: 78 },
  { date: 'Jan 5', signups: 120 },
  { date: 'Jan 7', signups: 156 },
  { date: 'Jan 9', signups: 198 },
  { date: 'Jan 11', signups: 234 },
  { date: 'Jan 13', signups: 289 },
  { date: 'Jan 15', signups: 345 },
]

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'Priority': 'default',
  'Verified': 'outline',
  'Pending': 'secondary',
  'Invited': 'default',
}

export function WaitlistManagement() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>Waitlist Management</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>Waitlist Management</h1>
            <p className='text-muted-foreground'>
              Manage signups, referrals, and invite users
            </p>
          </div>
          <div className='flex gap-2'>
            <Button variant='outline'>
              <Download className='mr-2 h-4 w-4' />
              Export CSV
            </Button>
            <Button>
              <Send className='mr-2 h-4 w-4' />
              Send Invites
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Total Signups</CardTitle>
              <Users className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>2,456</div>
              <p className='text-xs text-muted-foreground'>+124 this week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Verified Emails</CardTitle>
              <Mail className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>1,890</div>
              <p className='text-xs text-muted-foreground'>77% verification rate</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Total Referrals</CardTitle>
              <TrendingUp className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>567</div>
              <p className='text-xs text-muted-foreground'>23% viral coefficient</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Avg. Wait Time</CardTitle>
              <Clock className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>12 days</div>
              <p className='text-xs text-muted-foreground'>Until invite</p>
            </CardContent>
          </Card>
        </div>

        <div className='grid gap-6 lg:grid-cols-3'>
          {/* Growth Chart */}
          <Card className='lg:col-span-2'>
            <CardHeader>
              <CardTitle>Waitlist Growth</CardTitle>
              <CardDescription>Daily signup trends</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width='100%' height={300}>
                <AreaChart data={growthData}>
                  <XAxis dataKey='date' stroke='#888888' fontSize={12} />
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
                    dataKey='signups'
                    stroke='hsl(var(--primary))'
                    fill='hsl(var(--primary) / 0.2)'
                    name='Total Signups'
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Referral Widget */}
          <Card>
            <CardHeader>
              <CardTitle>Referral Widget</CardTitle>
              <CardDescription>Share your unique link</CardDescription>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div className='rounded-lg bg-muted p-4'>
                <div className='text-sm font-medium'>Your Referral Link</div>
                <div className='mt-2 flex items-center gap-2'>
                  <Input
                    value='https://app.example.com/ref/ABC123'
                    readOnly
                    className='text-xs'
                  />
                  <Button size='icon' variant='outline'>
                    <Copy className='h-4 w-4' />
                  </Button>
                </div>
              </div>
              <div className='space-y-2'>
                <div className='flex items-center justify-between text-sm'>
                  <span>Referrals</span>
                  <span className='font-medium'>5</span>
                </div>
                <div className='flex items-center justify-between text-sm'>
                  <span>Position Boost</span>
                  <span className='font-medium text-green-500'>+15 spots</span>
                </div>
              </div>
              <Button className='w-full'>
                <ExternalLink className='mr-2 h-4 w-4' />
                Share Link
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Waitlist Table */}
        <Card className='mt-6'>
          <CardHeader>
            <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
              <div>
                <CardTitle>Waitlist Entries</CardTitle>
                <CardDescription>Manage all signups</CardDescription>
              </div>
              <div className='flex items-center gap-2'>
                <div className='relative'>
                  <SearchIcon className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                  <Input placeholder='Search...' className='pl-9 w-[200px]' />
                </div>
                <Button variant='outline' size='icon'>
                  <Filter className='h-4 w-4' />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Position</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Referrals</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className='text-right'>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {waitlistEntries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell>
                      <div className='flex items-center gap-2'>
                        #{entry.position}
                        {entry.position <= 3 && (
                          <Star className='h-4 w-4 fill-yellow-400 text-yellow-400' />
                        )}
                      </div>
                    </TableCell>
                    <TableCell className='font-medium'>{entry.name}</TableCell>
                    <TableCell>{entry.email}</TableCell>
                    <TableCell>
                      {entry.referrals > 0 && (
                        <Badge variant='outline'>{entry.referrals} referrals</Badge>
                      )}
                    </TableCell>
                    <TableCell>{entry.joinedAt}</TableCell>
                    <TableCell>
                      <Badge variant={statusColors[entry.status]}>
                        {entry.status}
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
                            <Send className='mr-2 h-4 w-4' />
                            Send Invite
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Mail className='mr-2 h-4 w-4' />
                            Send Email
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Star className='mr-2 h-4 w-4' />
                            Mark Priority
                          </DropdownMenuItem>
                          <DropdownMenuItem className='text-destructive'>
                            Remove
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
      </Main>
    </>
  )
}
