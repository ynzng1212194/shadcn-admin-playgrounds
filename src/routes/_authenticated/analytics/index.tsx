import { createFileRoute } from '@tanstack/react-router'
import { AnalyticsDashboard } from '@/features/analytics-admin'

export const Route = createFileRoute('/_authenticated/analytics/')({
  component: AnalyticsDashboard,
})
