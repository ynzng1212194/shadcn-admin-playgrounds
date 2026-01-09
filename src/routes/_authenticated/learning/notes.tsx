import { createFileRoute } from '@tanstack/react-router'
import { Notes } from '@/features/learning-admin/notes'

export const Route = createFileRoute('/_authenticated/learning/notes')({
  component: Notes,
})
