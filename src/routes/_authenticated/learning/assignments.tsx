import { createFileRoute } from '@tanstack/react-router'
import { Assignments } from '@/features/learning-admin/assignments'

export const Route = createFileRoute('/_authenticated/learning/assignments')({
  component: Assignments,
})
