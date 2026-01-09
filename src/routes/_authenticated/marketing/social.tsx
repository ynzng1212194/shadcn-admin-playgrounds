import { createFileRoute } from '@tanstack/react-router'
import { SocialPlanner } from '@/features/marketing-admin/social-planner'

export const Route = createFileRoute('/_authenticated/marketing/social')({
  component: SocialPlanner,
})
