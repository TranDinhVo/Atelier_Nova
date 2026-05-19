'use client'

import { useState } from 'react'
import Image from 'next/image'

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(images[0])

  return (
    <div className="grid gap-4">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
        <Image
          src={active}
          alt={name}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setActive(image)}
            className="relative aspect-square overflow-hidden rounded-md border transition hover:opacity-80 data-[active=true]:border-foreground"
            data-active={active === image}
            aria-label={`View ${name} image ${index + 1}`}
          >
            <Image src={image} alt="" fill sizes="120px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}
