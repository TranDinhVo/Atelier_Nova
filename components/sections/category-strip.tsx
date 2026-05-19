import Image from 'next/image'
import Link from 'next/link'

import { Container } from '@/components/common/container'
import { SectionHeading } from '@/components/common/section-heading'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { homeCategories } from '@/constants/home'

export function CategoryStrip() {
  return (
    <section className="bg-muted/60 py-20">
      <Container>
        <ScrollReveal variant="fade-in" duration={800}>
          <SectionHeading
            eyebrow="Shop by mood"
            title="A compact catalog with room to scale"
            description="Each category is structured for reusable product cards, static data now, and API-backed data later."
          />
        </ScrollReveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {homeCategories.map((category, index) => (
            <ScrollReveal
              key={category.name}
              variant="slide-up"
              delay={index * 120}
              duration={650}
            >
              <Link
                href="/products"
                className="group relative aspect-[4/5] overflow-hidden rounded-md bg-ink block"
              >
                <Image
                  src={category.image}
                  alt={`${category.name} category`}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover opacity-82 transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/58 to-transparent" />
                <p className="absolute bottom-5 left-5 text-2xl font-semibold text-white">
                  {category.name}
                </p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
