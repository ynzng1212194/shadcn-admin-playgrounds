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
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Plus,
  Search as SearchIcon,
  Star,
  Folder,
  FileText,
  Clock,
  Tag,
  MoreHorizontal,
  Share2,
  Download,
  Trash2,
  Edit
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const notes = [
  {
    id: 1,
    title: 'React Hooks Deep Dive',
    content: 'useState, useEffect, useContext, useReducer, useMemo, useCallback...',
    course: 'React Fundamentals',
    folder: 'React',
    tags: ['hooks', 'react', 'javascript'],
    createdAt: '2024-01-18',
    updatedAt: '2024-01-19',
    starred: true,
  },
  {
    id: 2,
    title: 'Data Visualization Best Practices',
    content: 'Choose the right chart type, use color effectively, keep it simple...',
    course: 'Data Science',
    folder: 'Data Science',
    tags: ['visualization', 'charts', 'data'],
    createdAt: '2024-01-15',
    updatedAt: '2024-01-17',
    starred: false,
  },
  {
    id: 3,
    title: 'UX Research Methods',
    content: 'User interviews, surveys, usability testing, A/B testing, analytics...',
    course: 'UX Design',
    folder: 'Design',
    tags: ['research', 'ux', 'methods'],
    createdAt: '2024-01-12',
    updatedAt: '2024-01-14',
    starred: true,
  },
  {
    id: 4,
    title: 'Agile Project Management',
    content: 'Sprints, standups, retrospectives, user stories, backlogs...',
    course: 'Project Management',
    folder: 'Management',
    tags: ['agile', 'scrum', 'project'],
    createdAt: '2024-01-10',
    updatedAt: '2024-01-12',
    starred: false,
  },
]

const folders = [
  { name: 'React', count: 15, color: 'bg-blue-500' },
  { name: 'Data Science', count: 12, color: 'bg-green-500' },
  { name: 'Design', count: 8, color: 'bg-purple-500' },
  { name: 'Management', count: 6, color: 'bg-orange-500' },
  { name: 'General', count: 4, color: 'bg-gray-500' },
]

const recentTags = ['react', 'javascript', 'design', 'ux', 'data', 'agile', 'hooks', 'visualization']

export function Notes() {
  return (
    <>
      <Header>
        <div className='text-lg font-semibold'>Notes</div>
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
            <h1 className='text-2xl font-bold tracking-tight'>Note-Taking Tool</h1>
            <p className='text-muted-foreground'>
              Organize and manage your study notes
            </p>
          </div>
          <Button>
            <Plus className='mr-2 h-4 w-4' />
            New Note
          </Button>
        </div>

        <div className='grid gap-6 lg:grid-cols-4'>
          {/* Sidebar */}
          <div className='space-y-6'>
            <Card>
              <CardHeader className='pb-3'>
                <CardTitle className='text-sm'>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className='space-y-2 text-sm'>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Total Notes</span>
                  <span className='font-medium'>45</span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>This Week</span>
                  <span className='font-medium'>8</span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Starred</span>
                  <span className='font-medium'>12</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className='pb-3'>
                <CardTitle className='text-sm'>Folders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className='space-y-2'>
                  {folders.map((folder) => (
                    <div
                      key={folder.name}
                      className='flex cursor-pointer items-center justify-between rounded-md p-2 hover:bg-muted'
                    >
                      <div className='flex items-center gap-2'>
                        <div className={`h-2 w-2 rounded-full ${folder.color}`} />
                        <Folder className='h-4 w-4 text-muted-foreground' />
                        <span className='text-sm'>{folder.name}</span>
                      </div>
                      <Badge variant='secondary' className='text-xs'>
                        {folder.count}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className='pb-3'>
                <CardTitle className='text-sm'>Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className='flex flex-wrap gap-2'>
                  {recentTags.map((tag) => (
                    <Badge key={tag} variant='outline' className='cursor-pointer hover:bg-muted'>
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className='lg:col-span-3'>
            <Card>
              <CardHeader>
                <div className='flex items-center justify-between'>
                  <div>
                    <CardTitle>All Notes</CardTitle>
                    <CardDescription>Your study notes organized by course</CardDescription>
                  </div>
                  <div className='relative'>
                    <SearchIcon className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                    <Input placeholder='Search notes...' className='pl-9 w-[200px]' />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ScrollArea className='h-[600px]'>
                  <div className='space-y-4'>
                    {notes.map((note) => (
                      <div
                        key={note.id}
                        className='group cursor-pointer rounded-lg border p-4 transition-shadow hover:shadow-md'
                      >
                        <div className='flex items-start justify-between'>
                          <div className='flex items-start gap-3'>
                            <FileText className='mt-0.5 h-5 w-5 text-muted-foreground' />
                            <div>
                              <div className='flex items-center gap-2'>
                                <h4 className='font-medium'>{note.title}</h4>
                                {note.starred && (
                                  <Star className='h-4 w-4 fill-yellow-400 text-yellow-400' />
                                )}
                              </div>
                              <p className='mt-1 text-sm text-muted-foreground line-clamp-2'>
                                {note.content}
                              </p>
                              <div className='mt-2 flex items-center gap-4 text-xs text-muted-foreground'>
                                <span className='flex items-center gap-1'>
                                  <Folder className='h-3 w-3' />
                                  {note.folder}
                                </span>
                                <span className='flex items-center gap-1'>
                                  <Clock className='h-3 w-3' />
                                  {note.updatedAt}
                                </span>
                              </div>
                              <div className='mt-2 flex gap-2'>
                                {note.tags.map((tag) => (
                                  <Badge key={tag} variant='secondary' className='text-xs'>
                                    <Tag className='mr-1 h-2 w-2' />
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant='ghost'
                                size='icon'
                                className='opacity-0 group-hover:opacity-100'
                              >
                                <MoreHorizontal className='h-4 w-4' />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align='end'>
                              <DropdownMenuItem>
                                <Edit className='mr-2 h-4 w-4' /> Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Star className='mr-2 h-4 w-4' /> Star
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Share2 className='mr-2 h-4 w-4' /> Share
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Download className='mr-2 h-4 w-4' /> Export
                              </DropdownMenuItem>
                              <DropdownMenuItem className='text-destructive'>
                                <Trash2 className='mr-2 h-4 w-4' /> Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </Main>
    </>
  )
}
