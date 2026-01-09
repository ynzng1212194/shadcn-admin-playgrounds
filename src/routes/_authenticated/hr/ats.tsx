import { createFileRoute } from '@tanstack/react-router'
import { ApplicantTracking } from '@/features/hr-admin/ats'

export const Route = createFileRoute('/_authenticated/hr/ats')({
  component: ApplicantTracking,
})
