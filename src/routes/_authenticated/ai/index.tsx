import { createFileRoute } from '@tanstack/react-router'
import { AIDashboard } from '@/features/ai-admin'

export const Route = createFileRoute('/_authenticated/ai/')({
  component: AIDashboard,
})
