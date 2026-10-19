"use client"

import { HandCoins } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useEffect } from "react"
import { Separator } from "@/components/ui/separator"
import ProductMenu from "@/components/modals/productMenu"
import ClearCartModal from "@/components/modals/clearCart"
import { Button } from "@/components/ui/button"
import EmptyCartClientPage from "@/components/globals/empties/emptyCart"
import { useCart } from "@/context/cartContext"
import { ArrowLeft, ShieldCheck } from "lucide-react"

export default function CartClientPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, subtotal, totalItems } = useCart()

  // ✅ FIX 1: All Hooks (useEffect) placed at the top BEFORE any conditional early returns
  useEffect(() => {
    console.log("Current Cart:", cart)
  }, [cart])

  // ✅ Early return happens AFTER all hooks are called safely
  if (!cart || cart.length === 0) {
    return <EmptyCartClientPage />
  }

  const deliveryFee = 1 //will edit this before going live
  const grandTotal = (subtotal || 0) + deliveryFee

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 dark:border-gray-800 pb-5">
        <div>
          <h3 className="text-xl dark:text-gray-100 font-bold text-gray-800 lg:text-2xl">
            Welcome to your shopping cart 🛒
          </h3>
          <p className="text-sm dark:text-gray-400 text-gray-500 mt-1">
            Manage all your cart items in one place ({totalItems} {totalItems === 1 ? "item" : "items"})
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/">
            <Button variant="default" size="sm" className="gap-2 dark:text-white bg-green-600 py-6 px-6 rounded-xs">
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Button>
          </Link>
          <ClearCartModal onClearCart={clearCart} />
        </div>
      </div>
      <Separator />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item: any, index: number) => {
            const product = item.product || item

            const uniqueKey =
              item.id ||
              product.id ||
              product.productId ||
              `cart-item-${index}`

            const productId = product.id || product.productId

            let productImage = "/placeholder-product.jpg"
            if (Array.isArray(product.images) && product.images.length > 0) {
              const firstImg = product.images[0]
              productImage = typeof firstImg === "string" ? firstImg : (firstImg?.url || firstImg?.src || "/placeholder-product.jpg")
            } else if (typeof product.images === "string") {
              productImage = product.images
            } else if (product.image) {
              productImage = typeof product.image === "string" ? product.image : (product.image?.url || "/placeholder-product.jpg")
            }

            const rawTitle = product.title || product.name || "Untitled Product"
            const sellerName =
              typeof product.seller === "object"
                ? (product.seller?.storeName || product.seller?.name || "Verified Merchant")
                : (product.seller || "Verified Merchant")

            return (
              <div
                key={uniqueKey}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-white dark:bg-gray-900/10 border border-gray-200 dark:border-zinc-900 rounded-xs gap-4 shadow-xs"
              >
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <div className="relative w-20 h-20 rounded-xs bg-gray-100 dark:bg-gray-800 overflow-hidden flex-shrink-0 border border-gray-200 dark:border-gray-700">
                    <Image
                      src={productImage}
                      alt={rawTitle}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/market/${productId}`}
                      className="font-semibold text-gray-900 dark:text-white hover:text-[#30B54A] transition-colors line-clamp-1"
                    >
                      {rawTitle}
                    </Link>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {sellerName}
                    </p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white mt-1">
                      KSh {Number(product.price || 0).toLocaleString("en-KE")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between w-full sm:w-auto sm:gap-6 pt-3 sm:pt-0 border-t sm:border-0 border-gray-100 dark:border-gray-800">
                  <div className="text-right min-w-[90px]">
                    <span className="text-sm font-extrabold text-gray-900 dark:text-white">
                      KSh {(Number(product.price || 0) * (item.quantity || 1)).toLocaleString("en-KE")}
                    </span>
                  </div>

                  <ProductMenu cartItem={item} />
                </div>
              </div>
            )
          })}
        </div>

        <div className="lg:col-span-4">
          <div className="bg-white dark:bg-zinc-900/20 border border-gray-200 dark:border-gray-600/20 rounded-xs p-6 sticky top-24 space-y-4 shadow-sm">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white pb-3 dark:border-gray-800">
              Order Summary
            </h4>
            <Separator />
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Items Subtotal</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  KSh {Number(subtotal || 0).toLocaleString("en-KE")}
                </span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Estimated Delivery Fee</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  KSh {deliveryFee.toLocaleString("en-KE")}
                </span>
              </div>
            </div>
            <Separator />
            <div className="pt-4 flex justify-between items-baseline">
              <span className="text-base font-bold text-gray-900 dark:text-white">Total</span>
              <span className="text-xl font-black text-[#30B54A]">
                KSh {grandTotal.toLocaleString("en-KE")}
              </span>
            </div>
            <Link href="/cart/checkout">
              <Button className="w-full cursor-pointer bg-[#30B54A] hover:bg-[#28993e] text-white font-semibold py-6 rounded-xs shadow-sm shadow-[#30B54A]/20 transition-all text-base mt-2">
                Proceed to Checkout
              </Button>
            </Link>

            <div className="flex items-center justify-center gap-2 pt-2 text-xs text-gray-500 dark:text-gray-400">
              <HandCoins className="w-4 h-4 text-[#30B54A]" />
              <span>M-Pesa Checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}