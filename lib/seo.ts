import type { Metadata } from 'next'

import { siteConfig } from '@/lib/site-config'
import type { Product } from '@/types/product'

export function createPageMetadata({
  title,
  description,
  path = '/',
  image,
}: {
  title: string
  description: string
  path?: string
  image?: string
}): Metadata {
  const url = new URL(path, siteConfig.url).toString()

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      siteName: siteConfig.name,
      images: image ? [{ url: image, alt: title }] : undefined,
    },
  }
}

export function createProductJsonLd(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.description,
    brand: { '@type': 'Brand', name: siteConfig.name },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
  }
}
