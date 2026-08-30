"use client"

import Link from "next/link"

interface ProductCardProps {
  data?: {
    success?: boolean
    data?: any[]
    error?: string
  } | any[]
}

export default function ProductCard({ data }: ProductCardProps) {
  const productsList = Array.isArray(data) 
    ? data 
    : (data?.data ?? [])

  if (!productsList || productsList.length === 0) {
    return (
      <div className="col-span-full py-12 text-center text-muted-foreground">
        {data && 'error' in data && data.error 
          ? data.error 
          : "No products available in the market right now."}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {productsList.map((prod: any) => {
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

        return (
          <Link key={productId} href={`/market/${productId}`}>
            <div className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xs border bg-card text-card-foreground shadow-sm transition-all duration-200 hover:scale-[1.01] hover:shadow-md">
              {/* Image Container */}
              <div className="relative h-56 w-full overflow-hidden bg-muted">
                <img
                  src={primaryImage}
                  alt={title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback if URL returns 404 or fails to load
                    const target = e.target as HTMLImageElement
                    target.onerror = null // Prevent infinite loop
                    target.src = "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=500&auto=format&fit=crop&q=60" 
                  }}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="text-sm font-medium text-gray-800 dark:text-gray-100 line-clamp-1">
                    {title}
                  </h3>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-muted-foreground">Price</span>
                    <p className="text-md font-semibold text-foreground">
                      KSh {price.toLocaleString("en-KE", { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        )
      })}
    </div>
  )
}