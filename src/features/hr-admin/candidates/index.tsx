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
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Filter, Download, UserPlus, Mail, Phone, Star, MoreHorizontal } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const candidates = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 234 567 890',
    position: 'Senior Frontend Developer',
    status: 'Interview',
    rating: 4.5,
    appliedDate: '2024-01-15',
    source: 'LinkedIn',
    avatar: '/avatars/01.png',
  },
  {
    id: 2,
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    phone: '+1 234 567 891',
    position: 'Product Manager',
    status: 'Screening',
    rating: 4.0,
    appliedDate: '2024-01-14',
    source: 'Referral',
    avatar: '/avatars/02.png',
  },
  {
    id: 3,
    name: 'Emily Davis',
    email: 'emily.davis@email.com',
    phone: '+1 234 567 892',
    position: 'UX Designer',
    status: 'Offer Sent',
    rating: 5.0,
    appliedDate: '2024-01-12',
    source: 'Job Board',
    avatar: '/avatars/03.png',
  },
  {
    id: 4,
    name: 'James Wilson',
    email: 'james.wilson@email.com',
    phone: '+1 234 567 893',
    position: 'DevOps Engineer',
    status: 'New',
    rating: 0,
    appliedDate: '2024-01-16',
    source: 'Career Site',
    avatar: '/avatars/04.png',
  },
  {
    id: 5,
    name: 'Lisa Anderson',
    email: 'lisa.anderson@email.com',
    phone: '+1 234 567 894',
    position: 'Marketing Lead',
    status: 'Technical Round',
    rating: 4.2,
    appliedDate: '2024-01-10',
    source: 'LinkedIn',
    avatar: '/avatars/05.png',
  },
  {
    id: 6,
    name: 'Robert Martinez',
    email: 'robert.martinez@email.com',
    phone: '+1 234 567 895',
    position: 'Backend Developer',
    status: 'HR Round',
    rating: 3.8,
    appliedDate: '2024-01-08',
    source: 'Referral',
    avatar: '/avatars/06.png',
  },
]

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'New': 'secondary',
  'Screening': 'outline',
  'Interview': 'default',
  'Technical Round': 'default',
  'HR Round': 'default',
  'Offer Sent': 'default',
  'Rejected': 'destructive',
}

export function CandidateScreening() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>Candidate Screening</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>Candidate Screening</h1>
            <p className='text-muted-foreground'>
              Review and screen candidates for open positions
            </p>
          </div>
          <div className='flex items-center gap-2'>
            <Button variant='outline'>
              <Download className='mr-2 h-4 w-4' />
              Export
            </Button>
            <Button>
              <UserPlus className='mr-2 h-4 w-4' />
              Add Candidate
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>Total Candidates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>156</div>
              <p className='text-xs text-muted-foreground'>+23 this week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>To Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>34</div>
              <p className='text-xs text-muted-foreground'>Awaiting screening</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>In Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>89</div>
              <p className='text-xs text-muted-foreground'>Active interviews</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>Offers Extended</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>12</div>
              <p className='text-xs text-muted-foreground'>This month</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className='mb-6'>
          <CardContent className='pt-6'>
            <div className='flex flex-col gap-4 sm:flex-row'>
              <div className='flex-1'>
                <Input placeholder='Search candidates...' />
              </div>
              <Select defaultValue='all'>
                <SelectTrigger className='w-full sm:w-[180px]'>
                  <SelectValue placeholder='Status' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='all'>All Status</SelectItem>
                  <SelectItem value='new'>New</SelectItem>
                  <SelectItem value='screening'>Screening</SelectItem>
                  <SelectItem value='interview'>Interview</SelectItem>
                  <SelectItem value='offer'>Offer Sent</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue='all'>
                <SelectTrigger className='w-full sm:w-[180px]'>
                  <SelectValue placeholder='Position' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='all'>All Positions</SelectItem>
                  <SelectItem value='dev'>Developer</SelectItem>
                  <SelectItem value='design'>Designer</SelectItem>
                  <SelectItem value='pm'>Product Manager</SelectItem>
                </SelectContent>
              </Select>
              <Button variant='outline'>
                <Filter className='mr-2 h-4 w-4' />
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Candidates Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Candidates</CardTitle>
            <CardDescription>
              Manage and screen applicants for open positions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Candidate</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Applied</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead className='text-right'>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {candidates.map((candidate) => (
                  <TableRow key={candidate.id}>
                    <TableCell>
                      <div className='flex items-center gap-3'>
                        <Avatar className='h-8 w-8'>
                          <AvatarImage src={candidate.avatar} />
                          <AvatarFallback>
                            {candidate.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className='font-medium'>{candidate.name}</div>
                          <div className='text-sm text-muted-foreground'>
                            {candidate.email}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{candidate.position}</TableCell>
                    <TableCell>
                      <Badge variant={statusColors[candidate.status]}>
                        {candidate.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {candidate.rating > 0 ? (
                        <div className='flex items-center gap-1'>
                          <Star className='h-4 w-4 fill-yellow-400 text-yellow-400' />
                          <span>{candidate.rating}</span>
                        </div>
                      ) : (
                        <span className='text-muted-foreground'>-</span>
                      )}
                    </TableCell>
                    <TableCell>{candidate.appliedDate}</TableCell>
                    <TableCell>{candidate.source}</TableCell>
                    <TableCell className='text-right'>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant='ghost' className='h-8 w-8 p-0'>
                            <MoreHorizontal className='h-4 w-4' />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align='end'>
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuItem>Schedule Interview</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Mail className='mr-2 h-4 w-4' />
                            Send Email
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Phone className='mr-2 h-4 w-4' />
                            Call
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className='text-destructive'>
                            Reject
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
