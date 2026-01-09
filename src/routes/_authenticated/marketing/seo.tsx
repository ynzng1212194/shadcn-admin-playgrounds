import { createFileRoute } from '@tanstack/react-router'
import { SEOTools } from '@/features/marketing-admin/seo-tools'

export const Route = createFileRoute('/_authenticated/marketing/seo')({
  component: SEOTools,
})
