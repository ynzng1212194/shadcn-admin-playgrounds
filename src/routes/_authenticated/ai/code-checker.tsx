import { createFileRoute } from '@tanstack/react-router'
import { CodeChecker } from '@/features/ai-admin/code-checker'

export const Route = createFileRoute('/_authenticated/ai/code-checker')({
  component: CodeChecker,
})
