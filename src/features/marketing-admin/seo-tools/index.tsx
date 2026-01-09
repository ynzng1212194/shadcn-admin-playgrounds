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
  Search as SearchIcon, 
  TrendingUp,
  Globe,
  BarChart3,
  Target,
  Plus,
  ExternalLink,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react'
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Bar, BarChart } from 'recharts'

const keywords = [
  { keyword: 'project management software', position: 3, previousPosition: 5, volume: 12500, difficulty: 68, trend: 'up' },
  { keyword: 'best project management tools', position: 7, previousPosition: 7, volume: 8200, difficulty: 72, trend: 'stable' },
  { keyword: 'team collaboration app', position: 12, previousPosition: 15, volume: 5400, difficulty: 58, trend: 'up' },
  { keyword: 'agile project management', position: 18, previousPosition: 14, volume: 4200, difficulty: 65, trend: 'down' },
  { keyword: 'remote team management', position: 5, previousPosition: 8, volume: 6800, difficulty: 55, trend: 'up' },
  { keyword: 'task management software', position: 9, previousPosition: 12, volume: 9500, difficulty: 70, trend: 'up' },
  { keyword: 'workflow automation', position: 22, previousPosition: 25, volume: 3800, difficulty: 62, trend: 'up' },
  { keyword: 'project tracking tool', position: 15, previousPosition: 15, volume: 4500, difficulty: 52, trend: 'stable' },
]

const rankingHistory = [
  { date: 'Jan 1', position: 8 },
  { date: 'Jan 5', position: 7 },
  { date: 'Jan 10', position: 6 },
  { date: 'Jan 15', position: 5 },
  { date: 'Jan 20', position: 4 },
  { date: 'Jan 25', position: 3 },
]

const competitorData = [
  { name: 'You', organic: 12500, paid: 3200 },
  { name: 'Competitor A', organic: 18200, paid: 5400 },
  { name: 'Competitor B', organic: 9800, paid: 2100 },
  { name: 'Competitor C', organic: 15400, paid: 4800 },
]

const keywordSuggestions = [
  { keyword: 'project management for startups', volume: 2400, difficulty: 42, opportunity: 'High' },
  { keyword: 'free project management tool', volume: 15000, difficulty: 78, opportunity: 'Medium' },
  { keyword: 'cloud project management', volume: 3200, difficulty: 55, opportunity: 'High' },
  { keyword: 'enterprise project management', volume: 1800, difficulty: 45, opportunity: 'High' },
  { keyword: 'project management with gantt chart', volume: 2100, difficulty: 48, opportunity: 'Medium' },
]

const opportunityColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'High': 'default',
  'Medium': 'secondary',
  'Low': 'outline',
}

export function SEOTools() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>SEO Tools</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>SEO Tools</h1>
            <p className='text-muted-foreground'>
              Keyword research, rank tracking, and SEO analysis
            </p>
          </div>
          <Button>
            <Plus className='mr-2 h-4 w-4' />
            Add Keywords
          </Button>
        </div>

        {/* Stats Cards */}
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Tracked Keywords</CardTitle>
              <SearchIcon className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>156</div>
              <p className='text-xs text-muted-foreground'>Across 3 domains</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Avg. Position</CardTitle>
              <Target className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>12.4</div>
              <div className='flex items-center text-xs text-green-500'>
                <TrendingUp className='mr-1 h-3 w-3' />
                +2.3 positions
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Top 10 Rankings</CardTitle>
              <BarChart3 className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>34</div>
              <p className='text-xs text-muted-foreground'>22% of keywords</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Organic Traffic</CardTitle>
              <Globe className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>45.2K</div>
              <div className='flex items-center text-xs text-green-500'>
                <TrendingUp className='mr-1 h-3 w-3' />
                +18% this month
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue='rankings' className='space-y-4'>
          <TabsList>
            <TabsTrigger value='rankings'>Keyword Rankings</TabsTrigger>
            <TabsTrigger value='research'>Keyword Research</TabsTrigger>
            <TabsTrigger value='competitors'>Competitors</TabsTrigger>
            <TabsTrigger value='suggestions'>Suggestions</TabsTrigger>
          </TabsList>

          <TabsContent value='rankings' className='space-y-4'>
            <div className='grid gap-6 lg:grid-cols-3'>
              <Card className='lg:col-span-2'>
                <CardHeader>
                  <CardTitle>Ranking Position History</CardTitle>
                  <CardDescription>Primary keyword position over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width='100%' height={300}>
                    <LineChart data={rankingHistory}>
                      <XAxis dataKey='date' stroke='#888888' fontSize={12} />
                      <YAxis stroke='#888888' fontSize={12} reversed domain={[1, 20]} />
                      <Tooltip
                        contentStyle={{
                          background: 'hsl(var(--background))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '6px',
                        }}
                      />
                      <Line
                        type='monotone'
                        dataKey='position'
                        stroke='hsl(var(--primary))'
                        strokeWidth={2}
                        dot={{ fill: 'hsl(var(--primary))' }}
                        name='Position'
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Position Distribution</CardTitle>
                  <CardDescription>Keywords by ranking range</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className='space-y-4'>
                    <div className='flex items-center justify-between'>
                      <span className='text-sm'>Top 3</span>
                      <div className='flex items-center gap-2'>
                        <div className='h-2 w-24 overflow-hidden rounded-full bg-muted'>
                          <div className='h-full bg-green-500' style={{ width: '15%' }} />
                        </div>
                        <span className='text-sm font-medium'>12</span>
                      </div>
                    </div>
                    <div className='flex items-center justify-between'>
                      <span className='text-sm'>4-10</span>
                      <div className='flex items-center gap-2'>
                        <div className='h-2 w-24 overflow-hidden rounded-full bg-muted'>
                          <div className='h-full bg-blue-500' style={{ width: '28%' }} />
                        </div>
                        <span className='text-sm font-medium'>22</span>
                      </div>
                    </div>
                    <div className='flex items-center justify-between'>
                      <span className='text-sm'>11-20</span>
                      <div className='flex items-center gap-2'>
                        <div className='h-2 w-24 overflow-hidden rounded-full bg-muted'>
                          <div className='h-full bg-yellow-500' style={{ width: '35%' }} />
                        </div>
                        <span className='text-sm font-medium'>45</span>
                      </div>
                    </div>
                    <div className='flex items-center justify-between'>
                      <span className='text-sm'>21-50</span>
                      <div className='flex items-center gap-2'>
                        <div className='h-2 w-24 overflow-hidden rounded-full bg-muted'>
                          <div className='h-full bg-orange-500' style={{ width: '42%' }} />
                        </div>
                        <span className='text-sm font-medium'>52</span>
                      </div>
                    </div>
                    <div className='flex items-center justify-between'>
                      <span className='text-sm'>51+</span>
                      <div className='flex items-center gap-2'>
                        <div className='h-2 w-24 overflow-hidden rounded-full bg-muted'>
                          <div className='h-full bg-red-500' style={{ width: '20%' }} />
                        </div>
                        <span className='text-sm font-medium'>25</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <div className='flex items-center justify-between'>
                  <div>
                    <CardTitle>Tracked Keywords</CardTitle>
                    <CardDescription>Monitor your keyword rankings</CardDescription>
                  </div>
                  <div className='relative'>
                    <SearchIcon className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                    <Input placeholder='Search keywords...' className='pl-9 w-[200px]' />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Keyword</TableHead>
                      <TableHead>Position</TableHead>
                      <TableHead>Change</TableHead>
                      <TableHead>Volume</TableHead>
                      <TableHead>Difficulty</TableHead>
                      <TableHead className='text-right'>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {keywords.map((kw) => (
                      <TableRow key={kw.keyword}>
                        <TableCell className='font-medium'>{kw.keyword}</TableCell>
                        <TableCell>
                          <Badge variant={kw.position <= 10 ? 'default' : 'secondary'}>
                            #{kw.position}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className='flex items-center gap-1'>
                            {kw.trend === 'up' && (
                              <>
                                <ArrowUp className='h-4 w-4 text-green-500' />
                                <span className='text-green-500'>+{kw.previousPosition - kw.position}</span>
                              </>
                            )}
                            {kw.trend === 'down' && (
                              <>
                                <ArrowDown className='h-4 w-4 text-red-500' />
                                <span className='text-red-500'>-{kw.position - kw.previousPosition}</span>
                              </>
                            )}
                            {kw.trend === 'stable' && (
                              <>
                                <Minus className='h-4 w-4 text-muted-foreground' />
                                <span className='text-muted-foreground'>0</span>
                              </>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{kw.volume.toLocaleString()}</TableCell>
                        <TableCell>
                          <div className='flex items-center gap-2'>
                            <div className='h-2 w-16 overflow-hidden rounded-full bg-muted'>
                              <div
                                className={`h-full ${
                                  kw.difficulty >= 70 ? 'bg-red-500' : kw.difficulty >= 50 ? 'bg-yellow-500' : 'bg-green-500'
                                }`}
                                style={{ width: `${kw.difficulty}%` }}
                              />
                            </div>
                            <span className='text-sm'>{kw.difficulty}</span>
                          </div>
                        </TableCell>
                        <TableCell className='text-right'>
                          <Button variant='ghost' size='sm'>
                            <ExternalLink className='h-4 w-4' />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='research' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Keyword Research</CardTitle>
                <CardDescription>Find new keyword opportunities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className='flex gap-2'>
                  <div className='relative flex-1'>
                    <SearchIcon className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                    <Input placeholder='Enter a seed keyword...' className='pl-9' />
                  </div>
                  <Button>Research</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='competitors' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Competitor Analysis</CardTitle>
                <CardDescription>Compare organic vs paid traffic</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width='100%' height={350}>
                  <BarChart data={competitorData}>
                    <XAxis dataKey='name' stroke='#888888' fontSize={12} />
                    <YAxis stroke='#888888' fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        background: 'hsl(var(--background))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '6px',
                      }}
                    />
                    <Bar dataKey='organic' fill='hsl(var(--primary))' radius={[4, 4, 0, 0]} name='Organic' />
                    <Bar dataKey='paid' fill='hsl(var(--primary) / 0.5)' radius={[4, 4, 0, 0]} name='Paid' />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='suggestions' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Keyword Suggestions</CardTitle>
                <CardDescription>AI-powered keyword recommendations</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Keyword</TableHead>
                      <TableHead>Volume</TableHead>
                      <TableHead>Difficulty</TableHead>
                      <TableHead>Opportunity</TableHead>
                      <TableHead className='text-right'>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {keywordSuggestions.map((kw) => (
                      <TableRow key={kw.keyword}>
                        <TableCell className='font-medium'>{kw.keyword}</TableCell>
                        <TableCell>{kw.volume.toLocaleString()}</TableCell>
                        <TableCell>{kw.difficulty}</TableCell>
                        <TableCell>
                          <Badge variant={opportunityColors[kw.opportunity]}>
                            {kw.opportunity}
                          </Badge>
                        </TableCell>
                        <TableCell className='text-right'>
                          <Button size='sm'>Add to Track</Button>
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
