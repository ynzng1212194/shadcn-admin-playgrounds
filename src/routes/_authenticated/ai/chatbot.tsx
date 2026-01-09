import { createFileRoute } from '@tanstack/react-router'
import { ChatbotManagement } from '@/features/ai-admin/chatbot'

export const Route = createFileRoute('/_authenticated/ai/chatbot')({
  component: ChatbotManagement,
})
