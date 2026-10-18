"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ShoppingBag, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { stkPush, getUserInSession } from "@/actions/payments/mpesa"

export default function CheckoutClientPage({ user }: any) {
  const [cartItems, setCartItems] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    async function fetchUserData() {
      if (user?.id) {
        console.log("User ID:", user.id)
        const userDbData = await getUserInSession(user.id)
        console.log("User DB Session Data:", userDbData)
      } else {
        console.log("user is currently undefined")
      }
    }

    fetchUserData()
  }, [user])

  useEffect(() => {
    try {
      const rawCart = localStorage.getItem("uzabuy_cart")
      if (rawCart) {
        const parsed = JSON.parse(rawCart)
        // Normalize: supports array of products OR { product: [...]} wrapper structure
        const items = Array.isArray(parsed)
          ? parsed
          : parsed?.product || parsed?.items || []

        setCartItems(items)
      }
    } catch (err) {
      console.error("Failed to load cart items from localStorage:", err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const getImageUrl = (item: any) => {
    const product = item.product || item
    const rawImages = product.images

    if (Array.isArray(rawImages) && rawImages.length > 0) {
      const primary = rawImages.find((img: any) => img?.isPrimary) || rawImages[0]
      return typeof primary === "string" ? primary : (primary?.url || primary?.src || "/placeholder-product.jpg")
    }
    return typeof rawImages === "string" ? rawImages : "/placeholder-product.jpg"
  }

  const subtotal = cartItems.reduce((acc, item) => {
    const product = item.product || item
    const qty = item.quantity || 1
    const price = Number(product.price || 0)
    return acc + price * qty
  }, 0)

  const handleMpesaPay = async () => {
    if (!user?.id) {
      alert("Please log in to complete your order.")
      return
    }

    if (subtotal <= 0) {
      alert("Cart amount is invalid.")
      return
    }

    setIsProcessing(true)
    try {
      const response = await stkPush(subtotal, user.id)
      console.log("STK Push Action Response:", response)
      if (response?.success) {
        alert("Check your phone for the M-Pesa STK prompt!")
      } else {
        alert(response?.message || "Failed to initiate payment")
      }
    } catch (err) {
      console.error("Payment trigger error:", err)
    } finally {
      setIsProcessing(false)
    }
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl p-8 text-center text-sm text-muted-foreground">
        Loading checkout items...
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-md py-16 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
          <ShoppingBag className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-foreground">Your cart is empty</h3>
        <p className="mt-1 text-xs text-muted-foreground">Add some items from the market before checking out.</p>
        <Button className="mt-6 bg-[#092e94] hover:bg-[#092981]" >
          <Link href="/market">Explore Market</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-foreground">Checkout Overview</h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Cart Item List */}
        <div className="space-y-4 lg:col-span-7">
          {cartItems.map((item, index) => {
            const product = item.product || item
            const id = product.id || `item-${index}`
            const title = product.title || "Untitled Item"
            const price = Number(product.price || 0)
            const currency = product.currency || "KES"
            const category = product.category || "General"
            const condition = product.condition || "Used"
            const quantity = item.quantity || 1
            const imageUrl = getImageUrl(item)

            return (
              <div
                key={id}
                className="flex gap-4 rounded-sm border p-4 shadow-2xs transition-all hover:border-border/80"
              >
                {/* Product Thumbnail */}
                <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                  <img
                    src={imageUrl}
                    alt={title}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      ;(e.target as HTMLImageElement).src =
                        "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=500&auto=format&fit=crop&q=60"
                    }}
                  />
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold capitalize text-foreground">{title}</h3>
                    </div>

                    <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-0.5">
                        <Tag className="h-3 w-3" />
                        {category}
                      </span>
                      <span>•</span>
                      <span className="rounded bg-muted px-1.5 py-0.5 font-medium text-foreground">
                        {condition}
                      </span>
                    </div>
                  </div>

                  {/* Pricing */}
                  <div className="mt-2 flex items-center justify-between border-t border-border/50 pt-2">
                    <p className="text-xs font-medium text-muted-foreground">
                      {currency === "KES" ? "KSh" : currency} {price.toLocaleString("en-KE")}
                    </p>
                    <p className="text-sm font-bold text-foreground">
                      {currency === "KES" ? "KSh" : currency}{" "}
                      {(price * quantity).toLocaleString("en-KE")}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-5">
          <div className="space-y-4 rounded-sm border p-5 shadow-2xs">
            <h2 className="text-base font-semibold text-foreground">Order Summary</h2>

            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-medium text-foreground">
                  KSh {subtotal.toLocaleString("en-KE")}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className="font-medium text-emerald-600 dark:text-emerald-400">Variable</span>
              </div>
            </div>

            <div className="border-t border-border pt-3">
              <div className="flex justify-between text-base font-bold text-foreground">
                <span>Total Due</span>
                <span>KSh {subtotal.toLocaleString("en-KE")}</span>
              </div>
            </div>

            <Button
              onClick={handleMpesaPay}
              disabled={isProcessing}
              className="w-full rounded-sm bg-[#30B54A] font-semibold text-white hover:bg-[#289a3f]"
            >
              {isProcessing ? "Initiating STK Push..." : "Pay Via Mpesa"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}