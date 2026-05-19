import type { Metadata } from 'next'

import { AboutPage as AboutFeaturePage } from '@/features/about/about-page'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'About',
  description: 'Learn about the Atelier Nova frontend commerce showcase direction.',
  path: '/about',
})

export default function AboutPage() {
  return <AboutFeaturePage />
}
