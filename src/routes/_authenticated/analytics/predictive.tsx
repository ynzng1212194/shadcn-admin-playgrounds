import { createFileRoute } from '@tanstack/react-router'
import { PredictiveAnalytics } from '@/features/analytics-admin/predictive'

export const Route = createFileRoute('/_authenticated/analytics/predictive')({
  component: PredictiveAnalytics,
})
