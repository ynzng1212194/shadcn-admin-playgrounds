import { createFileRoute } from '@tanstack/react-router'
import { HRDashboard } from '@/features/hr-admin'

export const Route = createFileRoute('/_authenticated/hr/')({
  component: HRDashboard,
})
