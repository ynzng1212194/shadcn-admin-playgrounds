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
import { Label } from '@/components/ui/label'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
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
import {
  FileText,
  Plus,
  Download,
  Mail,
  MoreHorizontal,
  Play,
  Pause,
  Eye,
  Trash2,
  Settings,
  FileSpreadsheet,
  FileImage
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const reports = [
  { id: 1, name: 'Monthly Sales Report', type: 'Scheduled', frequency: 'Monthly', lastRun: '2024-01-01', nextRun: '2024-02-01', status: 'Active', recipients: 5 },
  { id: 2, name: 'Weekly Performance Summary', type: 'Scheduled', frequency: 'Weekly', lastRun: '2024-01-15', nextRun: '2024-01-22', status: 'Active', recipients: 12 },
  { id: 3, name: 'Q4 Analytics Review', type: 'One-time', frequency: '-', lastRun: '2024-01-10', nextRun: '-', status: 'Completed', recipients: 8 },
  { id: 4, name: 'User Growth Analysis', type: 'Scheduled', frequency: 'Daily', lastRun: '2024-01-18', nextRun: '2024-01-19', status: 'Active', recipients: 3 },
  { id: 5, name: 'Revenue Forecast', type: 'Scheduled', frequency: 'Weekly', lastRun: '2024-01-14', nextRun: '2024-01-21', status: 'Paused', recipients: 6 },
]

const recentExports = [
  { id: 1, name: 'Sales_Report_Jan_2024.pdf', format: 'PDF', size: '2.4 MB', date: '2024-01-18', icon: FileText },
  { id: 2, name: 'Analytics_Export.xlsx', format: 'Excel', size: '1.8 MB', date: '2024-01-17', icon: FileSpreadsheet },
  { id: 3, name: 'Dashboard_Screenshot.png', format: 'Image', size: '856 KB', date: '2024-01-16', icon: FileImage },
  { id: 4, name: 'Weekly_Summary_Jan_W2.pdf', format: 'PDF', size: '1.2 MB', date: '2024-01-15', icon: FileText },
]

const reportTemplates = [
  { id: 1, name: 'Executive Summary', description: 'High-level overview with key metrics', charts: 4, tables: 2 },
  { id: 2, name: 'Detailed Analytics', description: 'In-depth analysis with breakdowns', charts: 8, tables: 5 },
  { id: 3, name: 'Performance Dashboard', description: 'Visual performance metrics', charts: 6, tables: 1 },
  { id: 4, name: 'Financial Report', description: 'Revenue and cost analysis', charts: 5, tables: 4 },
]

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'Active': 'default',
  'Paused': 'secondary',
  'Completed': 'outline',
}

export function ReportGenerator() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>Report Generator</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>Automated Report Generator</h1>
            <p className='text-muted-foreground'>
              Create and schedule automated data reports
            </p>
          </div>
          <Button>
            <Plus className='mr-2 h-4 w-4' />
            Create Report
          </Button>
        </div>

        {/* Stats Cards */}
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>Active Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>12</div>
              <p className='text-xs text-muted-foreground'>Scheduled to run</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>Reports Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>156</div>
              <p className='text-xs text-muted-foreground'>This month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>Total Recipients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>48</div>
              <p className='text-xs text-muted-foreground'>Unique emails</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>Storage Used</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>2.4 GB</div>
              <p className='text-xs text-muted-foreground'>Of 10 GB limit</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue='scheduled' className='space-y-4'>
          <TabsList>
            <TabsTrigger value='scheduled'>Scheduled Reports</TabsTrigger>
            <TabsTrigger value='templates'>Templates</TabsTrigger>
            <TabsTrigger value='exports'>Recent Exports</TabsTrigger>
            <TabsTrigger value='create'>Create New</TabsTrigger>
          </TabsList>

          <TabsContent value='scheduled' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Scheduled Reports</CardTitle>
                <CardDescription>Manage your automated reports</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Frequency</TableHead>
                      <TableHead>Last Run</TableHead>
                      <TableHead>Next Run</TableHead>
                      <TableHead>Recipients</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className='text-right'>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reports.map((report) => (
                      <TableRow key={report.id}>
                        <TableCell className='font-medium'>{report.name}</TableCell>
                        <TableCell>
                          <Badge variant='outline'>{report.type}</Badge>
                        </TableCell>
                        <TableCell>{report.frequency}</TableCell>
                        <TableCell>{report.lastRun}</TableCell>
                        <TableCell>{report.nextRun}</TableCell>
                        <TableCell>
                          <div className='flex items-center gap-1'>
                            <Mail className='h-4 w-4 text-muted-foreground' />
                            {report.recipients}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusColors[report.status]}>
                            {report.status}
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
                                <Eye className='mr-2 h-4 w-4' /> Preview
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Play className='mr-2 h-4 w-4' /> Run Now
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Settings className='mr-2 h-4 w-4' /> Edit
                              </DropdownMenuItem>
                              {report.status === 'Active' && (
                                <DropdownMenuItem>
                                  <Pause className='mr-2 h-4 w-4' /> Pause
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

          <TabsContent value='templates' className='space-y-4'>
            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
              {reportTemplates.map((template) => (
                <Card key={template.id} className='cursor-pointer transition-shadow hover:shadow-md'>
                  <CardHeader>
                    <div className='flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10'>
                      <FileText className='h-6 w-6 text-primary' />
                    </div>
                    <CardTitle className='text-base'>{template.name}</CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className='flex gap-4 text-sm text-muted-foreground'>
                      <span>{template.charts} charts</span>
                      <span>{template.tables} tables</span>
                    </div>
                    <Button variant='outline' className='mt-4 w-full'>
                      Use Template
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value='exports' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Recent Exports</CardTitle>
                <CardDescription>Download your generated reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className='space-y-4'>
                  {recentExports.map((file) => (
                    <div key={file.id} className='flex items-center justify-between rounded-lg border p-4'>
                      <div className='flex items-center gap-4'>
                        <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-muted'>
                          <file.icon className='h-5 w-5 text-muted-foreground' />
                        </div>
                        <div>
                          <div className='font-medium'>{file.name}</div>
                          <div className='text-sm text-muted-foreground'>
                            {file.format} • {file.size} • {file.date}
                          </div>
                        </div>
                      </div>
                      <Button variant='outline' size='sm'>
                        <Download className='mr-2 h-4 w-4' />
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='create' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Create New Report</CardTitle>
                <CardDescription>Configure your automated report</CardDescription>
              </CardHeader>
              <CardContent className='space-y-6'>
                <div className='grid gap-4 sm:grid-cols-2'>
                  <div className='space-y-2'>
                    <Label>Report Name</Label>
                    <Input placeholder='Enter report name' />
                  </div>
                  <div className='space-y-2'>
                    <Label>Template</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder='Select template' />
                      </SelectTrigger>
                      <SelectContent>
                        {reportTemplates.map((t) => (
                          <SelectItem key={t.id} value={t.id.toString()}>
                            {t.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className='space-y-2'>
                    <Label>Frequency</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder='Select frequency' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='daily'>Daily</SelectItem>
                        <SelectItem value='weekly'>Weekly</SelectItem>
                        <SelectItem value='monthly'>Monthly</SelectItem>
                        <SelectItem value='once'>One-time</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className='space-y-2'>
                    <Label>Format</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder='Select format' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='pdf'>PDF</SelectItem>
                        <SelectItem value='excel'>Excel</SelectItem>
                        <SelectItem value='csv'>CSV</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className='space-y-2'>
                  <Label>Email Recipients</Label>
                  <Input placeholder='Enter email addresses, separated by commas' />
                </div>
                <div className='flex justify-end gap-2'>
                  <Button variant='outline'>Preview</Button>
                  <Button>Create Report</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </Main>
    </>
  )
}
