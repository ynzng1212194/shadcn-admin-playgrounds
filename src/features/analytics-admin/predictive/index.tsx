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
  TrendingUp,
  Brain,
  Target,
  AlertTriangle,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  Activity,
  Zap
} from 'lucide-react'
import { 
  Line, 
  LineChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Area,
  AreaChart,
  ReferenceLine
} from 'recharts'

const forecastData = [
  { month: 'Jan', actual: 45000, forecast: null },
  { month: 'Feb', actual: 52000, forecast: null },
  { month: 'Mar', actual: 48000, forecast: null },
  { month: 'Apr', actual: 61000, forecast: null },
  { month: 'May', actual: 55000, forecast: null },
  { month: 'Jun', actual: 67000, forecast: null },
  { month: 'Jul', actual: null, forecast: 72000 },
  { month: 'Aug', actual: null, forecast: 78000 },
  { month: 'Sep', actual: null, forecast: 85000 },
  { month: 'Oct', actual: null, forecast: 92000 },
  { month: 'Nov', actual: null, forecast: 98000 },
  { month: 'Dec', actual: null, forecast: 105000 },
]

const churnPredictions = [
  { segment: 'Enterprise', riskScore: 12, accounts: 45, trend: 'down' },
  { segment: 'SMB', riskScore: 28, accounts: 234, trend: 'up' },
  { segment: 'Startup', riskScore: 35, accounts: 156, trend: 'stable' },
  { segment: 'Individual', riskScore: 42, accounts: 890, trend: 'up' },
]

const demandForecast = [
  { product: 'Pro Plan', currentDemand: 450, predictedDemand: 520, change: '+15.6%' },
  { product: 'Business Plan', currentDemand: 280, predictedDemand: 340, change: '+21.4%' },
  { product: 'Enterprise Plan', currentDemand: 85, predictedDemand: 92, change: '+8.2%' },
  { product: 'Starter Plan', currentDemand: 1200, predictedDemand: 1150, change: '-4.2%' },
]

const anomalies = [
  { id: 1, metric: 'API Response Time', severity: 'High', detected: '2 hours ago', status: 'Active' },
  { id: 2, metric: 'Error Rate Spike', severity: 'Medium', detected: '5 hours ago', status: 'Resolved' },
  { id: 3, metric: 'Traffic Pattern', severity: 'Low', detected: '1 day ago', status: 'Monitoring' },
]

const trendData = [
  { week: 'W1', value: 100, upper: 110, lower: 90 },
  { week: 'W2', value: 105, upper: 115, lower: 95 },
  { week: 'W3', value: 112, upper: 122, lower: 102 },
  { week: 'W4', value: 108, upper: 118, lower: 98 },
  { week: 'W5', value: 115, upper: 125, lower: 105 },
  { week: 'W6', value: 122, upper: 132, lower: 112 },
  { week: 'W7', value: 128, upper: 138, lower: 118 },
  { week: 'W8', value: 135, upper: 145, lower: 125 },
]

const severityColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'High': 'destructive',
  'Medium': 'secondary',
  'Low': 'outline',
}

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'Active': 'destructive',
  'Resolved': 'default',
  'Monitoring': 'secondary',
}

export function PredictiveAnalytics() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>Predictive Analytics</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>Predictive Analytics</h1>
            <p className='text-muted-foreground'>
              AI-powered forecasting and trend analysis
            </p>
          </div>
          <Button>
            <RefreshCw className='mr-2 h-4 w-4' />
            Refresh Predictions
          </Button>
        </div>

        {/* Stats Cards */}
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Forecast Accuracy</CardTitle>
              <Target className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>94.2%</div>
              <p className='text-xs text-muted-foreground'>Based on last 6 months</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Active Models</CardTitle>
              <Brain className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>8</div>
              <p className='text-xs text-muted-foreground'>ML predictions running</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Anomalies Detected</CardTitle>
              <AlertTriangle className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>3</div>
              <p className='text-xs text-muted-foreground'>1 requires attention</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Predicted Growth</CardTitle>
              <TrendingUp className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>+24.5%</div>
              <p className='text-xs text-muted-foreground'>Next quarter</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue='forecast' className='space-y-4'>
          <TabsList>
            <TabsTrigger value='forecast'>Revenue Forecast</TabsTrigger>
            <TabsTrigger value='churn'>Churn Prediction</TabsTrigger>
            <TabsTrigger value='demand'>Demand Forecast</TabsTrigger>
            <TabsTrigger value='anomalies'>Anomaly Detection</TabsTrigger>
          </TabsList>

          <TabsContent value='forecast' className='space-y-4'>
            <Card>
              <CardHeader>
                <div className='flex items-center justify-between'>
                  <div>
                    <CardTitle>Revenue Forecast</CardTitle>
                    <CardDescription>12-month revenue prediction with confidence interval</CardDescription>
                  </div>
                  <Badge variant='outline' className='gap-1'>
                    <Zap className='h-3 w-3' />
                    94.2% confidence
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width='100%' height={400}>
                  <LineChart data={forecastData}>
                    <XAxis dataKey='month' stroke='#888888' fontSize={12} />
                    <YAxis 
                      stroke='#888888' 
                      fontSize={12}
                      tickFormatter={(value) => `$${value / 1000}k`}
                    />
                    <Tooltip
                      contentStyle={{
                        background: 'hsl(var(--background))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '6px',
                      }}
                      formatter={(value) => [`$${(value ?? 0).toLocaleString()}`, '']}
                    />
                    <ReferenceLine x='Jul' stroke='hsl(var(--muted-foreground))' strokeDasharray='3 3' />
                    <Line
                      type='monotone'
                      dataKey='actual'
                      stroke='hsl(var(--primary))'
                      strokeWidth={2}
                      dot={{ fill: 'hsl(var(--primary))' }}
                      name='Actual'
                    />
                    <Line
                      type='monotone'
                      dataKey='forecast'
                      stroke='hsl(var(--primary))'
                      strokeWidth={2}
                      strokeDasharray='5 5'
                      dot={{ fill: 'hsl(var(--primary) / 0.5)' }}
                      name='Forecast'
                    />
                  </LineChart>
                </ResponsiveContainer>
                <div className='mt-4 flex items-center justify-center gap-6 text-sm'>
                  <div className='flex items-center gap-2'>
                    <div className='h-0.5 w-6 bg-primary' />
                    <span>Actual</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='h-0.5 w-6 border-t-2 border-dashed border-primary' />
                    <span>Forecast</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='churn' className='space-y-4'>
            <div className='grid gap-4 md:grid-cols-2'>
              <Card>
                <CardHeader>
                  <CardTitle>Churn Risk by Segment</CardTitle>
                  <CardDescription>Predicted churn probability</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className='space-y-6'>
                    {churnPredictions.map((segment) => (
                      <div key={segment.segment} className='space-y-2'>
                        <div className='flex items-center justify-between'>
                          <div className='flex items-center gap-2'>
                            <span className='font-medium'>{segment.segment}</span>
                            <Badge variant='outline'>{segment.accounts} accounts</Badge>
                          </div>
                          <div className='flex items-center gap-2'>
                            {segment.trend === 'up' && <ArrowUp className='h-4 w-4 text-red-500' />}
                            {segment.trend === 'down' && <ArrowDown className='h-4 w-4 text-green-500' />}
                            <span className={`font-bold ${
                              segment.riskScore > 30 ? 'text-red-500' : 
                              segment.riskScore > 20 ? 'text-yellow-500' : 'text-green-500'
                            }`}>
                              {segment.riskScore}%
                            </span>
                          </div>
                        </div>
                        <div className='h-2 overflow-hidden rounded-full bg-muted'>
                          <div
                            className={`h-full transition-all ${
                              segment.riskScore > 30 ? 'bg-red-500' : 
                              segment.riskScore > 20 ? 'bg-yellow-500' : 'bg-green-500'
                            }`}
                            style={{ width: `${segment.riskScore}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Trend Prediction</CardTitle>
                  <CardDescription>8-week forecast with confidence bands</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width='100%' height={280}>
                    <AreaChart data={trendData}>
                      <XAxis dataKey='week' stroke='#888888' fontSize={12} />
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
                        dataKey='upper'
                        stroke='none'
                        fill='hsl(var(--primary) / 0.1)'
                        name='Upper Bound'
                      />
                      <Area
                        type='monotone'
                        dataKey='lower'
                        stroke='none'
                        fill='hsl(var(--background))'
                        name='Lower Bound'
                      />
                      <Line
                        type='monotone'
                        dataKey='value'
                        stroke='hsl(var(--primary))'
                        strokeWidth={2}
                        dot={{ fill: 'hsl(var(--primary))' }}
                        name='Predicted'
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value='demand' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Product Demand Forecast</CardTitle>
                <CardDescription>Predicted demand for next quarter</CardDescription>
              </CardHeader>
              <CardContent>
                <div className='space-y-6'>
                  {demandForecast.map((product) => (
                    <div key={product.product} className='flex items-center justify-between rounded-lg border p-4'>
                      <div>
                        <div className='font-medium'>{product.product}</div>
                        <div className='text-sm text-muted-foreground'>
                          Current: {product.currentDemand} units
                        </div>
                      </div>
                      <div className='flex items-center gap-4'>
                        <div className='text-right'>
                          <div className='text-lg font-bold'>{product.predictedDemand}</div>
                          <div className='text-sm text-muted-foreground'>Predicted</div>
                        </div>
                        <Badge variant={product.change.startsWith('+') ? 'default' : 'destructive'}>
                          {product.change.startsWith('+') ? (
                            <ArrowUp className='mr-1 h-3 w-3' />
                          ) : (
                            <ArrowDown className='mr-1 h-3 w-3' />
                          )}
                          {product.change}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='anomalies' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Anomaly Detection</CardTitle>
                <CardDescription>AI-detected anomalies in your data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className='space-y-4'>
                  {anomalies.map((anomaly) => (
                    <div key={anomaly.id} className='flex items-center justify-between rounded-lg border p-4'>
                      <div className='flex items-center gap-4'>
                        <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                          anomaly.severity === 'High' ? 'bg-red-500/10' :
                          anomaly.severity === 'Medium' ? 'bg-yellow-500/10' : 'bg-blue-500/10'
                        }`}>
                          <Activity className={`h-5 w-5 ${
                            anomaly.severity === 'High' ? 'text-red-500' :
                            anomaly.severity === 'Medium' ? 'text-yellow-500' : 'text-blue-500'
                          }`} />
                        </div>
                        <div>
                          <div className='font-medium'>{anomaly.metric}</div>
                          <div className='text-sm text-muted-foreground'>
                            Detected {anomaly.detected}
                          </div>
                        </div>
                      </div>
                      <div className='flex items-center gap-4'>
                        <Badge variant={severityColors[anomaly.severity]}>
                          {anomaly.severity}
                        </Badge>
                        <Badge variant={statusColors[anomaly.status]}>
                          {anomaly.status}
                        </Badge>
                        <Button variant='outline' size='sm'>
                          Investigate
                        </Button>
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
