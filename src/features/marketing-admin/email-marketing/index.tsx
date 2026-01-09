import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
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
  Mail, 
  Plus, 
  Send, 
  Users, 
  MousePointer,
  Clock,
  MoreHorizontal,
  Play,
  Pause,
  FileEdit,
  Trash2,
  Eye
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'

const campaigns = [
  {
    id: 1,
    name: 'Welcome Series',
    type: 'Automation',
    status: 'Active',
    sent: 2450,
    openRate: 45.2,
    clickRate: 12.5,
    lastSent: '2024-01-18',
  },
  {
    id: 2,
    name: 'Weekly Newsletter',
    type: 'Campaign',
    status: 'Sent',
    sent: 8500,
    openRate: 28.4,
    clickRate: 4.2,
    lastSent: '2024-01-17',
  },
  {
    id: 3,
    name: 'Product Launch',
    type: 'Campaign',
    status: 'Draft',
    sent: 0,
    openRate: 0,
    clickRate: 0,
    lastSent: '-',
  },
  {
    id: 4,
    name: 'Abandoned Cart',
    type: 'Automation',
    status: 'Active',
    sent: 1230,
    openRate: 52.8,
    clickRate: 18.3,
    lastSent: '2024-01-18',
  },
  {
    id: 5,
    name: 'Re-engagement',
    type: 'Automation',
    status: 'Paused',
    sent: 890,
    openRate: 15.2,
    clickRate: 2.1,
    lastSent: '2024-01-10',
  },
]

const dripFlowSteps = [
  { id: 1, name: 'Welcome Email', delay: '0 days', sent: 2450, opened: 1107, clicked: 306 },
  { id: 2, name: 'Getting Started', delay: '2 days', sent: 2380, opened: 1023, clicked: 285 },
  { id: 3, name: 'Feature Highlight', delay: '5 days', sent: 2210, opened: 884, clicked: 221 },
  { id: 4, name: 'Case Study', delay: '7 days', sent: 2050, opened: 738, clicked: 164 },
  { id: 5, name: 'Special Offer', delay: '10 days', sent: 1890, opened: 642, clicked: 189 },
]

const performanceData = [
  { date: 'Jan 1', sent: 1200, opened: 480, clicked: 72 },
  { date: 'Jan 5', sent: 1500, opened: 600, clicked: 90 },
  { date: 'Jan 10', sent: 2000, opened: 840, clicked: 140 },
  { date: 'Jan 15', sent: 1800, opened: 720, clicked: 108 },
  { date: 'Jan 18', sent: 2200, opened: 924, clicked: 154 },
]

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'Active': 'default',
  'Sent': 'outline',
  'Draft': 'secondary',
  'Paused': 'destructive',
  'Scheduled': 'secondary',
}

export function EmailMarketing() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>Email Marketing</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>Email Marketing</h1>
            <p className='text-muted-foreground'>
              Create campaigns, automations, and drip sequences
            </p>
          </div>
          <div className='flex gap-2'>
            <Button variant='outline'>
              <Users className='mr-2 h-4 w-4' />
              Manage Lists
            </Button>
            <Button>
              <Plus className='mr-2 h-4 w-4' />
              Create Campaign
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Total Subscribers</CardTitle>
              <Users className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>24,580</div>
              <p className='text-xs text-muted-foreground'>+420 this month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Emails Sent</CardTitle>
              <Send className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>45,230</div>
              <p className='text-xs text-muted-foreground'>This month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Avg. Open Rate</CardTitle>
              <Mail className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>28.5%</div>
              <p className='text-xs text-muted-foreground'>+2.3% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Avg. Click Rate</CardTitle>
              <MousePointer className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>4.8%</div>
              <p className='text-xs text-muted-foreground'>+0.5% from last month</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue='campaigns' className='space-y-4'>
          <TabsList>
            <TabsTrigger value='campaigns'>Campaigns</TabsTrigger>
            <TabsTrigger value='automations'>Automations</TabsTrigger>
            <TabsTrigger value='drip'>Drip Sequences</TabsTrigger>
            <TabsTrigger value='analytics'>Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value='campaigns' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Email Campaigns</CardTitle>
                <CardDescription>Manage all your email campaigns</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Campaign Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Sent</TableHead>
                      <TableHead>Open Rate</TableHead>
                      <TableHead>Click Rate</TableHead>
                      <TableHead>Last Sent</TableHead>
                      <TableHead className='text-right'>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {campaigns.map((campaign) => (
                      <TableRow key={campaign.id}>
                        <TableCell className='font-medium'>{campaign.name}</TableCell>
                        <TableCell>
                          <Badge variant='outline'>{campaign.type}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusColors[campaign.status]}>
                            {campaign.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{campaign.sent.toLocaleString()}</TableCell>
                        <TableCell>{campaign.openRate > 0 ? `${campaign.openRate}%` : '-'}</TableCell>
                        <TableCell>{campaign.clickRate > 0 ? `${campaign.clickRate}%` : '-'}</TableCell>
                        <TableCell>{campaign.lastSent}</TableCell>
                        <TableCell className='text-right'>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant='ghost' size='icon'>
                                <MoreHorizontal className='h-4 w-4' />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align='end'>
                              <DropdownMenuItem>
                                <Eye className='mr-2 h-4 w-4' /> View
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <FileEdit className='mr-2 h-4 w-4' /> Edit
                              </DropdownMenuItem>
                              {campaign.status === 'Active' && (
                                <DropdownMenuItem>
                                  <Pause className='mr-2 h-4 w-4' /> Pause
                                </DropdownMenuItem>
                              )}
                              {campaign.status === 'Paused' && (
                                <DropdownMenuItem>
                                  <Play className='mr-2 h-4 w-4' /> Resume
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem className='text-destructive'>
                                <Trash2 className='mr-2 h-4 w-4' /> Delete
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

          <TabsContent value='automations' className='space-y-4'>
            <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
              {campaigns.filter(c => c.type === 'Automation').map((automation) => (
                <Card key={automation.id}>
                  <CardHeader>
                    <div className='flex items-center justify-between'>
                      <CardTitle className='text-lg'>{automation.name}</CardTitle>
                      <Badge variant={statusColors[automation.status]}>
                        {automation.status}
                      </Badge>
                    </div>
                    <CardDescription>Triggered automation sequence</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className='space-y-2 text-sm'>
                      <div className='flex justify-between'>
                        <span className='text-muted-foreground'>Emails Sent</span>
                        <span className='font-medium'>{automation.sent.toLocaleString()}</span>
                      </div>
                      <div className='flex justify-between'>
                        <span className='text-muted-foreground'>Open Rate</span>
                        <span className='font-medium'>{automation.openRate}%</span>
                      </div>
                      <div className='flex justify-between'>
                        <span className='text-muted-foreground'>Click Rate</span>
                        <span className='font-medium'>{automation.clickRate}%</span>
                      </div>
                    </div>
                    <Button variant='outline' className='mt-4 w-full'>
                      Edit Automation
                    </Button>
                  </CardContent>
                </Card>
              ))}
              <Card className='flex items-center justify-center border-dashed'>
                <CardContent className='pt-6'>
                  <div className='text-center'>
                    <Plus className='mx-auto h-8 w-8 text-muted-foreground' />
                    <p className='mt-2 text-sm text-muted-foreground'>Create New Automation</p>
                    <Button className='mt-4' variant='outline'>
                      Get Started
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value='drip' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Welcome Series Flow</CardTitle>
                <CardDescription>5-step onboarding drip campaign</CardDescription>
              </CardHeader>
              <CardContent>
                <div className='relative'>
                  {dripFlowSteps.map((step, index) => (
                    <div key={step.id} className='flex items-start gap-4 pb-8'>
                      <div className='flex flex-col items-center'>
                        <div className='flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground'>
                          {index + 1}
                        </div>
                        {index < dripFlowSteps.length - 1 && (
                          <div className='h-full w-0.5 bg-border' />
                        )}
                      </div>
                      <div className='flex-1 rounded-lg border p-4'>
                        <div className='flex items-center justify-between'>
                          <h4 className='font-medium'>{step.name}</h4>
                          <div className='flex items-center gap-2 text-sm text-muted-foreground'>
                            <Clock className='h-4 w-4' />
                            {step.delay}
                          </div>
                        </div>
                        <div className='mt-4 grid grid-cols-3 gap-4 text-sm'>
                          <div>
                            <div className='text-muted-foreground'>Sent</div>
                            <div className='font-medium'>{step.sent.toLocaleString()}</div>
                          </div>
                          <div>
                            <div className='text-muted-foreground'>Opened</div>
                            <div className='font-medium'>{step.opened.toLocaleString()} ({((step.opened / step.sent) * 100).toFixed(1)}%)</div>
                          </div>
                          <div>
                            <div className='text-muted-foreground'>Clicked</div>
                            <div className='font-medium'>{step.clicked.toLocaleString()} ({((step.clicked / step.sent) * 100).toFixed(1)}%)</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button className='w-full'>
                  <Plus className='mr-2 h-4 w-4' />
                  Add Step
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='analytics' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Email Performance</CardTitle>
                <CardDescription>Sent, opened, and clicked trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width='100%' height={350}>
                  <AreaChart data={performanceData}>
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
                      dataKey='sent'
                      stackId='1'
                      stroke='hsl(var(--primary))'
                      fill='hsl(var(--primary) / 0.2)'
                      name='Sent'
                    />
                    <Area
                      type='monotone'
                      dataKey='opened'
                      stackId='2'
                      stroke='hsl(var(--primary) / 0.7)'
                      fill='hsl(var(--primary) / 0.4)'
                      name='Opened'
                    />
                    <Area
                      type='monotone'
                      dataKey='clicked'
                      stackId='3'
                      stroke='hsl(var(--primary) / 0.5)'
                      fill='hsl(var(--primary) / 0.6)'
                      name='Clicked'
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </Main>
    </>
  )
}
