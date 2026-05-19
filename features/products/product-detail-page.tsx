'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, Heart, Star, Plus, Minus } from 'lucide-react'

import { Container } from '@/components/common/container'
import { ProductCard } from '@/components/product/product-card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { createProductJsonLd } from '@/lib/seo'
import type { ProductWithRelations } from '@/types/product'
import { useCart } from '@/context/cart-context'
import { useToast } from '@/hooks/use-toast'

const ProductGallery = dynamic(() =>
  import('@/components/product/product-gallery').then((mod) => mod.ProductGallery),
)

export function ProductDetailPage({
  product,
  related,
}: {
  product: ProductWithRelations
  related: ProductWithRelations[]
}) {
  return (
    <article className="py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(createProductJsonLd(product)) }}
      />
      <Container>
        <Button asChild variant="ghost" className="mb-8 px-0">
          <Link href="/products">
            <ArrowLeft />
            Back to products
          </Link>
        </Button>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <ProductGallery images={product.images} name={product.name} />
          <ProductSummary product={product} />
        </div>
        <RelatedProducts products={related} />
      </Container>
    </article>
  )
}

function ProductSummary({ product }: { product: ProductWithRelations }) {
  const { addToCart } = useCart()
  const { toast } = useToast()
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '')
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '')

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize)
    toast({
      title: 'Added to bag',
      description: `${quantity}x ${product.name} (${selectedColor}${selectedSize ? `, Size ${selectedSize}` : ''}) added to your shopping bag.`,
    })
  }

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted)
    toast({
      title: isWishlisted ? 'Removed from saved items' : 'Saved to items',
      description: isWishlisted 
        ? `${product.name} removed from your saved items.` 
        : `${product.name} saved to your items.`,
    })
  }

  return (
    <div className="lg:sticky lg:top-24 lg:self-start">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent-strong">
        {product.brandInfo.name} / {product.categoryInfo.name}
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {product.name}
      </h1>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <p className="text-2xl font-semibold">${product.price}</p>
        {product.oldPrice ? (
          <p className="text-lg text-muted-foreground line-through">${product.oldPrice}</p>
        ) : null}
        {product.discount ? (
          <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">
            {product.discount}% off
          </span>
        ) : null}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
        <span className="inline-flex items-center gap-1 font-medium">
          <Star className="size-4 fill-accent-strong text-accent-strong" />
          {product.rating}
          <span className="text-muted-foreground">({product.reviews} reviews)</span>
        </span>
        <span className="capitalize text-muted-foreground">
          {product.stockStatus.replaceAll('-', ' ')}
        </span>
      </div>
      <p className="mt-6 text-base leading-8 text-muted-foreground">{product.description}</p>

      <div className="mt-8">
        <div className="flex justify-between items-center">
          <p className="text-sm font-semibold">Colors</p>
          <span className="text-xs text-muted-foreground font-medium">{selectedColor}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.colors.map((color) => {
            const isSelected = selectedColor === color
            return (
              <button
                key={color}
                type="button"
                className={`rounded-full border px-4.5 py-1.5 text-sm font-medium transition duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-foreground text-background border-foreground shadow-sm'
                    : 'bg-background text-foreground hover:bg-muted/50 border-input'
                }`}
                onClick={() => setSelectedColor(color)}
              >
                {color}
              </button>
            )
          })}
        </div>
      </div>

      {product.sizes?.length ? (
        <div className="mt-8">
          <div className="flex justify-between items-center">
            <p className="text-sm font-semibold">Sizes</p>
            <span className="text-xs text-muted-foreground font-medium">{selectedSize}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((size) => {
              const isSelected = selectedSize === size
              return (
                <button
                  key={size}
                  type="button"
                  className={`rounded-md border px-4 py-1.5 text-sm font-medium transition duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-foreground text-background border-foreground shadow-sm'
                      : 'bg-background text-foreground hover:bg-muted/50 border-input'
                  }`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}

      <div className="mt-8 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Quantity Selector */}
          <div className="flex items-center justify-between rounded-md border bg-background/50 h-11 w-full sm:w-32">
            <Button
              variant="ghost"
              size="icon"
              className="size-10 rounded-none shrink-0"
              disabled={product.stockStatus === 'out-of-stock'}
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
            >
              <Minus className="size-4" />
            </Button>
            <span className="w-12 text-center text-sm font-semibold select-none">
              {quantity}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="size-10 rounded-none shrink-0"
              disabled={product.stockStatus === 'out-of-stock'}
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
            >
              <Plus className="size-4" />
            </Button>
          </div>

          {/* Add to Bag Button */}
          <Button
            size="lg"
            className="flex-1 font-semibold h-11"
            disabled={product.stockStatus === 'out-of-stock'}
            onClick={handleAddToCart}
          >
            {product.stockStatus === 'out-of-stock' ? 'Out of Stock' : 'Add to Bag'}
          </Button>

          {/* Save Item (Wishlist) */}
          <Button
            variant="outline"
            size="icon"
            className="size-11 shrink-0"
            onClick={handleWishlist}
            aria-label="Save item"
          >
            <Heart className={isWishlisted ? 'fill-red-600 text-red-600' : ''} />
          </Button>
        </div>

        <Button asChild size="lg" variant="outline" className="w-full h-11">
          <Link href="/contact">Ask a question</Link>
        </Button>
      </div>

      <Separator className="my-8" />

      <div className="grid gap-6 text-sm">
        <div>
          <h2 className="font-semibold">Materials</h2>
          <p className="mt-2 text-muted-foreground">{product.materials.join(', ')}</p>
        </div>
        <div>
          <h2 className="font-semibold">Showcase note</h2>
          <p className="mt-2 leading-6 text-muted-foreground">
            This page demonstrates product storytelling, SEO metadata, structured data,
            optimized imagery, and reusable detail-page components only.
          </p>
        </div>
      </div>
    </div>
  )
}

function RelatedProducts({ products }: { products: ProductWithRelations[] }) {
  return (
    <section className="mt-20">
      <div className="mb-8 flex items-end justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">Related products</h2>
        <Link href="/products" className="text-sm font-medium text-muted-foreground hover:text-foreground">
          View catalog
        </Link>
      </div>
      <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  )
}
