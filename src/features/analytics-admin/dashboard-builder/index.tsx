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
  Plus,
  LayoutDashboard,
  BarChart3,
  LineChart,
  PieChart,
  Table,
  Type,
  Image,
  GripVertical,
  Settings,
  Eye,
  Copy,
  Trash2,
  Share2,
  MoreHorizontal,
  Save
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const widgets = [
  { id: 'bar', name: 'Bar Chart', icon: BarChart3 },
  { id: 'line', name: 'Line Chart', icon: LineChart },
  { id: 'pie', name: 'Pie Chart', icon: PieChart },
  { id: 'table', name: 'Data Table', icon: Table },
  { id: 'text', name: 'Text Block', icon: Type },
  { id: 'image', name: 'Image', icon: Image },
]

const savedDashboards = [
  { id: 1, name: 'Sales Overview', widgets: 8, lastModified: '2024-01-18', status: 'Published' },
  { id: 2, name: 'Marketing Performance', widgets: 6, lastModified: '2024-01-17', status: 'Draft' },
  { id: 3, name: 'Product Analytics', widgets: 10, lastModified: '2024-01-15', status: 'Published' },
  { id: 4, name: 'Customer Insights', widgets: 5, lastModified: '2024-01-12', status: 'Draft' },
]

const canvasWidgets = [
  { id: 1, type: 'bar', title: 'Revenue by Month', x: 0, y: 0, w: 2, h: 1 },
  { id: 2, type: 'line', title: 'User Growth', x: 2, y: 0, w: 2, h: 1 },
  { id: 3, type: 'pie', title: 'Traffic Sources', x: 0, y: 1, w: 1, h: 1 },
  { id: 4, type: 'table', title: 'Top Pages', x: 1, y: 1, w: 2, h: 1 },
  { id: 5, type: 'text', title: 'Key Metrics', x: 3, y: 1, w: 1, h: 1 },
]

const widgetIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  bar: BarChart3,
  line: LineChart,
  pie: PieChart,
  table: Table,
  text: Type,
  image: Image,
}

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'Published': 'default',
  'Draft': 'secondary',
}

export function DashboardBuilder() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>Dashboard Builder</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>Visual Dashboard Builder</h1>
            <p className='text-muted-foreground'>
              Create custom dashboards with drag-and-drop widgets
            </p>
          </div>
          <Button>
            <Plus className='mr-2 h-4 w-4' />
            New Dashboard
          </Button>
        </div>

        <div className='grid gap-6 lg:grid-cols-4'>
          {/* Widget Library Sidebar */}
          <Card>
            <CardHeader>
              <CardTitle className='text-base'>Widget Library</CardTitle>
              <CardDescription>Drag widgets to canvas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className='space-y-2'>
                {widgets.map((widget) => (
                  <div
                    key={widget.id}
                    className='flex cursor-grab items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted active:cursor-grabbing'
                  >
                    <GripVertical className='h-4 w-4 text-muted-foreground' />
                    <widget.icon className='h-5 w-5 text-primary' />
                    <span className='text-sm font-medium'>{widget.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Dashboard Canvas */}
          <Card className='lg:col-span-3'>
            <CardHeader>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4'>
                  <Input
                    placeholder='Dashboard Title'
                    defaultValue='Sales Overview'
                    className='w-[200px] font-semibold'
                  />
                  <Badge variant='secondary'>Draft</Badge>
                </div>
                <div className='flex items-center gap-2'>
                  <Button variant='outline' size='sm'>
                    <Eye className='mr-2 h-4 w-4' />
                    Preview
                  </Button>
                  <Button variant='outline' size='sm'>
                    <Settings className='mr-2 h-4 w-4' />
                    Settings
                  </Button>
                  <Button size='sm'>
                    <Save className='mr-2 h-4 w-4' />
                    Save
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className='grid min-h-[500px] grid-cols-4 gap-4 rounded-lg border-2 border-dashed p-4'>
                {canvasWidgets.map((widget) => {
                  const Icon = widgetIcons[widget.type]
                  return (
                    <div
                      key={widget.id}
                      className={`group relative rounded-lg border bg-card p-4 shadow-sm transition-shadow hover:shadow-md col-span-${widget.w}`}
                    >
                      <div className='absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100'>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant='ghost' size='icon' className='h-6 w-6'>
                              <MoreHorizontal className='h-4 w-4' />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align='end'>
                            <DropdownMenuItem>
                              <Settings className='mr-2 h-4 w-4' /> Configure
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Copy className='mr-2 h-4 w-4' /> Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem className='text-destructive'>
                              <Trash2 className='mr-2 h-4 w-4' /> Remove
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <div className='flex items-center gap-2 text-sm font-medium'>
                        <GripVertical className='h-4 w-4 cursor-grab text-muted-foreground' />
                        {Icon && <Icon className='h-4 w-4 text-primary' />}
                        <span>{widget.title}</span>
                      </div>
                      <div className='mt-4 flex h-24 items-center justify-center rounded-md bg-muted'>
                        <span className='text-xs text-muted-foreground'>
                          {widget.type.charAt(0).toUpperCase() + widget.type.slice(1)} Widget
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Saved Dashboards */}
        <Card className='mt-6'>
          <CardHeader>
            <CardTitle>Saved Dashboards</CardTitle>
            <CardDescription>Your custom dashboards</CardDescription>
          </CardHeader>
          <CardContent>
            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
              {savedDashboards.map((dashboard) => (
                <Card key={dashboard.id} className='cursor-pointer transition-shadow hover:shadow-md'>
                  <CardHeader className='pb-2'>
                    <div className='flex items-center justify-between'>
                      <LayoutDashboard className='h-8 w-8 text-primary' />
                      <Badge variant={statusColors[dashboard.status]}>
                        {dashboard.status}
                      </Badge>
                    </div>
                    <CardTitle className='text-base'>{dashboard.name}</CardTitle>
                    <CardDescription>
                      {dashboard.widgets} widgets • Modified {dashboard.lastModified}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className='flex gap-2'>
                      <Button variant='outline' size='sm' className='flex-1'>
                        <Eye className='mr-1 h-3 w-3' /> View
                      </Button>
                      <Button variant='outline' size='sm'>
                        <Share2 className='h-3 w-3' />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </Main>
    </>
  )
}
