import { createFileRoute } from '@tanstack/react-router'
import { WaitlistManagement } from '@/features/marketing-admin/waitlist'

export const Route = createFileRoute('/_authenticated/marketing/waitlist')({
  component: WaitlistManagement,
})
