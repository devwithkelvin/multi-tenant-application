"use client"

import { useEffect, useState } from "react"
import { GetOrdersByClient } from "@/actions/queries"
import PurchasesClientPage from "./purchasesClientPage"

export default function PurchasesPage({ userId }: { userId?: string }) {
  const [orderedProducts, setOrderedProducts] = useState<any[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    async function fetchOrders() {
      if (!userId) return
      setLoading(true)
      try {
        const response = await GetOrdersByClient({ userId })
        
        // Extract the orders array from the action response object
        if (response && "orders" in response && Array.isArray(response.orders)) {
          setOrderedProducts(response.orders)
        } else {
          setOrderedProducts([])
        }
      } catch (error) {
        console.error("Error fetching client orders:", error)
        setOrderedProducts([])
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [userId])

  if (loading) {
    return <div className="p-4 text-center text-muted-foreground">Loading purchases...</div>
  }

  return (
    <div>
      <PurchasesClientPage orderedProducts={orderedProducts} />
    </div>
  )
}