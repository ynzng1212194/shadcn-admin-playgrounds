import { createFileRoute } from '@tanstack/react-router'
import { ReportGenerator } from '@/features/analytics-admin/report-generator'

export const Route = createFileRoute('/_authenticated/analytics/reports')({
  component: ReportGenerator,
})
