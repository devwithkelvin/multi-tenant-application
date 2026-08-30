"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Separator } from "../../ui/separator"
import { Button } from "../../ui/button"
import { GetIndividualProduct } from "@/actions/queries"
import { toast } from "sonner"
import {
  Star,
  ShoppingCart,
  ShieldCheck,
  Truck,
  RotateCcw,
  ChevronLeft,
  Store,
  MessageCircleIcon,
} from "lucide-react"
import { useCart } from "@/context/cartContext"

interface ProductIdPageProps {
  productId: string
}

export default function ProductIdPage({ productId }: ProductIdPageProps) {
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  const { addToCart } = useCart()

  useEffect(() => {
    async function fetchProduct() {
      if (!productId) {
        setLoading(false)
        return
      }
      setLoading(true)
      try {
        const res = await GetIndividualProduct(productId)
        if (res.success && res.data) {
          setProduct(res.data)
        } else {
          setProduct(null)
        }
      } catch (err) {
        console.error("Failed to fetch product:", err)
        setProduct(null)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [productId])

  // 1. Loading state skeleton UI
  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent mb-4" />
        <p className="text-gray-500">Loading product details...</p>
      </div>
    )
  }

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
          href="/market"
          className="inline-flex items-center gap-2 bg-[#30B54A] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#28993e] transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Marketplace
        </Link>
      </div>
    )
  }

  const rawTitle = product.title || product.name || "Untitled Product"

  const imagesList: string[] = Array.isArray(product.images)
    ? product.images.map((img: any) => (typeof img === "string" ? img : img.url))
    : typeof product.images === "string"
      ? [product.images]
      : ["/placeholder-product.jpg"]

  const currentImage = imagesList[selectedImageIndex] || imagesList[0] || "/placeholder-product.jpg"

  const sellerName =
    product.seller?.storeName ||
    (typeof product.seller === "object" ? product.seller?.name : null) ||
    "Verified Seller"

  const reviewScore = product.rating || 4.5
  const reviewCount = product.reviewCount || "12"

  const isAvailable = product.status
    ? String(product.status).toLowerCase() === "in stock" || String(product.status).toLowerCase() === "active"
    : true

  const handleAddToCart = () => {
    addToCart(product)
    toast.success(`${rawTitle} added to cart!`)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-square w-full rounded-xs bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 overflow-hidden group">
            <img
              src={currentImage}
              alt={rawTitle}
              className="h-full w-full object-cover object-center group-hover:scale-101 transition-transform duration-300"
            />
          </div>

          {imagesList.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
              {imagesList.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative w-20 h-20 rounded-xs overflow-hidden flex-shrink-0 border-2 transition-all ${selectedImageIndex === idx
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

        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-[#30B54A] font-medium bg-[#30B54A]/10 px-3 py-1.5 rounded-xs w-fit">
              {/* <Store className="w-4 h-4" /> */}
              <span>{sellerName}</span>
            </div>

            <h1 className="text-md sm:text-xl font-semibold text-gray-800 dark:text-gray-100">
              {rawTitle}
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
            <Separator></Separator>

            <div className="pt-2">
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-[#0E7B24] dark:text-white">
                  KSh {Number(product.price || 0).toLocaleString("en-KE", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {product.description && (
              <div className="pt-2">
                <h3 className="text-md font-semibold dark:text-gray-100 text-gray-500">Description</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-300 whitespace-pre-line">
                  {product.description}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-4 pt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <Button
                onClick={handleAddToCart}
                className="w-full bg-[#0E7B24] hover:bg-[#28993e] text-white font-semibold py-6 rounded-xs flex items-center justify-center gap-2 shadow-sm shadow-[#30B54A]/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Add to Cart</span>
              </Button>
       <Button
  variant="outline"
  disabled={!isAvailable}
  className="w-full font-semibold py-6 px-4 rounded-xs transition-all disabled:opacity-100"
>
  <MessageCircleIcon className="w-4 h-4 mr-2" />
  Message Seller
</Button>
            </div>
            <Separator></Separator>
            <div className="grid grid-cols-3 gap-2 pt-6 text-center">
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