import dynamic from 'next/dynamic'

import { Container } from '@/components/common/container'
import { SectionHeading } from '@/components/common/section-heading'
import { ProductGridSkeleton } from '@/components/product/product-grid-skeleton'
import { getAllProducts, getBrands, getCategories } from '@/services/product-service'

const ProductFilters = dynamic(() =>
  import('@/components/product/product-filters').then((mod) => mod.ProductFilters),
  {
    loading: () => <ProductGridSkeleton />,
  },
)

export function ProductsPage() {
  return (
    <section className="bg-[radial-gradient(circle_at_top_left,color-mix(in_oklch,var(--accent)_44%,transparent),transparent_32%),linear-gradient(180deg,var(--background),color-mix(in_oklch,var(--muted)_65%,var(--background)))] py-14 sm:py-20">
      <Container>
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.85fr_1fr] lg:items-end">
          <SectionHeading
            eyebrow="Product studio"
            title="Browse a richer catalog with advanced filters"
            description="Category, brand, search, price, rating, stock, sale badges, and sorting all run from structured mock data that can later be replaced by an API."
          />
          <div className="grid grid-cols-3 gap-3 rounded-md border bg-background/78 p-3 shadow-sm backdrop-blur">
            <div className="rounded-md bg-card p-4">
              <p className="text-2xl font-semibold">{getAllProducts().length}</p>
              <p className="text-xs text-muted-foreground">Products</p>
            </div>
            <div className="rounded-md bg-card p-4">
              <p className="text-2xl font-semibold">{getCategories().length}</p>
              <p className="text-xs text-muted-foreground">Categories</p>
            </div>
            <div className="rounded-md bg-card p-4">
              <p className="text-2xl font-semibold">{getBrands().length}</p>
              <p className="text-xs text-muted-foreground">Brands</p>
            </div>
          </div>
        </div>
        <div className="mt-12">
          <ProductFilters
            products={getAllProducts()}
            categories={getCategories()}
            brands={getBrands()}
          />
        </div>
      </Container>
    </section>
  )
}
