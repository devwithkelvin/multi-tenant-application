"use client"
import { useState } from "react"
import Link from "next/link"
import { Button } from "../ui/button"
import Image from "next/image"
import { Alert } from "../ui/alert"
import { dummyProducts } from "../../../public/dummy"
import { toast } from "sonner"
import { Product } from "@/types/mainTypes"
import {
  Star,
  ShoppingCart,
  ShieldCheck,
  Truck,
  RotateCcw,
  Plus,
  Minus,
  ChevronLeft,
  Store,
  BadgeCheck,
  Heart,
  ShieldCheckIcon
} from "lucide-react"
import { useCart } from "@/context/cartContext"

interface ProductIdPageProps {
  productId: string | number
}

export default function ProductIdPage({ productId }: ProductIdPageProps) {
  const product: Product | undefined = dummyProducts.find(
    (item: Product) => String(item.productId) === String(productId)
  )

  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isLiked, setIsLiked] = useState(false)

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Product Not Found
        </h1>
        <p className="text-gray-500 mt-2 mb-6 max-w-md">
          The product you are looking for doesn't exist or may have been removed.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#30B54A] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#28993e] transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Marketplace
        </Link>
      </div>
    )
  }

  const imagesList: string[] = Array.isArray(product.images)
    ? product.images
    : product.images
      ? [product.images]
      : ["/placeholder.jpg"]

  const currentImage = imagesList[selectedImageIndex] || imagesList[0]

  const sellerName =
    typeof product.seller === "object" && product.seller !== null
      ? (product.seller as { name?: string }).name || "Verified Seller"
      : String(product.seller || "Verified Seller")

  const reviewScore =
    typeof product.reviews === "object" && product.reviews !== null
      ? (product.reviews as { rating?: number }).rating || 4.5
      : Number(product.reviews) || 4.5

  const reviewCount =
    typeof product.reviews === "object" && product.reviews !== null
      ? (product.reviews as { count?: number }).count || 24
      : 24

  const isAvailable = product.status
    ? String(product.status).toLowerCase() === "in stock" || String(product.status).toLowerCase() === "active"
    : true
//adding to cart function
// const addToCart=(productname:string)=>{
//   toast.success(productname+" added to cart succesfully")
// }
const{addToCart}=useCart()
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-square w-full rounded-xs bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 overflow-hidden group">
            <img
              src={currentImage}
              alt={product.name || "Product Image"}
              className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
            />

          </div>

          {imagesList.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
              {imagesList.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${selectedImageIndex === idx
                      ? "border-[#30B54A] ring-2 ring-[#30B54A]/20"
                      : "border-gray-200 dark:border-gray-700 opacity-70 hover:opacity-100"
                    }`}
                >
                  <Image
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Product Info & Actions */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-[#30B54A] font-medium bg-[#30B54A]/10 px-3 py-1.5 rounded-xs w-fit">
              <Store className="w-4 h-4" />
              <span>{sellerName}</span>
              {/* <ShieldCheckIcon className="w-4 h-4 fill-[#30B54A] text-white" /> */}
            </div>

            <h1 className="text-xl sm:text-xl font-bold text-gray-800 dark:text-white leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="font-semibold text-sm text-gray-900 dark:text-white">
                  {reviewScore}
                </span>
              </div>
              <span className="text-gray-300 dark:text-gray-700">•</span>
              <span className="text-sm dark:text-gray-200 text-gray-500">
                {reviewCount} reviews
              </span>
            </div>

            <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-[#0E7B24] dark:text-white">
                  KSh {Number(product.price || 0).toLocaleString()}
                </span>
              </div>
            </div>

          </div>

          <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-800">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <Button
              onClick={()=>addToCart(product)}
                className="w-full bg-[#0E7B24] hover:bg-[#28993e] text-white font-semibold py-6  rounded-xs flex items-center justify-center gap-2 shadow-sm shadow-[#30B54A]/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Add to Cart</span>
              </Button>
              <Button
                disabled={!isAvailable}
                className="w-full bg-gray-100 dark:bg-gray-900 dark:text-white text-gray-900 border font-semibold py-6 px-4 rounded-xs transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Message Seller</Button>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-6 border-t border-gray-100 dark:border-gray-800 text-center">
              <div className="flex flex-col items-center gap-1 p-2 rounded-xs bg-gray-50 dark:bg-gray-800/50">
                <ShieldCheck className="w-5 h-5 text-[#30B54A]" />
                <span className="text-[11px] font-medium text-gray-600 dark:text-gray-400">
                  Protected Payment
                </span>
              </div>
              <div className="flex flex-col items-center gap-1 p-2 rounded-xs bg-gray-50 dark:bg-gray-800/50">
                <Truck className="w-5 h-5 text-[#30B54A]" />
                <span className="text-[11px] font-medium text-gray-600 dark:text-gray-400">
                  Fast Shipping
                </span>
              </div>
              <div className="flex flex-col items-center gap-1 p-2 rounded-xs bg-gray-50 dark:bg-gray-800/50">
                <RotateCcw className="w-5 h-5 text-[#30B54A]" />
                <span className="text-[11px] font-medium text-gray-600 dark:text-gray-400">
                  Easy Returns
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

