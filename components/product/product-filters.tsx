'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from 'lucide-react'

import { ProductGrid } from '@/components/product/product-grid'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Brand, Category, Product, ProductWithRelations } from '@/types/product'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price low to high' },
  { value: 'price-desc', label: 'Price high to low' },
  { value: 'rating', label: 'Top rated' },
  { value: 'newest', label: 'Newest' },
  { value: 'discount', label: 'Biggest discount' },
]

const ITEMS_PER_PAGE = 12

function hasRelations(product: Product): product is ProductWithRelations {
  return 'categoryInfo' in product && 'brandInfo' in product
}

function FilterPanel({
  categories = [],
  brands = [],
  selectedCategories = [],
  selectedBrands = [],
  maxPrice = 400,
  onToggleCategory,
  onToggleBrand,
  onMaxPriceChange,
  onClear,
}: {
  categories?: Category[]
  brands?: Brand[]
  selectedCategories?: string[]
  selectedBrands?: string[]
  maxPrice?: number
  onToggleCategory: (category: string) => void
  onToggleBrand: (brand: string) => void
  onMaxPriceChange: (price: number) => void
  onClear: () => void
}) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">Filters</p>
        <Button type="button" variant="ghost" size="sm" onClick={onClear} className="hover:bg-destructive/10 hover:text-destructive transition-colors duration-200">
          <X className="mr-1 size-4" />
          Clear
        </Button>
      </div>

      <div>
        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider text-[11px]">Category</p>
        <div className="mt-4 grid gap-3">
          {(categories || []).map((category) => (
            <label key={category.id} className="flex cursor-pointer items-center gap-3 text-sm select-none hover:text-foreground/80 transition-colors duration-150">
              <Checkbox
                checked={(selectedCategories || []).includes(category.id)}
                onCheckedChange={() => onToggleCategory(category.id)}
              />
              <span className="font-medium text-foreground/90">{category.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider text-[11px]">Brand</p>
        <div className="mt-4 grid gap-3">
          {(brands || []).map((brand) => (
            <label key={brand.id} className="flex cursor-pointer items-center gap-3 text-sm select-none hover:text-foreground/80 transition-colors duration-150">
              <Checkbox
                checked={(selectedBrands || []).includes(brand.id)}
                onCheckedChange={() => onToggleBrand(brand.id)}
              />
              <span className="font-medium text-foreground/90">{brand.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="grid gap-3">
        <div className="flex items-center justify-between">
          <Label htmlFor="max-price" className="text-sm font-semibold text-muted-foreground uppercase tracking-wider text-[11px]">Max price</Label>
          <span className="text-sm font-semibold text-foreground/90">${maxPrice}</span>
        </div>
        <input
          id="max-price"
          type="range"
          min="40"
          max="400"
          step="10"
          value={maxPrice}
          onChange={(event) => onMaxPriceChange(Number(event.target.value))}
          className="w-full h-1 bg-muted rounded-lg appearance-none cursor-pointer accent-foreground"
        />
      </div>
    </div>
  )
}

export function ProductFilters({
  products = [],
  categories = [],
  brands = [],
}: {
  products?: Product[]
  categories?: Category[]
  brands?: Brand[]
}) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [maxPrice, setMaxPrice] = useState(400)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [currentPage, setCurrentPage] = useState(1)

  // Reset current page when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategories, selectedBrands, maxPrice, query, sort])

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    const visible = (products || []).filter((product) => {
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(product.category)
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand)
      const matchesPrice = product.price <= maxPrice
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [
          product.name,
          product.description,
          product.category,
          product.brand,
          hasRelations(product) ? product.categoryInfo?.name : '',
          hasRelations(product) ? product.brandInfo?.name : '',
          ...(product.tags || []),
        ]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery)

      return matchesCategory && matchesBrand && matchesPrice && matchesQuery
    })

    return [...visible].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'rating') return b.rating - a.rating
      if (sort === 'newest') return Date.parse(b.createdAt) - Date.parse(a.createdAt)
      if (sort === 'discount') return (b.discount ?? 0) - (a.discount ?? 0)
      return (
        Number(Boolean(b.featured || b.bestSeller)) -
        Number(Boolean(a.featured || a.bestSeller))
      )
    })
  }, [products, selectedCategories, selectedBrands, maxPrice, query, sort])

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [filteredProducts, currentPage])

  const activeFilterCount = useMemo(() => {
    return selectedCategories.length + selectedBrands.length + (maxPrice < 400 ? 1 : 0)
  }, [selectedCategories, selectedBrands, maxPrice])

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page)
    const element = document.getElementById('product-list-top')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  const toggleCategory = useCallback((category: string) => {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category],
    )
  }, [])

  const toggleBrand = useCallback((brand: string) => {
    setSelectedBrands((current) =>
      current.includes(brand) ? current.filter((item) => item !== brand) : [...current, brand],
    )
  }, [])

  const clearFilters = useCallback(() => {
    setSelectedCategories([])
    setSelectedBrands([])
    setMaxPrice(400)
    setQuery('')
    setSort('featured')
  }, [])

  const filterPanel = (
    <FilterPanel
      categories={categories}
      brands={brands}
      selectedCategories={selectedCategories}
      selectedBrands={selectedBrands}
      maxPrice={maxPrice}
      onToggleCategory={toggleCategory}
      onToggleBrand={toggleBrand}
      onMaxPriceChange={setMaxPrice}
      onClear={clearFilters}
    />
  )

  return (
    <div className="w-full">
      {/* Target element for scrolling to top of product list */}
      <div id="product-list-top" className="scroll-mt-24" />

      <div>
        <div className="mb-6 grid gap-4 rounded-xl border bg-card/60 p-4 shadow-sm backdrop-blur-md md:grid-cols-[1fr_auto_auto] md:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products, tags, brands..."
              className="pl-9 bg-background/50 focus-visible:ring-foreground"
            />
          </div>

          <div className="flex gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2 relative bg-background/50 hover:bg-background transition-colors duration-200">
                  <SlidersHorizontal className="size-4" />
                  <span>Filters</span>
                  {activeFilterCount > 0 && (
                    <span className="flex size-5 items-center justify-center rounded-full bg-foreground text-[10px] font-bold text-background animate-in zoom-in-50">
                      {activeFilterCount}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="overflow-y-auto w-[300px] border-r p-6">
                <SheetHeader className="mb-6 p-0">
                  <SheetTitle className="text-left font-semibold text-lg tracking-tight">Filter products</SheetTitle>
                </SheetHeader>
                <div className="pb-6">{filterPanel}</div>
              </SheetContent>
            </Sheet>

            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="w-full md:w-[190px] bg-background/50 focus:ring-foreground">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 px-1">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{paginatedProducts.length}</span>{' '}
            of {filteredProducts.length} products
          </p>
          <div className="flex flex-wrap gap-2">
            {selectedCategories.length + selectedBrands.length > 0 || query || maxPrice < 400 ? (
              <Button type="button" variant="ghost" size="sm" onClick={clearFilters} className="text-xs hover:bg-muted font-medium transition-colors">
                Reset search and filters
              </Button>
            ) : null}
          </div>
        </div>

        {/* Product Grid section with smooth fade transition */}
        <div className="transition-all duration-300 min-h-[400px]">
          {paginatedProducts.length ? (
            <ProductGrid products={paginatedProducts} />
          ) : (
            <div className="rounded-xl border border-dashed bg-card/40 p-16 text-center text-muted-foreground backdrop-blur-sm">
              <SlidersHorizontal className="mx-auto size-8 mb-4 text-muted-foreground/60" />
              <p className="text-base font-medium">No products match these filters.</p>
              <p className="text-sm text-muted-foreground/80 mt-1">Try modifying your query or clearing some filters.</p>
            </div>
          )}
        </div>

        {/* Pagination Section */}
        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-1 border-t border-border/60 pt-8">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="size-9 rounded-lg transition-colors"
            >
              <ChevronLeft className="size-4" />
              <span className="sr-only">Previous Page</span>
            </Button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              const isActive = currentPage === page
              return (
                <Button
                  key={page}
                  variant={isActive ? 'default' : 'ghost'}
                  onClick={() => handlePageChange(page)}
                  className={`size-9 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-foreground text-background hover:bg-foreground/90 shadow-sm scale-105'
                      : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {page}
                </Button>
              )
            })}

            <Button
              variant="ghost"
              size="icon"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="size-9 rounded-lg transition-colors"
            >
              <ChevronRight className="size-4" />
              <span className="sr-only">Next Page</span>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

