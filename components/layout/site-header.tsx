'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import Image from 'next/image'
import { Search, ShoppingBag, Plus, Minus, Trash2, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Container } from '@/components/common/container'
import { Logo } from '@/components/common/logo'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { siteConfig } from '@/lib/site-config'
import { useCart } from '@/context/cart-context'
import { useToast } from '@/hooks/use-toast'
import type { Product, ProductWithRelations } from '@/types/product'

function hasRelations(product: Product): product is ProductWithRelations {
  return 'categoryInfo' in product && 'brandInfo' in product
}

const MobileNav = dynamic(() =>
  import('@/components/layout/mobile-nav').then((mod) => mod.MobileNav),
)

export function SiteHeader() {
  const { cart, removeFromCart, updateQuantity, cartCount, cartTotal, clearCart } = useCart()
  const { toast } = useToast()

  const handleCheckout = () => {
    toast({
      title: 'Checkout Demo',
      description: `Thank you for trying out Atelier Nova! Checkout functions are simulated. Your cart total is $${cartTotal.toFixed(2)}.`,
    })
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/88 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight hover:opacity-90 transition-opacity">
          <Logo className="h-6 w-6 text-foreground" />
          <span>{siteConfig.name}</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Search showcase">
            <Search />
          </Button>

          {/* Cart Sheet Drawer */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative" aria-label={`Open cart with ${cartCount} items`}>
                <ShoppingBag />
                {cartCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-foreground text-[9px] font-bold text-background animate-in zoom-in-50">
                    {cartCount}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-full flex-col sm:max-w-md border-l">
              <SheetHeader className="flex flex-row items-center justify-between border-b pb-4">
                <SheetTitle className="text-lg font-semibold tracking-tight">
                  Shopping Bag ({cartCount})
                </SheetTitle>
              </SheetHeader>

              {cart.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center p-8 text-center text-muted-foreground">
                  <ShoppingBag className="size-12 opacity-30 mb-4" />
                  <p className="text-base font-semibold">Your bag is empty</p>
                  <p className="text-sm text-muted-foreground/80 mt-1">Add items from the catalog to get started.</p>
                  <SheetClose asChild>
                    <Button asChild className="mt-6 font-semibold">
                      <Link href="/products">Browse products</Link>
                    </Button>
                  </SheetClose>
                </div>
              ) : (
                <>
                  <ScrollArea className="flex-1 -mx-6 px-6">
                    <div className="divide-y divide-border/60 py-2">
                      {cart.map((item) => {
                        const productImg = item.product.image ?? item.product.images?.[0]
                        const brandName = hasRelations(item.product) ? item.product.brandInfo.name : item.product.brand
                        return (
                          <div key={item.id} className="flex gap-4 py-4.5">
                            <div className="relative aspect-[4/5] w-16 overflow-hidden rounded-md border bg-muted shrink-0">
                              {productImg && (
                                <Image
                                  src={productImg}
                                  alt={item.product.name}
                                  fill
                                  sizes="64px"
                                  className="object-cover"
                                />
                              )}
                            </div>
                            <div className="flex flex-1 flex-col justify-between">
                              <div>
                                <div className="flex justify-between gap-2">
                                  <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-wider text-accent-strong">
                                      {brandName}
                                    </p>
                                    <h4 className="text-sm font-semibold leading-snug mt-0.5 line-clamp-1">
                                      <Link href={`/products/${item.product.slug}`} className="hover:underline">
                                        {item.product.name}
                                      </Link>
                                    </h4>
                                    {(item.selectedColor || item.selectedSize) && (
                                      <p className="text-[10px] text-muted-foreground mt-0.5">
                                        {[
                                          item.selectedColor && `Color: ${item.selectedColor}`,
                                          item.selectedSize && `Size: ${item.selectedSize}`,
                                        ]
                                          .filter(Boolean)
                                          .join(' / ')}
                                      </p>
                                    )}
                                  </div>
                                  <span className="text-sm font-semibold">${item.product.price}</span>
                                </div>
                              </div>
                              <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center rounded-md border bg-background/50">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="size-7 rounded-none"
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    aria-label="Decrease quantity"
                                  >
                                    <Minus className="size-3" />
                                  </Button>
                                  <span className="w-8 text-center text-xs font-semibold select-none">
                                    {item.quantity}
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="size-7 rounded-none"
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    aria-label="Increase quantity"
                                  >
                                    <Plus className="size-3" />
                                  </Button>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="size-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                                  onClick={() => removeFromCart(item.id)}
                                  aria-label="Remove item"
                                >
                                  <Trash2 className="size-3.5" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </ScrollArea>

                  <div className="border-t pt-4 mt-auto space-y-4">
                    <div className="flex justify-between text-base font-semibold">
                      <span>Subtotal</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-normal">
                      Shipping and taxes will be calculated at checkout.
                    </p>
                    <div className="grid gap-2">
                      <Button size="lg" className="w-full font-semibold shadow" onClick={handleCheckout}>
                        Proceed to Checkout
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                        onClick={clearCart}
                      >
                        Clear bag
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </SheetContent>
          </Sheet>

          <MobileNav />
        </div>
      </Container>
    </header>
  )
}
