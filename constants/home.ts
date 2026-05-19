import { Leaf, PackageCheck, Sparkles, Timer } from 'lucide-react'

export const homeCategories = [
  {
    name: 'Apparel',
    image:
      'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Home',
    image:
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Accessories',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85',
  },
]

export const brandValues = [
  {
    title: 'Considered materials',
    icon: Leaf,
    copy: 'Natural, recycled, and long-wearing material choices.',
  },
  {
    title: 'Premium presentation',
    icon: Sparkles,
    copy: 'Editorial layouts that make the catalog feel elevated.',
  },
  {
    title: 'Frontend only',
    icon: PackageCheck,
    copy: 'No checkout, auth, payment, or backend business logic.',
  },
  {
    title: 'Fast by default',
    icon: Timer,
    copy: 'Static pages, lazy components, and optimized images.',
  },
]
