import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { TopNav } from '@/components/layout/top-nav'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { 
  Bot, 
  Zap, 
  Code2, 
  Shield,
  Brain,
  Activity,
  TrendingUp,
  MessageSquare,
  Settings
} from 'lucide-react'
import { AIOverview } from './components/ai-overview'
import { UsageMetrics } from './components/usage-metrics'
import { AIAnalytics } from './components/ai-analytics'

export function AIDashboard() {
  return (
    <>
      {/* ===== Top Heading ===== */}
      <Header>
        <TopNav links={topNav} />
        <div className='ms-auto flex items-center space-x-4'>
          <Search />
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      {/* ===== Main ===== */}
      <Main>
        <div className='mb-2 flex items-center justify-between space-y-2'>
          <h1 className='text-2xl font-bold tracking-tight'>AI Tools Dashboard</h1>
          <div className='flex items-center space-x-2'>
            <Button variant='outline'>
              <Settings className='mr-2 h-4 w-4' />
              Configure
            </Button>
            <Button>
              <Brain className='mr-2 h-4 w-4' />
              Train Model
            </Button>
          </div>
        </div>
        <Tabs
          orientation='vertical'
          defaultValue='overview'
          className='space-y-4'
        >
          <div className='w-full overflow-x-auto pb-2'>
            <TabsList>
              <TabsTrigger value='overview'>Overview</TabsTrigger>
              <TabsTrigger value='analytics'>Analytics</TabsTrigger>
              <TabsTrigger value='models'>Models</TabsTrigger>
              <TabsTrigger value='settings'>Settings</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value='overview' className='space-y-4'>
            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    API Requests
                  </CardTitle>
                  <Zap className='h-4 w-4 text-muted-foreground' />
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>1.2M</div>
                  <p className='text-xs text-muted-foreground'>
                    +18% from last month
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Active Chatbots
                  </CardTitle>
                  <Bot className='h-4 w-4 text-muted-foreground' />
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>24</div>
                  <p className='text-xs text-muted-foreground'>
                    Across 8 projects
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Code Reviews
                  </CardTitle>
                  <Code2 className='h-4 w-4 text-muted-foreground' />
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>4,521</div>
                  <p className='text-xs text-muted-foreground'>
                    This month
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    AI Detection Scans
                  </CardTitle>
                  <Shield className='h-4 w-4 text-muted-foreground' />
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>12,340</div>
                  <p className='text-xs text-muted-foreground'>
                    98.5% accuracy
                  </p>
                </CardContent>
              </Card>
            </div>
            <div className='grid grid-cols-1 gap-4 lg:grid-cols-7'>
              <Card className='col-span-1 lg:col-span-4'>
                <CardHeader>
                  <CardTitle>AI Usage Overview</CardTitle>
                </CardHeader>
                <CardContent className='ps-2'>
                  <AIOverview />
                </CardContent>
              </Card>
              <Card className='col-span-1 lg:col-span-3'>
                <CardHeader>
                  <CardTitle>Tool Usage</CardTitle>
                  <CardDescription>
                    Distribution across AI tools
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <UsageMetrics />
                </CardContent>
              </Card>
            </div>
            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Response Time
                  </CardTitle>
                  <Activity className='h-4 w-4 text-muted-foreground' />
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>245ms</div>
                  <p className='text-xs text-muted-foreground'>
                    Avg. latency
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Model Accuracy
                  </CardTitle>
                  <TrendingUp className='h-4 w-4 text-muted-foreground' />
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>96.8%</div>
                  <p className='text-xs text-muted-foreground'>
                    +1.2% improvement
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Conversations
                  </CardTitle>
                  <MessageSquare className='h-4 w-4 text-muted-foreground' />
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>8,456</div>
                  <p className='text-xs text-muted-foreground'>
                    Today
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Token Usage
                  </CardTitle>
                  <Brain className='h-4 w-4 text-muted-foreground' />
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>45M</div>
                  <p className='text-xs text-muted-foreground'>
                    This month
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          <TabsContent value='analytics' className='space-y-4'>
            <AIAnalytics />
          </TabsContent>
        </Tabs>
      </Main>
    </>
  )
}

const topNav = [
  {
    title: 'Overview',
    href: '/ai/dashboard',
    isActive: true,
    disabled: false,
  },
  {
    title: 'Chatbot',
    href: '/ai/chatbot',
    isActive: false,
    disabled: false,
  },
  {
    title: 'Code Checker',
    href: '/ai/code-checker',
    isActive: false,
    disabled: false,
  },
  {
    title: 'AI Detector',
    href: '/ai/detector',
    isActive: false,
    disabled: false,
  },
]
