import { Product } from "@/types/mainTypes"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
interface ProductCardProps {
  data: Product[]
}

export default function ProductCard({ data }: ProductCardProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((prod) => (
        <Link  key={prod.productId} href={`/market/${prod.productId}`}>       
        <div
          className="group relative cursor-pointer flex flex-col overflow-hidden rounded-xs border bg-card text-card-foreground shadow-xs transition-all duration-200 hover:scale-101 hover:shadow-md"
        >
          {/* Image Container */}
          <div className="relative h-56 w-full overflow-hidden bg-muted">
            <img
              src={prod.images}
              alt={prod.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />

          </div>
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <h3 className="text-gray-800 dark:text-gray-100 text-sm font-normal">
                {prod.name}
              </h3>
            </div>

            {/* Price & Action Button */}
            <div className="mt-5 flex items-center justify-between">
              <div>
                <span className="text-xs">Price</span>
                <p className="text-md font-semibold">
                  KSh {prod.price.toLocaleString("en-KE", { minimumFractionDigits: 2 })}
                </p>
              </div>
              {/* <Link href={`/market/${prod.productId}`}>
                <Button
                  size="sm"
                  disabled={!prod.instock}
                  className="bg-green-600 rounded-xs dark:text-white lg:px-3 py-2 px-4 lg:py-1"
                >
                  <span>                View Product
                  </span>                <ArrowRight></ArrowRight>
                </Button>
              </Link> */}
            </div>
          </div>
        </div>
        </Link>
      ))}
    </div>
  )
}