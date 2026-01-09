import { createFileRoute } from '@tanstack/react-router'
import { AIDetector } from '@/features/ai-admin/ai-detector'

export const Route = createFileRoute('/_authenticated/ai/detector')({
  component: AIDetector,
})
