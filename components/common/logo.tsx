import React from 'react'
import Image from 'next/image'

export function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <div className={`relative ${className} shrink-0 overflow-hidden`}>
      <Image
        src="/logo.webp"
        alt="Atelier Nova Logo"
        fill
        sizes="120px"
        className="object-contain"
        priority
      />
    </div>
  )
}
