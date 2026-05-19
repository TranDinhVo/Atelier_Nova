import type { Metadata } from 'next'

import { ProductsPage as ProductsFeaturePage } from '@/features/products/products-page'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Products',
  description: 'Browse the Atelier Nova frontend showcase catalog.',
  path: '/products',
})

export default function ProductsPage() {
  return <ProductsFeaturePage />
}
