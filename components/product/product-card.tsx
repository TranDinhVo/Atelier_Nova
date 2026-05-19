'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Star, Plus } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Product, ProductWithRelations } from '@/types/product'
import { useCart } from '@/context/cart-context'
import { useToast } from '@/hooks/use-toast'

function hasRelations(product: Product): product is ProductWithRelations {
  return 'categoryInfo' in product && 'brandInfo' in product
}

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { addToCart } = useCart()
  const { toast } = useToast()

  const categoryName = hasRelations(product) ? product.categoryInfo.name : product.category
  const brandName = hasRelations(product) ? product.brandInfo.name : product.brand
  const image = product.image ?? product.images[0]

  const handleAddToCart = () => {
    addToCart(product, 1)
    toast({
      title: 'Added to bag',
      description: `1x ${product.name} added to your shopping bag.`,
    })
  }

  return (
    <article className="group relative flex flex-col justify-between h-full overflow-hidden rounded-md border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/products/${product.slug}`} className="block overflow-hidden bg-muted">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={image}
            alt={product.name}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            {product.discount ? <Badge className="bg-red-600 text-white hover:bg-red-600">Sale</Badge> : null}
            {product.isNew ? <Badge className="bg-white text-ink hover:bg-white">New</Badge> : null}
            {product.bestSeller ? (
              <Badge variant="secondary" className="bg-white/85 text-ink backdrop-blur">
                Best Seller
              </Badge>
            ) : null}
          </div>
          <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink opacity-0 shadow-sm backdrop-blur transition duration-300 group-hover:opacity-100">
            View details
          </div>
        </div>
      </Link>

      {/* Quick Add to Bag Button */}
      <Button
        size="icon"
        variant="secondary"
        className="absolute bottom-[114px] right-3 rounded-full size-8 opacity-0 shadow-md backdrop-blur transition duration-300 group-hover:opacity-100 bg-white/95 text-ink hover:bg-white hover:scale-105 z-10"
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          handleAddToCart()
        }}
        disabled={product.stockStatus === 'out-of-stock'}
        aria-label="Add to bag"
      >
        <Plus className="size-4" />
      </Button>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <Link href={`/products/${product.slug}`} className="block">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent-strong">
                {brandName}
              </p>
              <h3 className="mt-2 font-semibold leading-tight line-clamp-1">{product.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{categoryName}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-semibold">${product.price}</p>
              {product.oldPrice ? (
                <p className="text-xs text-muted-foreground line-through">${product.oldPrice}</p>
              ) : null}
            </div>
          </div>
        </Link>
        <div className="mt-4 flex items-center justify-between gap-3 text-sm">
          <span className="inline-flex items-center gap-1 font-medium">
            <Star className="size-4 fill-accent-strong text-accent-strong" />
            {product.rating}
            <span className="text-muted-foreground">({product.reviews})</span>
          </span>
          <span className="text-xs capitalize text-muted-foreground">
            {product.stockStatus.replaceAll('-', ' ')}
          </span>
        </div>
      </div>
    </article>
  )
}
