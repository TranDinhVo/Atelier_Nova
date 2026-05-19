import { Mail, MapPin, MessageCircle } from 'lucide-react'

export const contactMethods = [
  { icon: Mail, title: 'Email', copy: 'hello@atelier-nova.example' },
  { icon: MessageCircle, title: 'Response', copy: 'Frontend demo confirmation only' },
  { icon: MapPin, title: 'Studio', copy: 'Design district concept location' },
]

export const contactFaqs = [
  {
    value: 'checkout',
    question: 'Does this include checkout?',
    answer:
      'No. Checkout, payment, authentication, and backend business logic are intentionally excluded.',
  },
  {
    value: 'data',
    question: 'Where does product data come from?',
    answer:
      'Products use static mock data, which can later be replaced by a CMS or API without changing the page structure.',
  },
  {
    value: 'performance',
    question: 'How is performance handled?',
    answer:
      'Pages use static rendering, dynamic imports for interactive pieces, optimized images, and scoped client components.',
  },
]
