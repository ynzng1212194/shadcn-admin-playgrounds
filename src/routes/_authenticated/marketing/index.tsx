import { createFileRoute } from '@tanstack/react-router'
import { MarketingDashboard } from '@/features/marketing-admin'

export const Route = createFileRoute('/_authenticated/marketing/')({
  component: MarketingDashboard,
})
