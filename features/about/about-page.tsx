import Image from 'next/image'
import Link from 'next/link'

import { Container } from '@/components/common/container'
import { SectionHeading } from '@/components/common/section-heading'
import { BrandValues } from '@/components/sections/brand-values'
import { Button } from '@/components/ui/button'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { aboutProcessSteps } from '@/constants/about'

export function AboutPage() {
  return (
    <>
      <section className="py-14 sm:py-20 overflow-hidden">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <ScrollReveal variant="slide-right" duration={800}>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">
                  About the showcase
                </p>
                <h1 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
                  A premium storefront concept built for clarity and performance.
                </h1>
                <p className="mt-6 text-base leading-8 text-muted-foreground">
                  Atelier Nova is a frontend-only eCommerce redesign focused on visual
                  polish, reusable systems, responsive UX, static product data, and strong
                  Next.js engineering fundamentals.
                </p>
                <Button asChild size="lg" className="mt-8">
                  <Link href="/products">Explore products</Link>
                </Button>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="slide-left" duration={800} className="relative aspect-[5/4] overflow-hidden rounded-md bg-muted w-full h-full">
              <Image
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85"
                alt="Modern studio interior for a premium retail brand"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="bg-muted/60 py-20">
        <Container>
          <ScrollReveal variant="fade-in" duration={800}>
            <SectionHeading
              eyebrow="Process"
              title="Designed like a production storefront, scoped like a focused demo"
              description="The experience demonstrates storefront structure without pretending to include fulfillment, accounts, checkout, or payment flows."
            />
          </ScrollReveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {aboutProcessSteps.map((item, index) => (
              <ScrollReveal
                key={item.step}
                variant="slide-up"
                delay={index * 100}
                duration={700}
              >
                <div className="rounded-md border bg-background p-6 h-full">
                  <p className="text-sm font-semibold text-accent-strong">{item.step}</p>
                  <h2 className="mt-5 text-xl font-semibold">{item.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.copy}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <BrandValues />
    </>
  )
}
