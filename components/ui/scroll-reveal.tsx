'use client'

import React, { useEffect, useRef, useState } from 'react'

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  variant?: 'fade-in' | 'slide-up' | 'slide-down' | 'slide-left' | 'slide-right' | 'zoom-in'
  duration?: number // in ms
  delay?: number // in ms
  threshold?: number // 0 to 1
  once?: boolean
}

export function ScrollReveal({
  children,
  className = '',
  variant = 'slide-up',
  duration = 750,
  delay = 0,
  threshold = 0.05,
  once = true,
}: ScrollRevealProps) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true)
          if (once && ref.current) {
            observer.unobserve(ref.current)
          }
        } else if (!once) {
          setIsIntersecting(false)
        }
      },
      { threshold }
    )

    const currentRef = ref.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
      observer.disconnect()
    }
  }, [threshold, once])

  const getVariantStyles = () => {
    switch (variant) {
      case 'fade-in':
        return isIntersecting
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-0 scale-100'
      case 'slide-up':
        return isIntersecting
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-8 scale-100'
      case 'slide-down':
        return isIntersecting
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 -translate-y-8 scale-100'
      case 'slide-left':
        return isIntersecting
          ? 'opacity-100 translate-x-0 scale-100'
          : 'opacity-0 translate-x-8 scale-100'
      case 'slide-right':
        return isIntersecting
          ? 'opacity-100 translate-x-0 scale-100'
          : 'opacity-0 -translate-x-8 scale-100'
      case 'zoom-in':
        return isIntersecting
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-0 scale-95'
      default:
        return ''
    }
  }

  return (
    <div
      ref={ref}
      className={`transition-all cubic-bezier(0.16, 1, 0.3, 1) duration-750 ease-out ${getVariantStyles()} ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  )
}
