import { ProductCard } from '@/components/product/product-card'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import type { Product } from '@/types/product'

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product, index) => (
        <ScrollReveal
          key={product.id}
          variant="slide-up"
          delay={(index % 4) * 60}
          duration={600}
        >
          <ProductCard product={product} priority={index < 4} />
        </ScrollReveal>
      ))}
    </div>
  )
}
