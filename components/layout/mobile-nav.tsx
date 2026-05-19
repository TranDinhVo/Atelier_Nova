'use client'

import Link from 'next/link'
import { Menu } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Logo } from '@/components/common/logo'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { siteConfig } from '@/lib/site-config'

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[86vw]">
        <SheetHeader className="flex flex-row items-center gap-2.5 mb-6 text-left">
          <Logo className="h-6 w-6 text-foreground" />
          <SheetTitle className="text-lg font-semibold tracking-tight">{siteConfig.name}</SheetTitle>
        </SheetHeader>
        <nav className="grid gap-2 px-4">
          {siteConfig.nav.map((item) => (
            <SheetClose asChild key={item.href}>
              <Link
                href={item.href}
                className="rounded-md px-3 py-3 text-base font-medium transition-colors hover:bg-muted"
              >
                {item.label}
              </Link>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
