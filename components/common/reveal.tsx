'use client'

import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export function Reveal({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'animate-in fade-in-0 slide-in-from-bottom-4 duration-700 motion-reduce:animate-none',
        className,
      )}
    >
      {children}
    </div>
  )
}
