import { Badge } from '@/components/ui/badge'
import { Bot, Code2, Shield, FileSearch, Sparkles } from 'lucide-react'

const tools = [
  {
    name: 'Smart Chatbot',
    icon: Bot,
    usage: 45,
    requests: '540K',
    trend: '+12%',
  },
  {
    name: 'Code Checker',
    icon: Code2,
    usage: 28,
    requests: '336K',
    trend: '+8%',
  },
  {
    name: 'AI Detector',
    icon: Shield,
    usage: 15,
    requests: '180K',
    trend: '+22%',
  },
  {
    name: 'Content Generator',
    icon: Sparkles,
    usage: 8,
    requests: '96K',
    trend: '+5%',
  },
  {
    name: 'Document Analyzer',
    icon: FileSearch,
    usage: 4,
    requests: '48K',
    trend: '+3%',
  },
]

export function UsageMetrics() {
  return (
    <div className='space-y-6'>
      {tools.map((tool) => (
        <div key={tool.name} className='space-y-2'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <tool.icon className='h-4 w-4 text-muted-foreground' />
              <span className='text-sm font-medium'>{tool.name}</span>
            </div>
            <div className='flex items-center gap-2'>
              <span className='text-sm text-muted-foreground'>{tool.requests}</span>
              <Badge variant='outline' className='text-xs text-green-500'>
                {tool.trend}
              </Badge>
            </div>
          </div>
          <div className='h-2 overflow-hidden rounded-full bg-muted'>
            <div
              className='h-full bg-primary transition-all'
              style={{ width: `${tool.usage}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
