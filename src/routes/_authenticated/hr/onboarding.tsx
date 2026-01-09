import { createFileRoute } from '@tanstack/react-router'
import { EmployeeOnboarding } from '@/features/hr-admin/onboarding'

export const Route = createFileRoute('/_authenticated/hr/onboarding')({
  component: EmployeeOnboarding,
})
