"use client"

import Link from "next/link"
// import {Separator} from "@heroui/react"
import { Separator } from "@/components/ui/separator"
import Image from "next/image"
import ProductMenu from "@/components/globals/productMenu"
import ClearCartModal from "@/components/modals/clearCart"
import { Button } from "@/components/ui/button"
import { empty } from "../../../../../public/images"
import EmptyCartClientPage from "@/components/globals/emptyCart"
import { useCart } from "@/context/cartContext"
import { Plus, Minus, Trash2, ArrowLeft, ShieldCheck } from "lucide-react"

export default function CartClientPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, subtotal, totalItems } = useCart()

  if (!cart || cart.length === 0) {
    return <EmptyCartClientPage />
  }

  const deliveryFee = 250
  const grandTotal = (subtotal || 0) + deliveryFee

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4  dark:border-gray-800 pb-5">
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
          {/* <Button
            variant="outline"
            size="sm"
            onClick={clearCart}
            className="text-red-500  py-6 px-6 rounded-xs  hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
          >
            Clear Cart
          </Button> */}
          <ClearCartModal onClearCart={clearCart}></ClearCartModal>
        </div>
      </div>
      <Separator></Separator>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: Cart Product Items */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => {
            const product = item.product
            const productImage = Array.isArray(product.images)
              ? product.images[0]
              : product.images || "/placeholder.jpg"

            return (
              <div
                key={product.productId || product.productId}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-white dark:bg-gray-900/10 border border-gray-200 dark:border-zinc-900 rounded-xs gap-4 shadow-xs"
              >
                {/* Image & Product Info */}
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <div className="relative w-20 h-20 rounded-xs bg-gray-100 dark:bg-gray-800 overflow-hidden flex-shrink-0 border border-gray-200 dark:border-gray-700">
                    <Image
                      src={productImage}
                      alt={product.name || "Product"}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/market/${product.productId || product.productId}`}
                      className="font-semibold text-gray-900 dark:text-white hover:text-[#30B54A] transition-colors line-clamp-1"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {typeof product.seller === "object"
                        ? product.seller
                        : product.seller || "Verified Merchant"}
                    </p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white mt-1">
                      KSh {Number(product.price || 0).toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Controls & Line Item Total */}
                <div className="flex items-center justify-between w-full sm:w-auto sm:gap-6 pt-3 sm:pt-0 border-t sm:border-0 border-gray-100 dark:border-gray-800">
                  {/* Quantity Counter */}
                  {/* Line Total */}
                  <div className="text-right min-w-[90px]">
                    <span className="text-sm font-extrabold text-gray-900 dark:text-white">
                      KSh {(Number(product.price || 0) * item.quantity).toLocaleString()}
                    </span>
                  </div>

                  {/* Remove Button */}
                  {/* <button
                    onClick={() => removeFromCart(product.productId || product.productId)}
                    className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button> */}
                  <ProductMenu></ProductMenu>

                </div>
              </div>
            )
          })}
        </div>

        {/* RIGHT COLUMN: Order Summary */}
        <div className="lg:col-span-4">
          <div className="bg-white dark:bg-zinc-900/20 border border-gray-200 dark:border-gray-600/20 rounded-xs p-6 sticky top-24 space-y-4 shadow-sm">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white pb-3 dark:border-gray-800">
              Order Summary
            </h4>
<Separator></Separator>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Items Subtotal</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  KSh {Number(subtotal || 0).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Estimated Delivery</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  KSh {deliveryFee.toLocaleString()}
                </span>
              </div>
            </div>
<Separator></Separator>
            <div className="pt-4 flex justify-between items-baseline">
              <span className="text-base font-bold text-gray-900 dark:text-white">Total</span>
              <span className="text-xl font-black text-[#30B54A]">
                KSh {grandTotal.toLocaleString()}
              </span>
            </div>

            <Button className="w-full cursor-pointer bg-[#30B54A] hover:bg-[#28993e] text-white font-semibold py-6 rounded-xs shadow-sm shadow-[#30B54A]/20 transition-all text-base mt-2">
              Proceed to Checkout
            </Button>

            <div className="flex items-center justify-center gap-2 pt-2 text-xs text-gray-500 dark:text-gray-400">
              <ShieldCheck className="w-4 h-4 text-[#30B54A]" />
              <span>Safe & Secure M-Pesa Checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}