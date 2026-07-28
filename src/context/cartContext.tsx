"use client"

import { toast } from "sonner"
import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react"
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

// Helper function to handle inconsistent product ID keys smoothly
const getProductId = (product: any): string => {
  return String(product?.id || product?.productId || product?._id || "")
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // 1. Load cart from LocalStorage safely on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("uzabuy_cart")
      if (savedCart) {
        setCart(JSON.parse(savedCart))
      }
    } catch (error) {
      console.error("Failed to parse cart memory:", error)
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // 2. Sync cart to LocalStorage only AFTER initial load completes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("uzabuy_cart", JSON.stringify(cart))
    }
  }, [cart, isLoaded])

  // 3. Immutably Add to Cart
  const addToCart = useCallback((product: Product, quantity: number = 1) => {
    const targetId = getProductId(product)
    
    if (!targetId) {
      toast.error("Unable to add product: Missing valid product identifier.")
      return
    }

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => getProductId(item.product) === targetId
      )

      if (existingIndex > -1) {
        // Create new array & new item object to preserve immutability
        const updated = [...prevCart]
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        }
        return updated
      }

      return [...prevCart, { product, quantity }]
    })

    // Trigger notification outside the functional state setter
    toast.success(`${product.name || "Product"} added to cart`)
  }, [])

  // 4. Immutably Remove Item
  const removeFromCart = useCallback((productId: string | number) => {
    const targetId = String(productId)
    setCart((prevCart) =>
      prevCart.filter((item) => getProductId(item.product) !== targetId)
    )
    toast.info("Item removed from cart")
  }, [])

  // 5. Update Quantity (With zero clamp protection)
  const updateQuantity = useCallback((productId: string | number, delta: number) => {
    const targetId = String(productId)
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (getProductId(item.product) === targetId) {
            const newQty = item.quantity + delta
            return newQty > 0 ? { ...item, quantity: newQty } : null
          }
          return item
        })
        .filter((item): item is CartItem => item !== null)
    )
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
    toast.info("Cart cleared")
  }, [])

  // 6. Memoized Calculations (Avoids re-calculating on unrelated re-renders)
  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  )

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + Number(item.product.price || 0) * item.quantity,
        0
      ),
    [cart]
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

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}