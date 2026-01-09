import { createFileRoute } from '@tanstack/react-router'
import { CandidateScreening } from '@/features/hr-admin/candidates'

export const Route = createFileRoute('/_authenticated/hr/candidates')({
  component: CandidateScreening,
})
