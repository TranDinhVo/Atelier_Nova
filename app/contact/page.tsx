import type { Metadata } from 'next'

import { ContactPage as ContactFeaturePage } from '@/features/contact/contact-page'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Contact',
  description: 'Contact page for the Atelier Nova frontend commerce showcase.',
  path: '/contact',
})

export default function ContactPage() {
  return <ContactFeaturePage />
}
