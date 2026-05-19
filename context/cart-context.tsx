'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import type { Product } from '@/types/product'

export interface CartItem {
  id: string // unique item variation id: product.id + '-' + color + '-' + size
  product: Product
  quantity: number
  selectedColor?: string
  selectedSize?: string
}

interface CartContextType {
  cart: CartItem[]
  addToCart: (product: Product, quantity?: number, color?: string, size?: string) => void
  removeFromCart: (cartItemId: string) => void
  updateQuantity: (cartItemId: string, quantity: number) => void
  clearCart: () => void
  cartCount: number
  cartTotal: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isInitialized, setIsInitialized] = useState(false)

  // Load cart from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('atelier_nova_cart')
      if (savedCart) {
        setCart(JSON.parse(savedCart))
      }
    } catch (e) {
      console.error('Error loading cart from localStorage:', e)
    }
    setIsInitialized(true)
  }, [])

  // Save cart to localStorage
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('atelier_nova_cart', JSON.stringify(cart))
    }
  }, [cart, isInitialized])

  const addToCart = (product: Product, quantity = 1, color?: string, size?: string) => {
    const activeColor = color || product.colors[0] || ''
    const activeSize = size || product.sizes?.[0] || ''
    const cartItemId = `${product.id}-${activeColor}-${activeSize}`

    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === cartItemId)
      if (existingItem) {
        return currentCart.map((item) =>
          item.id === cartItemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [
        ...currentCart,
        {
          id: cartItemId,
          product,
          quantity,
          selectedColor: activeColor,
          selectedSize: activeSize,
        },
      ]
    })
  }

  const removeFromCart = (cartItemId: string) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== cartItemId))
  }

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId)
      return
    }
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === cartItemId ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => {
    setCart([])
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
