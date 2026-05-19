import { BrandValues } from '@/components/sections/brand-values'
import { CategoryStrip } from '@/components/sections/category-strip'
import { EditorialBanner } from '@/components/sections/editorial-banner'
import { FeaturedProducts } from '@/components/sections/featured-products'
import { HeroSection } from '@/components/sections/hero-section'
import { getFeaturedProducts } from '@/services/product-service'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts products={getFeaturedProducts()} />
      <CategoryStrip />
      <EditorialBanner />
      <BrandValues />
    </>
  )
}
