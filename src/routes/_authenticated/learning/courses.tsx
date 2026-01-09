import { createFileRoute } from '@tanstack/react-router'
import { LearningDashboard } from '@/features/learning-admin'

export const Route = createFileRoute('/_authenticated/learning/courses')({
  component: LearningDashboard,
})
