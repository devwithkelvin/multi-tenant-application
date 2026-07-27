
//for maintaining the addtocart, cart sub totals for maintainbility
"use client"
import { toast } from "sonner"
import React, { createContext, useContext, useState, useEffect } from "react"
import { Product } from "@/types/mainTypes"

export interface CartItem {
  product: Product
  quantity: number
}

interface CartContextType {
  cart: CartItem[]
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: string | number) => void
  updateQuantity: (productId: string | number, delta: number) => void
  clearCart: () => void
  totalItems: number
  subtotal: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])

  // Load cart from LocalStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("uzabuy_cart")
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart))
      } catch (error) {
        console.error("Failed to parse cart memory:", error)
      }
    }
  }, [])

  // Sync cart state to LocalStorage on updates
  useEffect(() => {
    localStorage.setItem("uzabuy_cart", JSON.stringify(cart))
  }, [cart])

  // Global Function: Add item or increment existing quantity
  const addToCart = (product: Product, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => String(item.product.productId) === String(product.productId)
      )

      if (existingIndex > -1) {
        const updated = [...prevCart]
        updated[existingIndex].quantity += quantity
        return updated
      }
toast.success(product.name+" added to cart successfully")
      return [...prevCart, { product, quantity }]
    })
  }

  // Global Function: Remove specific item
  const removeFromCart = (productId: string | number) => {
    setCart((prevCart) =>
      prevCart.filter((item) => String(item.product.productId) !== String(productId))
    )
  }

  // Global Function: Increment / Decrement quantity
  const updateQuantity = (productId: string | number, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (String(item.product.productId) === String(productId)) {
            const newQty = item.quantity + delta
            return newQty > 0 ? { ...item, quantity: newQty } : null
          }
          return item
        })
        .filter((item): item is CartItem => item !== null)
    )
  }

  // Global Function: Clear whole cart
  const clearCart = () => setCart([])

  // Derived Values: Total count & Subtotal calculation
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.product.price || 0) * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

// Custom hook to consume cart anywhere in your app
export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
//may or maynot work