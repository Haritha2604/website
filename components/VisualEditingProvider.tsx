// components/VisualEditingProvider.tsx
'use client'
import { VisualEditing } from '@sanity/visual-editing/next-pages-router'
import { useRouter } from 'next/router'

export default function VisualEditingProvider() {
  const router = useRouter()
  return <VisualEditing key={router.asPath} />
}
