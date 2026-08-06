"use client"

import { MoreVertical, Trash2, Eye, MessageCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { useCart } from "@/context/cartContext"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface ProductMenuProps {
  onView?: () => void
  onDelete?: () => void
  cartItem: any
}

export default function ProductMenu({ onView, onDelete, cartItem }: ProductMenuProps) {
  const router = useRouter()
  const { removeFromCart } = useCart()

  // Extract normalized single item & product details safely
  const item = Array.isArray(cartItem) ? cartItem[0] : cartItem
  const product = item?.product || item
  const productId = product?.id
  const rawPhoneNumber = product?.seller?.phoneNumber

  // 1. Message Seller via WhatsApp
  const messageSeller = () => {
    if (onView) onView()

    if (!rawPhoneNumber) {
      console.error("Seller phone number is missing")
      return
    }

    const formattedNumber = rawPhoneNumber.replace(/\D/g, "")
    const productName = product?.title || "your product"
    const message = `Hi! I'm interested in buying "${productName}" on UzaBuy.`
    
    const whatsappUrl = `https://wa.me/${formattedNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank", "noopener,noreferrer")
  }

  // 2. View Product Details
  const viewDetails = () => {
    if (onView) onView()
    if (productId) {
      router.push(`/market/${productId}`)
    }
  }

  // 3. Remove Item from Cart
  const removeItem = () => {
    if (onDelete) onDelete()
    if (productId) {
      removeFromCart(productId)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="h-8 w-8 rounded-full inline-flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 focus-visible:outline-none transition-colors cursor-pointer">
        <MoreVertical className="h-4 w-4" />
        <span className="sr-only">Open menu</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-44 rounded-xs shadow-xs border border-gray-200 dark:border-zinc-900 p-1"
      >
        <DropdownMenuItem
          onClick={messageSeller}
          className="flex items-center gap-2 text-xs font-medium cursor-pointer rounded-lg py-2 text-gray-700 dark:text-gray-200 focus:bg-gray-100 dark:focus:bg-gray-800"
        >
          <MessageCircle className="h-4 w-4 text-gray-500" />
          <span>Message Seller</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={viewDetails}
          className="flex items-center gap-2 text-xs font-medium cursor-pointer rounded-lg py-2 text-gray-700 dark:text-gray-200 focus:bg-gray-100 dark:focus:bg-gray-800"
        >
          <Eye className="h-4 w-4 text-gray-500" />
          <span>View Details</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={removeItem}
          className="flex items-center gap-2 text-xs font-medium cursor-pointer rounded-lg py-2 text-red-600 dark:text-red-400 focus:bg-red-50 dark:focus:bg-red-950/40 focus:text-red-600"
        >
          <Trash2 className="h-4 w-4" />
          <span>Remove Item</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}