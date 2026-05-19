import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Container } from '@/components/common/container'
import { ScrollReveal } from '@/components/ui/scroll-reveal'

export function EditorialBanner() {
  return (
    <section className="py-20 sm:py-24 overflow-hidden">
      <Container>
        <div className="grid overflow-hidden rounded-md bg-ink text-white lg:grid-cols-2">
          <ScrollReveal variant="slide-right" duration={800} className="relative min-h-[360px] h-full w-full">
            <Image
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85"
              alt="Warm interior with considered furniture and objects"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </ScrollReveal>
          <ScrollReveal variant="slide-left" duration={800} className="flex flex-col justify-center p-8 sm:p-12 lg:p-16 h-full w-full">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                Design notes
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
                Built for product storytelling without backend complexity.
              </h2>
              <p className="mt-5 text-sm leading-7 text-white/70 sm:text-base">
                Static catalog data keeps the demo focused on visual craft, route structure,
                SEO, performance, and maintainable frontend architecture.
              </p>
              <Button asChild className="mt-8 w-fit bg-white text-ink hover:bg-white/90">
                <Link href="/products">Browse catalog</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  )
}
