import { brands } from '@/data/brands'
import { categories } from '@/data/categories'
import { products } from '@/data/products'
import type { Brand, Category, Product, ProductWithRelations } from '@/types/product'

const categoryMap = new Map(categories.map((category) => [category.id, category]))
const brandMap = new Map(brands.map((brand) => [brand.id, brand]))

function resolveProduct(product: Product): ProductWithRelations {
  const categoryInfo = categoryMap.get(product.category)
  const brandInfo = brandMap.get(product.brand)

  if (!categoryInfo || !brandInfo) {
    throw new Error(`Missing category or brand relation for product ${product.id}`)
  }

  return {
    ...product,
    categoryInfo,
    brandInfo,
    image: product.image ?? product.images[0],
  }
}

export function getAllProducts(): ProductWithRelations[] {
  return products.map(resolveProduct)
}

export function getFeaturedProducts(): ProductWithRelations[] {
  return getAllProducts().filter((product) => product.featured || product.bestSeller)
}

export function getProductBySlug(slug: string): ProductWithRelations | undefined {
  const product = products.find((item) => item.slug === slug)
  return product ? resolveProduct(product) : undefined
}

export function getRelatedProducts(product: Product): ProductWithRelations[] {
  return getAllProducts()
    .filter((item) => item.slug !== product.slug)
    .sort((a, b) => {
      const categoryScore = Number(b.category === product.category) - Number(a.category === product.category)
      if (categoryScore !== 0) return categoryScore
      return b.rating - a.rating
    })
    .slice(0, 3)
}

export function getCategories(): Category[] {
  return categories
}

export function getBrands(): Brand[] {
  return brands
}
