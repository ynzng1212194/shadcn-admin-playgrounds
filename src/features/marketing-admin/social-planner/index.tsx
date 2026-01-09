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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Textarea } from '@/components/ui/textarea'
import { 
  Plus,
  Image,
  Video,
  Link,
  Clock,
  Heart,
  MessageCircle,
  Share,
  MoreHorizontal,
  Facebook,
  Twitter,
  Instagram,
  Linkedin
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const scheduledPosts = [
  {
    id: 1,
    content: "Excited to announce our new product launch! 🚀 Stay tuned for more updates...",
    platforms: ['twitter', 'linkedin', 'facebook'],
    scheduledFor: '2024-01-20 10:00 AM',
    status: 'Scheduled',
    media: 'image',
  },
  {
    id: 2,
    content: "Check out our latest blog post on productivity tips for remote teams. Link in bio!",
    platforms: ['instagram', 'facebook'],
    scheduledFor: '2024-01-20 2:00 PM',
    status: 'Scheduled',
    media: 'image',
  },
  {
    id: 3,
    content: "We're hiring! Join our growing team and make an impact. Apply now 👇",
    platforms: ['linkedin', 'twitter'],
    scheduledFor: '2024-01-21 9:00 AM',
    status: 'Scheduled',
    media: null,
  },
  {
    id: 4,
    content: "Behind the scenes look at our team retreat! 🏔️ #teambuilding #culture",
    platforms: ['instagram'],
    scheduledFor: '2024-01-21 5:00 PM',
    status: 'Draft',
    media: 'video',
  },
]

const recentPosts = [
  {
    id: 1,
    content: "Happy New Year from our team! 🎉 Here's to an amazing 2024!",
    platform: 'twitter',
    postedAt: '2024-01-01 12:00 PM',
    likes: 245,
    comments: 32,
    shares: 18,
  },
  {
    id: 2,
    content: "Celebrating 5 years of innovation! Thank you to our amazing customers.",
    platform: 'linkedin',
    postedAt: '2024-01-05 9:00 AM',
    likes: 892,
    comments: 67,
    shares: 124,
  },
  {
    id: 3,
    content: "New feature alert! Check out our latest update 🔥",
    platform: 'facebook',
    postedAt: '2024-01-10 3:00 PM',
    likes: 156,
    comments: 28,
    shares: 15,
  },
]

const calendarDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const calendarWeeks = [
  [null, null, null, 1, 2, 3, 4],
  [5, 6, 7, 8, 9, 10, 11],
  [12, 13, 14, 15, 16, 17, 18],
  [19, 20, 21, 22, 23, 24, 25],
  [26, 27, 28, 29, 30, 31, null],
]

const postsOnDays: Record<number, number> = {
  5: 2, 10: 1, 15: 3, 20: 2, 21: 2, 25: 1
}

const platformIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  twitter: Twitter,
  linkedin: Linkedin,
  facebook: Facebook,
  instagram: Instagram,
}

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'Scheduled': 'default',
  'Draft': 'secondary',
  'Published': 'outline',
  'Failed': 'destructive',
}

export function SocialPlanner() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>Social Media Planner</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>Social Media Planner</h1>
            <p className='text-muted-foreground'>
              Plan, schedule, and automate your social media posts
            </p>
          </div>
          <Button>
            <Plus className='mr-2 h-4 w-4' />
            Create Post
          </Button>
        </div>

        {/* Stats Cards */}
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>Scheduled Posts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>12</div>
              <p className='text-xs text-muted-foreground'>For this week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>Posts Published</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>48</div>
              <p className='text-xs text-muted-foreground'>This month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>Total Engagement</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>12.5K</div>
              <p className='text-xs text-muted-foreground'>+18% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>Connected Accounts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>4</div>
              <p className='text-xs text-muted-foreground'>Active accounts</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue='compose' className='space-y-4'>
          <TabsList>
            <TabsTrigger value='compose'>Compose</TabsTrigger>
            <TabsTrigger value='calendar'>Calendar</TabsTrigger>
            <TabsTrigger value='scheduled'>Scheduled</TabsTrigger>
            <TabsTrigger value='published'>Published</TabsTrigger>
          </TabsList>

          <TabsContent value='compose' className='space-y-4'>
            <div className='grid gap-6 lg:grid-cols-2'>
              <Card>
                <CardHeader>
                  <CardTitle>Create New Post</CardTitle>
                  <CardDescription>Compose and schedule your social media content</CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                  <div>
                    <label className='text-sm font-medium'>Select Platforms</label>
                    <div className='mt-2 flex gap-2'>
                      {Object.entries(platformIcons).map(([platform, Icon]) => (
                        <Button key={platform} variant='outline' size='icon' className='h-10 w-10'>
                          <Icon className='h-5 w-5' />
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className='text-sm font-medium'>Content</label>
                    <Textarea
                      className='mt-2 min-h-[150px]'
                      placeholder="What's on your mind?"
                    />
                    <div className='mt-2 flex items-center justify-between text-xs text-muted-foreground'>
                      <span>0/280 characters</span>
                      <div className='flex gap-2'>
                        <Button variant='ghost' size='sm'>
                          <Image className='h-4 w-4' />
                        </Button>
                        <Button variant='ghost' size='sm'>
                          <Video className='h-4 w-4' />
                        </Button>
                        <Button variant='ghost' size='sm'>
                          <Link className='h-4 w-4' />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className='flex gap-2'>
                    <Button className='flex-1'>
                      <Clock className='mr-2 h-4 w-4' />
                      Schedule
                    </Button>
                    <Button variant='outline'>Post Now</Button>
                    <Button variant='outline'>Save Draft</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Preview</CardTitle>
                  <CardDescription>See how your post will look</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className='rounded-lg border p-4'>
                    <div className='flex items-center gap-3'>
                      <Avatar className='h-10 w-10'>
                        <AvatarImage src='/avatars/01.png' />
                        <AvatarFallback>YC</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className='font-medium'>Your Company</div>
                        <div className='text-xs text-muted-foreground'>Just now</div>
                      </div>
                    </div>
                    <div className='mt-4 text-sm text-muted-foreground'>
                      Your post preview will appear here...
                    </div>
                    <div className='mt-4 flex items-center gap-6 text-muted-foreground'>
                      <div className='flex items-center gap-1'>
                        <Heart className='h-4 w-4' />
                        <span className='text-xs'>0</span>
                      </div>
                      <div className='flex items-center gap-1'>
                        <MessageCircle className='h-4 w-4' />
                        <span className='text-xs'>0</span>
                      </div>
                      <div className='flex items-center gap-1'>
                        <Share className='h-4 w-4' />
                        <span className='text-xs'>0</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value='calendar' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Content Calendar - January 2024</CardTitle>
                <CardDescription>View and manage your scheduled posts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className='grid grid-cols-7 gap-1'>
                  {calendarDays.map((day) => (
                    <div key={day} className='p-2 text-center text-sm font-medium'>
                      {day}
                    </div>
                  ))}
                  {calendarWeeks.flat().map((day, index) => (
                    <div
                      key={index}
                      className={`min-h-[80px] rounded-lg border p-2 ${
                        day ? 'bg-background hover:bg-muted/50 cursor-pointer' : 'bg-muted/20'
                      }`}
                    >
                      {day && (
                        <>
                          <div className='text-sm font-medium'>{day}</div>
                          {postsOnDays[day] && (
                            <div className='mt-1'>
                              <Badge variant='secondary' className='text-xs'>
                                {postsOnDays[day]} post{postsOnDays[day] > 1 ? 's' : ''}
                              </Badge>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='scheduled' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Scheduled Posts</CardTitle>
                <CardDescription>Manage your upcoming posts</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className='h-[500px]'>
                  <div className='space-y-4'>
                    {scheduledPosts.map((post) => (
                      <div key={post.id} className='flex gap-4 rounded-lg border p-4'>
                        <div className='flex-1 space-y-2'>
                          <div className='flex items-center gap-2'>
                            {post.platforms.map((platform) => {
                              const Icon = platformIcons[platform]
                              return Icon ? <Icon key={platform} className='h-4 w-4 text-muted-foreground' /> : null
                            })}
                            <Badge variant={statusColors[post.status]}>{post.status}</Badge>
                            {post.media && (
                              <Badge variant='outline'>
                                {post.media === 'image' ? <Image className='mr-1 h-3 w-3' /> : <Video className='mr-1 h-3 w-3' />}
                                {post.media}
                              </Badge>
                            )}
                          </div>
                          <p className='text-sm'>{post.content}</p>
                          <div className='flex items-center gap-2 text-xs text-muted-foreground'>
                            <Clock className='h-3 w-3' />
                            {post.scheduledFor}
                          </div>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant='ghost' size='icon'>
                              <MoreHorizontal className='h-4 w-4' />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align='end'>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem>Reschedule</DropdownMenuItem>
                            <DropdownMenuItem>Post Now</DropdownMenuItem>
                            <DropdownMenuItem className='text-destructive'>Delete</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='published' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Published Posts</CardTitle>
                <CardDescription>View performance of published content</CardDescription>
              </CardHeader>
              <CardContent>
                <div className='space-y-4'>
                  {recentPosts.map((post) => {
                    const Icon = platformIcons[post.platform]
                    return (
                      <div key={post.id} className='flex gap-4 rounded-lg border p-4'>
                        <div className='flex-1 space-y-2'>
                          <div className='flex items-center gap-2'>
                            {Icon && <Icon className='h-4 w-4 text-muted-foreground' />}
                            <span className='text-xs text-muted-foreground'>{post.postedAt}</span>
                          </div>
                          <p className='text-sm'>{post.content}</p>
                          <div className='flex items-center gap-6'>
                            <div className='flex items-center gap-1 text-sm text-muted-foreground'>
                              <Heart className='h-4 w-4' />
                              {post.likes}
                            </div>
                            <div className='flex items-center gap-1 text-sm text-muted-foreground'>
                              <MessageCircle className='h-4 w-4' />
                              {post.comments}
                            </div>
                            <div className='flex items-center gap-1 text-sm text-muted-foreground'>
                              <Share className='h-4 w-4' />
                              {post.shares}
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </Main>
    </>
  )
}
