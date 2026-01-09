import { createFileRoute } from '@tanstack/react-router'
import { TimeTracking } from '@/features/hr-admin/time-tracking'

export const Route = createFileRoute('/_authenticated/hr/time-tracking')({
  component: TimeTracking,
})
