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
import { Textarea } from '@/components/ui/textarea'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Code2,
  Upload,
  Zap,
  AlertTriangle,
  XCircle,
  Info,
  FileCode,
  TrendingUp,
  Shield,
  Bug
} from 'lucide-react'

const codeIssues = [
  {
    id: 1,
    type: 'error',
    severity: 'High',
    message: 'Potential SQL injection vulnerability',
    line: 45,
    file: 'database.py',
    suggestion: 'Use parameterized queries instead of string concatenation',
  },
  {
    id: 2,
    type: 'warning',
    severity: 'Medium',
    message: 'Unused variable "temp" detected',
    line: 23,
    file: 'utils.js',
    suggestion: 'Remove unused variable or use it in your code',
  },
  {
    id: 3,
    type: 'info',
    severity: 'Low',
    message: 'Function could be simplified using array methods',
    line: 67,
    file: 'helpers.ts',
    suggestion: 'Consider using .map() or .filter() instead of for loop',
  },
  {
    id: 4,
    type: 'warning',
    severity: 'Medium',
    message: 'Missing error handling in async function',
    line: 89,
    file: 'api.js',
    suggestion: 'Add try-catch block to handle potential errors',
  },
  {
    id: 5,
    type: 'error',
    severity: 'High',
    message: 'Hardcoded API key detected',
    line: 12,
    file: 'config.js',
    suggestion: 'Move API keys to environment variables',
  },
]

const recentScans = [
  { id: 1, project: 'frontend-app', files: 156, issues: 12, score: 85, date: '2024-01-19' },
  { id: 2, project: 'backend-api', files: 89, issues: 5, score: 94, date: '2024-01-18' },
  { id: 3, project: 'mobile-app', files: 234, issues: 28, score: 72, date: '2024-01-17' },
  { id: 4, project: 'data-pipeline', files: 45, issues: 3, score: 98, date: '2024-01-16' },
]

const sampleCode = `function processUserData(userId) {
  // Potential SQL injection vulnerability
  const query = "SELECT * FROM users WHERE id = " + userId;
  
  // Unused variable
  const temp = [];
  
  // Missing error handling
  const result = await database.query(query);
  
  return result;
}`

const issueIcons = {
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
}

const issueColors = {
  error: 'text-red-500',
  warning: 'text-yellow-500',
  info: 'text-blue-500',
}

const severityColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'High': 'destructive',
  'Medium': 'secondary',
  'Low': 'outline',
}

export function CodeChecker() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>Code Quality Checker</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>AI Code Quality Checker</h1>
            <p className='text-muted-foreground'>
              Analyze code for bugs, security issues, and best practices
            </p>
          </div>
          <Button>
            <Upload className='mr-2 h-4 w-4' />
            Upload Project
          </Button>
        </div>

        {/* Stats Cards */}
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Code Reviews</CardTitle>
              <Code2 className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>4,521</div>
              <p className='text-xs text-muted-foreground'>This month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Issues Found</CardTitle>
              <Bug className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>892</div>
              <p className='text-xs text-muted-foreground'>156 critical</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Security Alerts</CardTitle>
              <Shield className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>48</div>
              <p className='text-xs text-muted-foreground'>12 resolved</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Avg. Quality Score</CardTitle>
              <TrendingUp className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>87%</div>
              <p className='text-xs text-muted-foreground'>+5% improvement</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue='analyze' className='space-y-4'>
          <TabsList>
            <TabsTrigger value='analyze'>Analyze Code</TabsTrigger>
            <TabsTrigger value='results'>Results</TabsTrigger>
            <TabsTrigger value='history'>Scan History</TabsTrigger>
          </TabsList>

          <TabsContent value='analyze' className='space-y-4'>
            <div className='grid gap-6 lg:grid-cols-2'>
              <Card>
                <CardHeader>
                  <CardTitle>Code Input</CardTitle>
                  <CardDescription>Paste your code for analysis</CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                  <div className='flex gap-4'>
                    <Select defaultValue='javascript'>
                      <SelectTrigger className='w-[180px]'>
                        <SelectValue placeholder='Language' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='javascript'>JavaScript</SelectItem>
                        <SelectItem value='typescript'>TypeScript</SelectItem>
                        <SelectItem value='python'>Python</SelectItem>
                        <SelectItem value='java'>Java</SelectItem>
                        <SelectItem value='go'>Go</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select defaultValue='all'>
                      <SelectTrigger className='w-[180px]'>
                        <SelectValue placeholder='Check Type' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='all'>All Checks</SelectItem>
                        <SelectItem value='security'>Security Only</SelectItem>
                        <SelectItem value='performance'>Performance</SelectItem>
                        <SelectItem value='style'>Style Guide</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Textarea
                    className='min-h-[400px] font-mono text-sm'
                    placeholder='Paste your code here...'
                    defaultValue={sampleCode}
                  />
                  <Button className='w-full'>
                    <Zap className='mr-2 h-4 w-4' />
                    Analyze Code
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className='flex items-center justify-between'>
                    <div>
                      <CardTitle>Analysis Results</CardTitle>
                      <CardDescription>5 issues found</CardDescription>
                    </div>
                    <div className='flex items-center gap-2'>
                      <Badge variant='destructive'>2 High</Badge>
                      <Badge variant='secondary'>2 Medium</Badge>
                      <Badge variant='outline'>1 Low</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ScrollArea className='h-[450px]'>
                    <div className='space-y-4'>
                      {codeIssues.map((issue) => {
                        const Icon = issueIcons[issue.type as keyof typeof issueIcons]
                        return (
                          <div key={issue.id} className='rounded-lg border p-4'>
                            <div className='flex items-start gap-3'>
                              <Icon className={`mt-0.5 h-5 w-5 ${issueColors[issue.type as keyof typeof issueColors]}`} />
                              <div className='flex-1'>
                                <div className='flex items-center justify-between'>
                                  <span className='font-medium'>{issue.message}</span>
                                  <Badge variant={severityColors[issue.severity]}>
                                    {issue.severity}
                                  </Badge>
                                </div>
                                <div className='mt-1 text-sm text-muted-foreground'>
                                  {issue.file}:{issue.line}
                                </div>
                                <div className='mt-2 rounded-md bg-muted p-2 text-sm'>
                                  <span className='font-medium'>Suggestion:</span> {issue.suggestion}
                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value='results' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Quality Score Breakdown</CardTitle>
                <CardDescription>Detailed analysis of your code quality</CardDescription>
              </CardHeader>
              <CardContent>
                <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-4'>
                  <div className='rounded-lg border p-4 text-center'>
                    <div className='text-4xl font-bold text-green-500'>A</div>
                    <div className='mt-2 text-sm font-medium'>Security</div>
                    <div className='text-xs text-muted-foreground'>92/100</div>
                  </div>
                  <div className='rounded-lg border p-4 text-center'>
                    <div className='text-4xl font-bold text-yellow-500'>B</div>
                    <div className='mt-2 text-sm font-medium'>Performance</div>
                    <div className='text-xs text-muted-foreground'>78/100</div>
                  </div>
                  <div className='rounded-lg border p-4 text-center'>
                    <div className='text-4xl font-bold text-green-500'>A</div>
                    <div className='mt-2 text-sm font-medium'>Maintainability</div>
                    <div className='text-xs text-muted-foreground'>88/100</div>
                  </div>
                  <div className='rounded-lg border p-4 text-center'>
                    <div className='text-4xl font-bold text-yellow-500'>B</div>
                    <div className='mt-2 text-sm font-medium'>Best Practices</div>
                    <div className='text-xs text-muted-foreground'>82/100</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='history' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Recent Scans</CardTitle>
                <CardDescription>Your code analysis history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className='space-y-4'>
                  {recentScans.map((scan) => (
                    <div key={scan.id} className='flex items-center justify-between rounded-lg border p-4'>
                      <div className='flex items-center gap-4'>
                        <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-muted'>
                          <FileCode className='h-5 w-5 text-muted-foreground' />
                        </div>
                        <div>
                          <div className='font-medium'>{scan.project}</div>
                          <div className='text-sm text-muted-foreground'>
                            {scan.files} files • {scan.issues} issues • {scan.date}
                          </div>
                        </div>
                      </div>
                      <div className='flex items-center gap-4'>
                        <div className='text-right'>
                          <div className={`text-lg font-bold ${
                            scan.score >= 90 ? 'text-green-500' :
                            scan.score >= 70 ? 'text-yellow-500' : 'text-red-500'
                          }`}>
                            {scan.score}%
                          </div>
                          <div className='text-xs text-muted-foreground'>Quality Score</div>
                        </div>
                        <Button variant='outline' size='sm'>
                          View Report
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
