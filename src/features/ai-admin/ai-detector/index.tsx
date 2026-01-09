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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Shield,
  Upload,
  Zap,
  AlertTriangle,
  FileText,
  TrendingUp,
  Eye,
  Download
} from 'lucide-react'

const sampleText = `Artificial intelligence has revolutionized the way we approach problem-solving in modern society. Machine learning algorithms can process vast amounts of data to identify patterns and make predictions with remarkable accuracy. The integration of AI systems into various industries has led to increased efficiency and innovation. However, it is important to consider the ethical implications of widespread AI adoption and ensure that these technologies are developed responsibly.`

const analysisResults = {
  overallScore: 87,
  humanScore: 13,
  breakdown: [
    { sentence: "Artificial intelligence has revolutionized the way we approach problem-solving in modern society.", score: 92, label: "Likely AI" },
    { sentence: "Machine learning algorithms can process vast amounts of data to identify patterns and make predictions with remarkable accuracy.", score: 88, label: "Likely AI" },
    { sentence: "The integration of AI systems into various industries has led to increased efficiency and innovation.", score: 85, label: "Likely AI" },
    { sentence: "However, it is important to consider the ethical implications of widespread AI adoption and ensure that these technologies are developed responsibly.", score: 78, label: "Possibly AI" },
  ],
  markers: [
    { type: 'Pattern', description: 'Formal academic writing style detected' },
    { type: 'Vocabulary', description: 'Use of common AI-generated phrases' },
    { type: 'Structure', description: 'Consistent sentence length and complexity' },
    { type: 'Coherence', description: 'Smooth transitions between ideas' },
  ]
}

const recentScans = [
  { id: 1, title: 'Blog Post Draft', words: 1250, aiScore: 45, date: '2024-01-19', status: 'Mixed' },
  { id: 2, title: 'Research Paper Intro', words: 850, aiScore: 92, date: '2024-01-18', status: 'AI Generated' },
  { id: 3, title: 'Email Response', words: 320, aiScore: 12, date: '2024-01-18', status: 'Human' },
  { id: 4, title: 'Product Description', words: 450, aiScore: 78, date: '2024-01-17', status: 'Likely AI' },
  { id: 5, title: 'Social Media Post', words: 180, aiScore: 5, date: '2024-01-16', status: 'Human' },
]

const getScoreColor = (score: number) => {
  if (score >= 80) return 'text-red-500'
  if (score >= 50) return 'text-yellow-500'
  return 'text-green-500'
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'AI Generated':
      return 'destructive'
    case 'Likely AI':
      return 'destructive'
    case 'Mixed':
      return 'secondary'
    case 'Human':
      return 'default'
    default:
      return 'outline'
  }
}

export function AIDetector() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>AI Content Detector</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>AI Content Detector</h1>
            <p className='text-muted-foreground'>
              Detect AI-generated content with high accuracy
            </p>
          </div>
          <Button variant='outline'>
            <Upload className='mr-2 h-4 w-4' />
            Upload Document
          </Button>
        </div>

        {/* Stats Cards */}
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Total Scans</CardTitle>
              <Shield className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>12,340</div>
              <p className='text-xs text-muted-foreground'>This month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>AI Detected</CardTitle>
              <AlertTriangle className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>4,521</div>
              <p className='text-xs text-muted-foreground'>37% of scans</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Accuracy Rate</CardTitle>
              <TrendingUp className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>98.5%</div>
              <p className='text-xs text-muted-foreground'>Verified accuracy</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Words Analyzed</CardTitle>
              <FileText className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>2.4M</div>
              <p className='text-xs text-muted-foreground'>This month</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue='detect' className='space-y-4'>
          <TabsList>
            <TabsTrigger value='detect'>Detect AI</TabsTrigger>
            <TabsTrigger value='results'>Analysis Results</TabsTrigger>
            <TabsTrigger value='history'>Scan History</TabsTrigger>
          </TabsList>

          <TabsContent value='detect' className='space-y-4'>
            <div className='grid gap-6 lg:grid-cols-2'>
              <Card>
                <CardHeader>
                  <CardTitle>Input Text</CardTitle>
                  <CardDescription>Paste text to analyze for AI-generated content</CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                  <Textarea
                    className='min-h-[350px]'
                    placeholder='Paste your text here...'
                    defaultValue={sampleText}
                  />
                  <div className='flex items-center justify-between text-sm text-muted-foreground'>
                    <span>Word count: 68</span>
                    <span>Min: 50 words recommended</span>
                  </div>
                  <Button className='w-full'>
                    <Zap className='mr-2 h-4 w-4' />
                    Analyze Text
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Detection Results</CardTitle>
                  <CardDescription>AI probability analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className='mb-6 text-center'>
                    <div className='relative mx-auto h-40 w-40'>
                      <svg className='h-full w-full' viewBox='0 0 100 100'>
                        <circle
                          className='text-muted stroke-current'
                          strokeWidth='10'
                          cx='50'
                          cy='50'
                          r='40'
                          fill='transparent'
                        />
                        <circle
                          className='text-red-500 stroke-current'
                          strokeWidth='10'
                          strokeLinecap='round'
                          cx='50'
                          cy='50'
                          r='40'
                          fill='transparent'
                          strokeDasharray={`${analysisResults.overallScore * 2.51} 251`}
                          transform='rotate(-90 50 50)'
                        />
                      </svg>
                      <div className='absolute inset-0 flex flex-col items-center justify-center'>
                        <span className={`text-3xl font-bold ${getScoreColor(analysisResults.overallScore)}`}>
                          {analysisResults.overallScore}%
                        </span>
                        <span className='text-sm text-muted-foreground'>AI Probability</span>
                      </div>
                    </div>
                  </div>

                  <div className='mb-6 grid grid-cols-2 gap-4'>
                    <div className='rounded-lg border p-4 text-center'>
                      <div className='text-2xl font-bold text-red-500'>{analysisResults.overallScore}%</div>
                      <div className='text-sm text-muted-foreground'>AI Generated</div>
                    </div>
                    <div className='rounded-lg border p-4 text-center'>
                      <div className='text-2xl font-bold text-green-500'>{analysisResults.humanScore}%</div>
                      <div className='text-sm text-muted-foreground'>Human Written</div>
                    </div>
                  </div>

                  <div className='space-y-3'>
                    <div className='text-sm font-medium'>Detection Markers</div>
                    {analysisResults.markers.map((marker, index) => (
                      <div key={index} className='flex items-center gap-3 rounded-lg bg-muted p-3'>
                        <AlertTriangle className='h-4 w-4 text-yellow-500' />
                        <div>
                          <div className='text-sm font-medium'>{marker.type}</div>
                          <div className='text-xs text-muted-foreground'>{marker.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value='results' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Sentence-by-Sentence Analysis</CardTitle>
                <CardDescription>Detailed breakdown of AI probability per sentence</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className='h-[400px]'>
                  <div className='space-y-4'>
                    {analysisResults.breakdown.map((item, index) => (
                      <div key={index} className='rounded-lg border p-4'>
                        <div className='flex items-start justify-between gap-4'>
                          <p className='text-sm'>{item.sentence}</p>
                          <div className='flex flex-shrink-0 items-center gap-2'>
                            <Badge variant={item.score >= 80 ? 'destructive' : item.score >= 50 ? 'secondary' : 'default'}>
                              {item.label}
                            </Badge>
                            <span className={`font-bold ${getScoreColor(item.score)}`}>
                              {item.score}%
                            </span>
                          </div>
                        </div>
                        <div className='mt-2 h-1.5 overflow-hidden rounded-full bg-muted'>
                          <div
                            className={`h-full ${
                              item.score >= 80 ? 'bg-red-500' :
                              item.score >= 50 ? 'bg-yellow-500' : 'bg-green-500'
                            }`}
                            style={{ width: `${item.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='history' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Scan History</CardTitle>
                <CardDescription>Your recent AI detection scans</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Words</TableHead>
                      <TableHead>AI Score</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className='text-right'>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentScans.map((scan) => (
                      <TableRow key={scan.id}>
                        <TableCell className='font-medium'>
                          <div className='flex items-center gap-2'>
                            <FileText className='h-4 w-4 text-muted-foreground' />
                            {scan.title}
                          </div>
                        </TableCell>
                        <TableCell>{scan.words}</TableCell>
                        <TableCell>
                          <span className={`font-bold ${getScoreColor(scan.aiScore)}`}>
                            {scan.aiScore}%
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusBadge(scan.status) as 'default' | 'secondary' | 'destructive' | 'outline'}>
                            {scan.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{scan.date}</TableCell>
                        <TableCell className='text-right'>
                          <div className='flex justify-end gap-2'>
                            <Button variant='ghost' size='icon'>
                              <Eye className='h-4 w-4' />
                            </Button>
                            <Button variant='ghost' size='icon'>
                              <Download className='h-4 w-4' />
                            </Button>
                          </div>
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
