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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Bot,
  Plus,
  Settings,
  MessageSquare,
  Users,
  TrendingUp,
  Send,
  Sparkles,
  MoreHorizontal,
  Play,
  Pause,
  Trash2
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const chatbots = [
  {
    id: 1,
    name: 'Customer Support Bot',
    description: 'Handles customer inquiries and support tickets',
    model: 'GPT-4',
    status: 'Active',
    conversations: 12500,
    satisfaction: 94,
  },
  {
    id: 2,
    name: 'Sales Assistant',
    description: 'Qualifies leads and answers product questions',
    model: 'GPT-3.5',
    status: 'Active',
    conversations: 8900,
    satisfaction: 91,
  },
  {
    id: 3,
    name: 'HR Helper',
    description: 'Answers employee HR-related questions',
    model: 'GPT-4',
    status: 'Paused',
    conversations: 3200,
    satisfaction: 88,
  },
  {
    id: 4,
    name: 'Technical Support',
    description: 'Provides technical troubleshooting assistance',
    model: 'Claude',
    status: 'Active',
    conversations: 6700,
    satisfaction: 92,
  },
]

const recentConversations = [
  {
    id: 1,
    user: 'John Doe',
    bot: 'Customer Support Bot',
    lastMessage: "Thanks for helping me with my order!",
    time: '2 mins ago',
    avatar: '/avatars/01.png',
  },
  {
    id: 2,
    user: 'Jane Smith',
    bot: 'Sales Assistant',
    lastMessage: "Can you tell me more about the enterprise plan?",
    time: '5 mins ago',
    avatar: '/avatars/02.png',
  },
  {
    id: 3,
    user: 'Mike Johnson',
    bot: 'Technical Support',
    lastMessage: "The issue is now resolved. Thank you!",
    time: '12 mins ago',
    avatar: '/avatars/03.png',
  },
]

const sampleMessages = [
  { role: 'user', content: "Hi, I need help with my order #12345" },
  { role: 'bot', content: "Hello! I'd be happy to help you with your order. Let me look that up for you. Order #12345 shows it was shipped yesterday and is currently in transit. Would you like me to provide the tracking number?" },
  { role: 'user', content: "Yes please, that would be great!" },
  { role: 'bot', content: "Your tracking number is: 1Z999AA10123456784. You can track your package on the carrier's website. Is there anything else I can help you with?" },
]

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'Active': 'default',
  'Paused': 'secondary',
  'Inactive': 'destructive',
}

export function ChatbotManagement() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>Chatbot Management</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>Smart LLM Chatbot</h1>
            <p className='text-muted-foreground'>
              Create and manage AI-powered chatbots
            </p>
          </div>
          <Button>
            <Plus className='mr-2 h-4 w-4' />
            Create Chatbot
          </Button>
        </div>

        {/* Stats Cards */}
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Active Chatbots</CardTitle>
              <Bot className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>4</div>
              <p className='text-xs text-muted-foreground'>3 active, 1 paused</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Total Conversations</CardTitle>
              <MessageSquare className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>31.3K</div>
              <p className='text-xs text-muted-foreground'>+2.4K this week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Unique Users</CardTitle>
              <Users className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>8,456</div>
              <p className='text-xs text-muted-foreground'>This month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Satisfaction Rate</CardTitle>
              <TrendingUp className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>92%</div>
              <p className='text-xs text-muted-foreground'>+3% from last month</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue='bots' className='space-y-4'>
          <TabsList>
            <TabsTrigger value='bots'>My Chatbots</TabsTrigger>
            <TabsTrigger value='conversations'>Recent Conversations</TabsTrigger>
            <TabsTrigger value='playground'>Playground</TabsTrigger>
          </TabsList>

          <TabsContent value='bots' className='space-y-4'>
            <div className='grid gap-4 md:grid-cols-2'>
              {chatbots.map((bot) => (
                <Card key={bot.id}>
                  <CardHeader>
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-3'>
                        <div className='flex h-10 w-10 items-center justify-center rounded-full bg-primary/10'>
                          <Bot className='h-5 w-5 text-primary' />
                        </div>
                        <div>
                          <CardTitle className='text-base'>{bot.name}</CardTitle>
                          <CardDescription>{bot.description}</CardDescription>
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant='ghost' size='icon'>
                            <MoreHorizontal className='h-4 w-4' />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align='end'>
                          <DropdownMenuItem>
                            <Settings className='mr-2 h-4 w-4' /> Configure
                          </DropdownMenuItem>
                          {bot.status === 'Active' ? (
                            <DropdownMenuItem>
                              <Pause className='mr-2 h-4 w-4' /> Pause
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem>
                              <Play className='mr-2 h-4 w-4' /> Activate
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem className='text-destructive'>
                            <Trash2 className='mr-2 h-4 w-4' /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className='flex items-center justify-between'>
                      <div className='space-y-1'>
                        <div className='flex items-center gap-2'>
                          <Badge variant='outline'>{bot.model}</Badge>
                          <Badge variant={statusColors[bot.status]}>{bot.status}</Badge>
                        </div>
                      </div>
                    </div>
                    <div className='mt-4 grid grid-cols-2 gap-4 text-sm'>
                      <div>
                        <div className='text-muted-foreground'>Conversations</div>
                        <div className='font-medium'>{bot.conversations.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className='text-muted-foreground'>Satisfaction</div>
                        <div className='font-medium'>{bot.satisfaction}%</div>
                      </div>
                    </div>
                    <Button variant='outline' className='mt-4 w-full'>
                      View Analytics
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value='conversations' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Recent Conversations</CardTitle>
                <CardDescription>Latest chat sessions across all bots</CardDescription>
              </CardHeader>
              <CardContent>
                <div className='space-y-4'>
                  {recentConversations.map((conv) => (
                    <div key={conv.id} className='flex items-center justify-between rounded-lg border p-4'>
                      <div className='flex items-center gap-4'>
                        <Avatar className='h-10 w-10'>
                          <AvatarImage src={conv.avatar} />
                          <AvatarFallback>
                            {conv.user.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className='font-medium'>{conv.user}</div>
                          <div className='text-sm text-muted-foreground'>
                            with {conv.bot}
                          </div>
                          <div className='mt-1 text-sm text-muted-foreground line-clamp-1'>
                            "{conv.lastMessage}"
                          </div>
                        </div>
                      </div>
                      <div className='flex items-center gap-4'>
                        <span className='text-sm text-muted-foreground'>{conv.time}</span>
                        <Button variant='outline' size='sm'>
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='playground' className='space-y-4'>
            <Card className='flex h-[600px] flex-col'>
              <CardHeader>
                <CardTitle>Chatbot Playground</CardTitle>
                <CardDescription>Test your chatbot configuration</CardDescription>
              </CardHeader>
              <CardContent className='flex flex-1 flex-col'>
                <ScrollArea className='flex-1 rounded-lg border p-4'>
                  <div className='space-y-4'>
                    {sampleMessages.map((msg, index) => (
                      <div
                        key={index}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg p-3 ${
                            msg.role === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted'
                          }`}
                        >
                          {msg.role === 'bot' && (
                            <div className='mb-1 flex items-center gap-1 text-xs text-muted-foreground'>
                              <Sparkles className='h-3 w-3' />
                              AI Assistant
                            </div>
                          )}
                          <p className='text-sm'>{msg.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                <div className='mt-4 flex gap-2'>
                  <Input placeholder='Type a message...' />
                  <Button>
                    <Send className='h-4 w-4' />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </Main>
    </>
  )
}
