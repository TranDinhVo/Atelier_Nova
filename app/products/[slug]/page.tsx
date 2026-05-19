import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ProductDetailPage as ProductDetailFeaturePage } from '@/features/products/product-detail-page'
import { createPageMetadata } from '@/lib/seo'
import { getAllProducts, getProductBySlug, getRelatedProducts } from '@/services/product-service'

type ProductPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    return { title: 'Product not found' }
  }

  return createPageMetadata({
    title: product.name,
    description: product.description,
    path: `/products/${product.slug}`,
    image: product.images[0],
  })
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const related = getRelatedProducts(product)

  return <ProductDetailFeaturePage product={product} related={related} />
}
