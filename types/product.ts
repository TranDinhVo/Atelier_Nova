export type Category = {
  id: string
  name: string
  slug: string
  description: string
}

export type Brand = {
  id: string
  name: string
  slug: string
  description: string
  country: string
}

export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock'

export type Product = {
  id: string
  slug: string
  name: string
  category: string
  brand: string
  description: string
  price: number
  oldPrice?: number
  discount?: number
  rating: number
  reviews: number
  stockStatus: StockStatus
  images: string[]
  image?: string
  colors: string[]
  sizes?: string[]
  materials: string[]
  tags: string[]
  featured?: boolean
  isNew?: boolean
  bestSeller?: boolean
  createdAt: string
}

export type ProductWithRelations = Product & {
  categoryInfo: Category
  brandInfo: Brand
}
