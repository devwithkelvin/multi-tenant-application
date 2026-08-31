"use client"

import { useState } from "react"
import Link from "next/link"
import { Tag, ImageOff } from "lucide-react"

interface ProductCardProps {
  data?: {
    success?: boolean
    data?: any[]
    error?: string
  } | any[]
}

const CONDITION_STYLES: Record<string, string> = {
  "New": "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20",
  "Like New": "bg-sky-50 text-sky-700 ring-1 ring-sky-600/20",
  "Used": "bg-muted text-foreground/70 ring-1 ring-border",
  "For Parts": "bg-red-50 text-red-700 ring-1 ring-red-600/20",
}

function ConditionBadge({ condition }: { condition: string }) {
  const style = CONDITION_STYLES[condition] ?? CONDITION_STYLES["Used"]
  return (
    <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${style}`}>
      {condition}
    </span>
  )
}

export default function ProductCard({ data }: ProductCardProps) {
  const productsList = Array.isArray(data)
    ? data
    : (data?.data ?? [])

  if (!productsList || productsList.length === 0) {
    return (
      <div className="col-span-full flex flex-col items-center gap-2 py-16 text-center text-muted-foreground">
        <ImageOff className="h-6 w-6 opacity-40" />
        <p>
          {data && !Array.isArray(data) && data.error
            ? data.error
            : "No products available in the market right now."}
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {productsList.map((prod: any) => (
        <ProductCardItem key={prod.id || prod.productId} prod={prod} />
      ))}
    </div>
  )
}

function ProductCardItem({ prod }: { prod: any }) {
  const [imgFailed, setImgFailed] = useState(false)

  let rawImages = prod.images
  if (typeof rawImages === "string" && (rawImages.startsWith("[") || rawImages.startsWith("{"))) {
    try {
      rawImages = JSON.parse(rawImages)
    } catch (e) {
      console.error("Failed to parse images JSON:", e)
    }
  }

  let primaryImage = "/placeholder-product.jpg"
  if (Array.isArray(rawImages) && rawImages.length > 0) {
    const found = rawImages.find((img: any) => img?.isPrimary) || rawImages[0]
    primaryImage = typeof found === "string" ? found : (found?.url || found?.src || "/placeholder-product.jpg")
  } else if (typeof rawImages === "string" && rawImages.trim() !== "") {
    primaryImage = rawImages
  } else if (prod.image) {
    primaryImage = typeof prod.image === "string" ? prod.image : (prod.image?.url || prod.image?.src || "/placeholder-product.jpg")
  }

  const productId = prod.id || prod.productId
  const title = prod.title || prod.name || "Untitled Product"
  const price = Number(prod.price || 0)
  const originalPrice = prod.originalPrice ? Number(prod.originalPrice) : null
  const category = prod.category || "General"
  const condition = prod.condition || "Used"
  const status = prod.status || "AVAILABLE"
  const description = prod.description || ""
  const isSold = status !== "AVAILABLE"

  return (
    <div>
      <Link href={`/market/${productId}`} className="group relative flex flex-col overflow-hidden rounded-sm border bg-card text-card-foreground shadow-xs transition-shadow duration-300 hover:shadow-md">
        <div className="relative block aspect-4/3 w-full overflow-hidden bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <img
            src={imgFailed ? "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=500&auto=format&fit=crop&q=60" : primaryImage}
            alt={title}
            className={`h-full w-full object-cover transition-transform duration-500 ${
              isSold ? "grayscale" : "group-hover:scale-101"
            }`}
            onError={() => setImgFailed(true)}
          />

          {isSold && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/50">
              <span className="rounded-full bg-foreground px-3 py-1 text-xs font-semibold tracking-wide text-background">
                {status === "SOLD" ? "SOLD" : status.replace(/_/g, " ")}
              </span>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
                <Tag className="h-3 w-3" />
                {category}
              </span>
              <ConditionBadge condition={condition} />
            </div>

            <h3 className="line-clamp-1 text-base font-semibold text-foreground transition-colors group-hover:text-secondarymain">
              {title}
            </h3>

            {description && (
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                {description}
              </p>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Price</span>
              <div className="flex items-baseline gap-1.5">
                <p className="text-base font-bold text-foreground">
                  KSh {price.toLocaleString("en-KE")}
                </p>
                {originalPrice && originalPrice > price && (
                  <p className="text-xs text-muted-foreground line-through">
                    {originalPrice.toLocaleString("en-KE")}
                  </p>
                )}
              </div>
            </div>

            <span
              className={`inline-flex items-center rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                isSold
                  ? "bg-muted text-muted-foreground"
                  : "bg-secondarymain/10 text-secondarymain group-hover:bg-secondarymain group-hover:text-white"
              }`}
            >
              {isSold ? "Unavailable" : "View Details"}
            </span>
          </div>
        </div>
      </Link>
    </div>
  )
}