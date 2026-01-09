import {
  Construction,
  LayoutDashboard,
  Monitor,
  Bug,
  ListTodo,
  FileX,
  HelpCircle,
  Lock,
  Bell,
  Package,
  Palette,
  ServerOff,
  Settings,
  Wrench,
  UserCog,
  UserX,
  Users,
  MessagesSquare,
  ShieldCheck,
  AudioWaveform,
  Command,
  GalleryVerticalEnd,
  Briefcase,
  UserPlus,
  Clock,
  ClipboardList,
  Megaphone,
  Mail,
  Share2,
  Search,
  ListChecks,
  BarChart3,
  PieChart,
  FileSpreadsheet,
  TrendingUp,
  GraduationCap,
  BookOpen,
  CalendarCheck,
  FileText,
  StickyNote,
  Bot,
  Code2,
  Shield,
  Brain,
} from 'lucide-react'
import { ClerkLogo } from '@/assets/clerk-logo'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  user: {
    name: 'satnaing',
    email: 'satnaingdev@gmail.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: 'Shadcn Admin',
      logo: Command,
      plan: 'Vite + ShadcnUI',
    },
    {
      name: 'Acme Inc',
      logo: GalleryVerticalEnd,
      plan: 'Enterprise',
    },
    {
      name: 'Acme Corp.',
      logo: AudioWaveform,
      plan: 'Startup',
    },
  ],
  navGroups: [
    {
      title: 'General',
      items: [
        {
          title: 'Dashboard',
          url: '/',
          icon: LayoutDashboard,
        },
        {
          title: 'Tasks',
          url: '/tasks',
          icon: ListTodo,
        },
        {
          title: 'Apps',
          url: '/apps',
          icon: Package,
        },
        {
          title: 'Chats',
          url: '/chats',
          badge: '3',
          icon: MessagesSquare,
        },
        {
          title: 'Users',
          url: '/users',
          icon: Users,
        },
      ],
    },
    {
      title: 'HR & Recruitment',
      items: [
        {
          title: 'HR Dashboard',
          url: '/hr',
          icon: Briefcase,
        },
        {
          title: 'Candidate Screening',
          url: '/hr/candidates',
          icon: UserPlus,
        },
        {
          title: 'Applicant Tracking',
          url: '/hr/ats',
          icon: ClipboardList,
        },
        {
          title: 'Employee Onboarding',
          url: '/hr/onboarding',
          icon: Users,
        },
        {
          title: 'Time & Attendance',
          url: '/hr/time-tracking',
          icon: Clock,
        },
      ],
    },
    {
      title: 'Marketing Tools',
      items: [
        {
          title: 'Marketing Dashboard',
          url: '/marketing',
          icon: Megaphone,
        },
        {
          title: 'Social Media Planner',
          url: '/marketing/social',
          icon: Share2,
        },
        {
          title: 'Email Marketing',
          url: '/marketing/email',
          icon: Mail,
        },
        {
          title: 'Waitlist Manager',
          url: '/marketing/waitlist',
          icon: ListChecks,
        },
        {
          title: 'SEO Tools',
          url: '/marketing/seo',
          icon: Search,
        },
      ],
    },
    {
      title: 'Data Analytics',
      items: [
        {
          title: 'Analytics Dashboard',
          url: '/analytics',
          icon: BarChart3,
        },
        {
          title: 'Dashboard Builder',
          url: '/analytics/dashboards',
          icon: PieChart,
        },
        {
          title: 'Report Generator',
          url: '/analytics/reports',
          icon: FileSpreadsheet,
        },
        {
          title: 'Predictive Analytics',
          url: '/analytics/predictive',
          icon: TrendingUp,
        },
      ],
    },
    {
      title: 'Learning & Education',
      items: [
        {
          title: 'Learning Dashboard',
          url: '/learning',
          icon: GraduationCap,
        },
        {
          title: 'Courses',
          url: '/learning/courses',
          icon: BookOpen,
        },
        {
          title: 'Assignments',
          url: '/learning/assignments',
          icon: FileText,
        },
        {
          title: 'Attendance',
          url: '/learning/attendance',
          icon: CalendarCheck,
        },
        {
          title: 'Notes',
          url: '/learning/notes',
          icon: StickyNote,
        },
      ],
    },
    {
      title: 'AI Tools',
      items: [
        {
          title: 'AI Dashboard',
          url: '/ai',
          icon: Brain,
        },
        {
          title: 'Smart Chatbot',
          url: '/ai/chatbot',
          icon: Bot,
        },
        {
          title: 'Code Checker',
          url: '/ai/code-checker',
          icon: Code2,
        },
        {
          title: 'AI Detector',
          url: '/ai/detector',
          icon: Shield,
        },
      ],
    },
    {
      title: 'Pages',
      items: [
        {
          title: 'Auth',
          icon: ShieldCheck,
          items: [
            {
              title: 'Sign In',
              url: '/sign-in',
            },
            {
              title: 'Sign In (2 Col)',
              url: '/sign-in-2',
            },
            {
              title: 'Sign Up',
              url: '/sign-up',
            },
            {
              title: 'Forgot Password',
              url: '/forgot-password',
            },
            {
              title: 'OTP',
              url: '/otp',
            },
          ],
        },
        {
          title: 'Errors',
          icon: Bug,
          items: [
            {
              title: 'Unauthorized',
              url: '/errors/unauthorized',
              icon: Lock,
            },
            {
              title: 'Forbidden',
              url: '/errors/forbidden',
              icon: UserX,
            },
            {
              title: 'Not Found',
              url: '/errors/not-found',
              icon: FileX,
            },
            {
              title: 'Internal Server Error',
              url: '/errors/internal-server-error',
              icon: ServerOff,
            },
            {
              title: 'Maintenance Error',
              url: '/errors/maintenance-error',
              icon: Construction,
            },
          ],
        },
        {
          title: 'Secured by Clerk',
          icon: ClerkLogo,
          items: [
            {
              title: 'Sign In',
              url: '/clerk/sign-in',
            },
            {
              title: 'Sign Up',
              url: '/clerk/sign-up',
            },
            {
              title: 'User Management',
              url: '/clerk/user-management',
            },
          ],
        },
      ],
    },
    {
      title: 'Other',
      items: [
        {
          title: 'Settings',
          icon: Settings,
          items: [
            {
              title: 'Profile',
              url: '/settings',
              icon: UserCog,
            },
            {
              title: 'Account',
              url: '/settings/account',
              icon: Wrench,
            },
            {
              title: 'Appearance',
              url: '/settings/appearance',
              icon: Palette,
            },
            {
              title: 'Notifications',
              url: '/settings/notifications',
              icon: Bell,
            },
            {
              title: 'Display',
              url: '/settings/display',
              icon: Monitor,
            },
          ],
        },
        {
          title: 'Help Center',
          url: '/help-center',
          icon: HelpCircle,
        },
      ],
    },
  ],
}
