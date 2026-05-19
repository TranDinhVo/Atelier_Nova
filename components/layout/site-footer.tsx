import Link from 'next/link'

import { Container } from '@/components/common/container'
import { siteConfig } from '@/lib/site-config'

export function SiteFooter() {
  return (
    <footer className="border-t bg-ink text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="text-xl font-semibold">{siteConfig.name}</p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/68">
            A frontend-only premium commerce showcase built with Next.js, static data,
            optimized imagery, and reusable interface components.
          </p>
        </div>
        <nav className="grid gap-3 text-sm" aria-label="Footer navigation">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-white/72 hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="text-sm text-white/72">
          <p>Studio inquiries</p>
          <p className="mt-2 text-white">hello@atelier-nova.example</p>
          <p className="mt-6 text-xs text-white/50">No checkout, auth, or backend logic included.</p>
        </div>
      </Container>
    </footer>
  )
}
