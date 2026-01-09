import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

const candidates = [
  {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    position: 'Senior Developer',
    status: 'Interview',
    avatar: '/avatars/01.png',
  },
  {
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    position: 'Product Manager',
    status: 'Screening',
    avatar: '/avatars/02.png',
  },
  {
    name: 'Emily Davis',
    email: 'emily.davis@email.com',
    position: 'UX Designer',
    status: 'Offer',
    avatar: '/avatars/03.png',
  },
  {
    name: 'James Wilson',
    email: 'james.wilson@email.com',
    position: 'DevOps Engineer',
    status: 'New',
    avatar: '/avatars/04.png',
  },
  {
    name: 'Lisa Anderson',
    email: 'lisa.anderson@email.com',
    position: 'Marketing Lead',
    status: 'Interview',
    avatar: '/avatars/05.png',
  },
]

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'New': 'secondary',
  'Screening': 'outline',
  'Interview': 'default',
  'Offer': 'default',
}

export function RecentCandidates() {
  return (
    <div className='space-y-8'>
      {candidates.map((candidate) => (
        <div key={candidate.email} className='flex items-center'>
          <Avatar className='h-9 w-9'>
            <AvatarImage src={candidate.avatar} alt={candidate.name} />
            <AvatarFallback>
              {candidate.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </AvatarFallback>
          </Avatar>
          <div className='ml-4 space-y-1'>
            <p className='text-sm font-medium leading-none'>{candidate.name}</p>
            <p className='text-sm text-muted-foreground'>
              {candidate.position}
            </p>
          </div>
          <Badge className='ml-auto' variant={statusColors[candidate.status]}>
            {candidate.status}
          </Badge>
        </div>
      ))}
    </div>
  )
}
