import { createFileRoute } from '@tanstack/react-router'
import { DashboardBuilder } from '@/features/analytics-admin/dashboard-builder'

export const Route = createFileRoute('/_authenticated/analytics/dashboards')({
  component: DashboardBuilder,
})
