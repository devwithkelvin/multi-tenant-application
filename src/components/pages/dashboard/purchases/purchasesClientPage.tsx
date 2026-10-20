"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
interface OrderItem {
  id: string
  quantity: number
  priceAtTime: number
  product: {
    id: string
    title?: string
    name?: string
    imageUrl?: string
  }
  seller?: {
    id: string
    name?: string
  }
}

interface Order {
  id: string
  orderNumber?: string
  totalAmount: number
  currency: string
  status: "PENDING" | "PAID" | "FULFILLED" | "CANCELLED"
  createdAt: string | Date
  items?: OrderItem[]
}

export default function PurchasesClientPage({
  orderedProducts,
}: {
  orderedProducts: Order[]
}) {
  useEffect(() => {
    console.log("Ordered products loaded:", orderedProducts)
  }, [orderedProducts])

  if (!orderedProducts || orderedProducts.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500">
        <p className="text-lg font-medium">No purchases found.</p>
        <p className="text-sm">When you place an order via M-Pesa, it will appear here.</p>
      </div>
    )
  }

  return (
    <div className="p-2">
        <div className="md:flex items-center justify-between">
      <h2 className="text-2xl font-semibold">Your Purchases</h2>
      <p className="text-sm mb-2 dark:text-gray-300 text-gray-500">View all your orders made in the market</p>
      <Button className="md:w-auto text-white cursor-pointer hover:bg-green-700 w-full md:py-6 bg-green-600 py-3 rounded-sm  mb-4">
        Make new Purchase
        <ArrowRight></ArrowRight>
        </Button>
        </div>

      <div className="grid gap-4">
        {orderedProducts.map((order) => (
          <div
            key={order.id}
            className="border rounded-lg p-4 bg-card text-card-foreground shadow-sm space-y-3"
          >
            {/* Header: Order Info & Status */}
            <div className="flex items-center justify-between border-b pb-2">
              <div>
                <p className="text-xs text-muted-foreground">
                  Order ID: <span className="font-mono">{order.orderNumber || order.id}</span>
                </p>
                <p className="text-xs text-muted-foreground">
                  Date: {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <span
                className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${
                  order.status === "PAID"
                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                    : order.status === "PENDING"
                    ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                    : order.status === "CANCELLED"
                    ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                    : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                }`}
              >
                {order.status}
              </span>
            </div>

            {/* Order Items */}
            {order.items && order.items.length > 0 && (
              <div className="space-y-2 py-1">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div>
                      <p className="font-medium">
                        {item.product?.title || item.product?.name || "Product"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Qty: {item.quantity} × {order.currency} {item.priceAtTime.toLocaleString()}
                      </p>
                    </div>
                    <p className="font-semibold">
                      {order.currency} {(item.quantity * item.priceAtTime).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Total Footer */}
            <div className="flex justify-between items-center border-t pt-2 font-bold text-sm">
              <span>Total Paid</span>
              <span>
                {order.currency} {order.totalAmount.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}