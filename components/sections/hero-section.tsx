import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Container } from '@/components/common/container'
import { ScrollReveal } from '@/components/ui/scroll-reveal'

export function HeroSection() {
  return (
    <section className="relative min-h-[calc(100svh-4rem)] overflow-hidden bg-ink text-white">
      <Image
        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&q=86"
        alt="Premium lifestyle collection arranged in a modern studio"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-68"
      />
      <div className="absolute inset-0 bg-linear-to-r from-black/74 via-black/32 to-black/10" />
      <Container className="relative flex min-h-[calc(100svh-4rem)] items-center pb-24 pt-20">
        <div className="max-w-2xl">
          <ScrollReveal variant="slide-up" delay={0} duration={800}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/72">
              Modern essentials
            </p>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={100} duration={800}>
            <h1 className="mt-5 text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
              Considered pieces for refined everyday living.
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={200} duration={800}>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/78 sm:text-lg">
              A polished commerce showcase with editorial product storytelling, fast static
              pages, and a scalable Next.js component system.
            </p>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={300} duration={800}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-white text-ink hover:bg-white/90">
                <Link href="/products">
                  Shop collection
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/40 bg-white/8 text-white hover:bg-white/16 hover:text-white">
                <Link href="/about">Explore story</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  )
}
