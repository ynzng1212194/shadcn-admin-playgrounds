import { createFileRoute } from '@tanstack/react-router'
import { EmailMarketing } from '@/features/marketing-admin/email-marketing'

export const Route = createFileRoute('/_authenticated/marketing/email')({
  component: EmailMarketing,
})
