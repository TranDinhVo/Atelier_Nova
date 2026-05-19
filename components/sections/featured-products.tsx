import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Container } from '@/components/common/container'
import { SectionHeading } from '@/components/common/section-heading'
import { ProductCard } from '@/components/product/product-card'
import { Button } from '@/components/ui/button'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import type { Product } from '@/types/product'

export function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <ScrollReveal variant="fade-in" duration={850}>
          <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Curated edit"
              title="Featured products"
              description="Balanced silhouettes, honest materials, and tactile details across apparel, home, and accessories."
            />
            <Button asChild variant="outline">
              <Link href="/products">
                View all
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((product, index) => (
            <ScrollReveal
              key={product.id}
              variant="slide-up"
              delay={index * 100}
              duration={700}
            >
              <ProductCard product={product} priority={index < 2} />
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
