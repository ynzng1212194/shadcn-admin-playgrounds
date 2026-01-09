import { createFileRoute } from '@tanstack/react-router'
import { Attendance } from '@/features/learning-admin/attendance'

export const Route = createFileRoute('/_authenticated/learning/attendance')({
  component: Attendance,
})
