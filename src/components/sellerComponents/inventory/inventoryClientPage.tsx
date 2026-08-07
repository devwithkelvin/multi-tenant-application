"use client"

import React, { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Search,
  Plus,
  MoreVertical,
  ExternalLink,
  Edit,
  Trash2,
  Tag,
  CheckCircle2,
  Clock,
  Archive,
  MessageCircle,
  Eye,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// 1. Types & Data Definition
export type ProductStatus = "AVAILABLE" | "SOLD" | "DRAFT" | "ARCHIVED"

export interface InventoryItem {
  id: string
  title: string
  description: string
  price: number
  currency: string
  category: string
  condition: string
  status: ProductStatus
  sellerId: string
  createdAt: Date
  seller: {
    storeName: string
    phoneNumber: string
    verified: boolean
  }
  images: {
    id: string
    url: string
    isPrimary: boolean
  }[]
  orderItems: { id: string; priceAtTime: number }[]
  reviews: { id: string; rating: number }[]
}

const mockSellerInventory: InventoryItem[] = [
  {
    id: "prod_101",
    title: "Dell XPS 13 9310 (Core i7 11th Gen, 16GB RAM, 512GB SSD)",
    description: "Slightly used ultraportable laptop in pristine condition. Comes with original charger.",
    price: 85000,
    currency: "KES",
    category: "Electronics",
    condition: "Like New",
    status: "AVAILABLE",
    sellerId: "seller_001",
    createdAt: new Date("2026-07-15"),
    seller: { storeName: "TechVault Kenya", phoneNumber: "+254712345678", verified: true },
    images: [{ id: "img_01", url: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800", isPrimary: true }],
    orderItems: [],
    reviews: [{ id: "rev_01", rating: 5 }],
  },
  {
    id: "prod_102",
    title: "Sony WH-1000XM4 Noise-Canceling Headphones - Black",
    description: "Mint condition headphones with carrying case.",
    price: 24500,
    currency: "KES",
    category: "Audio",
    condition: "Like New",
    status: "SOLD",
    sellerId: "seller_001",
    createdAt: new Date("2026-06-20"),
    seller: { storeName: "TechVault Kenya", phoneNumber: "+254712345678", verified: true },
    images: [{ id: "img_03", url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800", isPrimary: true }],
    orderItems: [{ id: "ord_88", priceAtTime: 24500 }],
    reviews: [{ id: "rev_02", rating: 5 }],
  },
  {
    id: "prod_103",
    title: "Apple Watch Series 8 GPS 45mm (Midnight Aluminium)",
    description: "Brand new sealed box with official warranty.",
    price: 48000,
    currency: "KES",
    category: "Wearables",
    condition: "Brand New",
    status: "AVAILABLE",
    sellerId: "seller_001",
    createdAt: new Date("2026-07-28"),
    seller: { storeName: "TechVault Kenya", phoneNumber: "+254712345678", verified: true },
    images: [{ id: "img_04", url: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800", isPrimary: true }],
    orderItems: [],
    reviews: [],
  },
  {
    id: "prod_104",
    title: "Logitech MX Master 3S Wireless Mouse",
    description: "Draft listing awaiting product photo upload.",
    price: 12500,
    currency: "KES",
    category: "Accessories",
    condition: "Brand New",
    status: "DRAFT",
    sellerId: "seller_001",
    createdAt: new Date("2026-08-01"),
    seller: { storeName: "TechVault Kenya", phoneNumber: "+254712345678", verified: true },
    images: [],
    orderItems: [],
    reviews: [],
  },
]

export default function InventoryClientPage() {
  const [items, setItems] = useState<InventoryItem[]>(mockSellerInventory)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState<"ALL" | ProductStatus>("ALL")

  // Filter items based on active tab and search query
  const filteredItems = items.filter((item) => {
    const matchesTab = activeTab === "ALL" ? true : item.status === activeTab
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTab && matchesSearch
  })

  // Quick Metrics
  const totalAvailable = items.filter((i) => i.status === "AVAILABLE").length
  const totalSoldRevenue = items
    .filter((i) => i.status === "SOLD")
    .reduce((sum, i) => sum + i.price, 0)

  // Status Badge Helper Component
  const getStatusBadge = (status: ProductStatus) => {
    switch (status) {
      case "AVAILABLE":
        return (
          <Badge className="bg-emerald-500/10 text-[#30B54A] border-emerald-500/20 gap-1 font-medium hover:bg-emerald-500/20">
            <CheckCircle2 className="w-3 h-3" /> Available
          </Badge>
        )
      case "SOLD":
        return (
          <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20 gap-1 font-medium hover:bg-blue-500/20">
            <Tag className="w-3 h-3" /> Sold
          </Badge>
        )
      case "DRAFT":
        return (
          <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/20 gap-1 font-medium hover:bg-amber-500/20">
            <Clock className="w-3 h-3" /> Draft
          </Badge>
        )
      case "ARCHIVED":
        return (
          <Badge className="bg-gray-500/10 text-gray-500 border-gray-500/20 gap-1 font-medium hover:bg-gray-500/20">
            <Archive className="w-3 h-3" /> Archived
          </Badge>
        )
    }
  }

  // Handle WhatsApp inquiry trigger
  const handleMessageSeller = (item: InventoryItem) => {
    const cleanNumber = item.seller.phoneNumber.replace(/\D/g, "")
    const text = encodeURIComponent(`Hi! Inquiry regarding inventory item "${item.title}".`)
    window.open(`https://wa.me/${cleanNumber}?text=${text}`, "_blank")
  }

  return (
    <div className="w-full space-y-6">
      {/* 1. Header & Primary CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
            Inventory & Products
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage your active stock, draft listings, and past sales on UzaBuy.
          </p>
        </div>

        <Link href="/sell/new">
          <Button className="bg-[#30B54A] hover:bg-[#28993e] text-white font-semibold py-5 px-5 rounded-xs gap-2 shadow-xs cursor-pointer">
            <Plus className="w-4 h-4" />
            Add New Product
          </Button>
        </Link>
      </div>

      {/* 2. Top Summary Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-900/30 border border-gray-200 dark:border-zinc-800 p-4 rounded-xs shadow-2xs">
          <span className="text-xs text-gray-500 uppercase font-medium">Total Items</span>
          <p className="text-xl font-extrabold text-gray-900 dark:text-white mt-1">{items.length}</p>
        </div>
        <div className="bg-white dark:bg-gray-900/30 border border-gray-200 dark:border-zinc-800 p-4 rounded-xs shadow-2xs">
          <span className="text-xs text-gray-500 uppercase font-medium">Active Stock</span>
          <p className="text-xl font-extrabold text-[#30B54A] mt-1">{totalAvailable}</p>
        </div>
        <div className="bg-white dark:bg-gray-900/30 border border-gray-200 dark:border-zinc-800 p-4 rounded-xs shadow-2xs">
          <span className="text-xs text-gray-500 uppercase font-medium">Sales Revenue</span>
          <p className="text-xl font-extrabold text-gray-900 dark:text-white mt-1">
            KSh {totalSoldRevenue.toLocaleString("en-KE")}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-900/30 border border-gray-200 dark:border-zinc-800 p-4 rounded-xs shadow-2xs">
          <span className="text-xs text-gray-500 uppercase font-medium">Drafts</span>
          <p className="text-xl font-extrabold text-amber-600 mt-1">
            {items.filter((i) => i.status === "DRAFT").length}
          </p>
        </div>
      </div>

      {/* 3. Controls Bar: Search & Status Filters */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white dark:bg-gray-900/10 border border-gray-200 dark:border-zinc-800 p-3 rounded-xs">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search inventory by title or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-gray-50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-800 rounded-xs text-sm"
          />
        </div>

        {/* Tab Filter Chips */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0">
          {(["ALL", "AVAILABLE", "SOLD", "DRAFT", "ARCHIVED"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab
                  ? "bg-[#30B54A] text-white shadow-2xs"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              {tab.charAt(0) + tab.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Inventory Data Table / Grid */}
      <div className="bg-white dark:bg-gray-900/20 border border-gray-200 dark:border-zinc-800 rounded-xs overflow-hidden shadow-2xs">
        {filteredItems.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <p className="text-gray-500 text-sm">No inventory items matched your search filters.</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setActiveTab("ALL")
                setSearchQuery("")
              }}
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-zinc-800">
            {filteredItems.map((item) => {
              const primaryImg = item.images.find((i) => i.isPrimary)?.url || item.images[0]?.url || "/placeholder-product.jpg"

              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 gap-4 hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors"
                >
                  {/* Left: Product Thumbnail & Meta */}
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    <div className="relative w-16 h-16 rounded-xs bg-gray-100 dark:bg-gray-800 overflow-hidden flex-shrink-0 border border-gray-200 dark:border-gray-700">
                      <Image
                        src={primaryImg}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Link
                          href={`/inventory/${item.id}`}
                          className="font-semibold text-sm text-gray-900 dark:text-white hover:text-[#30B54A] transition-colors line-clamp-1"
                        >
                          {item.title}
                        </Link>
                        {getStatusBadge(item.status)}
                      </div>

                      <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                        <span>Category: <strong className="text-gray-700 dark:text-gray-300">{item.category}</strong></span>
                        <span>•</span>
                        <span>Condition: <strong className="text-gray-700 dark:text-gray-300">{item.condition}</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Pricing & Dropdown Actions */}
                  <div className="flex items-center justify-between w-full sm:w-auto sm:gap-6 pt-2 sm:pt-0 border-t sm:border-0 border-gray-100 dark:border-gray-800">
                    <div className="text-left sm:text-right">
                      <span className="text-base font-bold text-gray-900 dark:text-white">
                        KSh {item.price.toLocaleString("en-KE")}
                      </span>
                      <p className="text-[11px] text-gray-400">
                        {item.createdAt.toLocaleDateString("en-KE", { month: "short", day: "numeric" })}
                      </p>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger className="h-8 w-8 rounded-xs inline-flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 cursor-pointer">
                        <MoreVertical className="h-4 w-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48 rounded-xs p-1">
                        <DropdownMenuItem  className="cursor-pointer">
                          <Link href={`/inventory/${item.id}`} className="flex items-center gap-2 text-xs">
                            <Eye className="w-4 h-4 text-gray-500" />
                            View Listing
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem  className="cursor-pointer">
                          <Link href={`/sell/edit/${item.id}`} className="flex items-center gap-2 text-xs">
                            <Edit className="w-4 h-4 text-gray-500" />
                            Edit Product
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleMessageSeller(item)}
                          className="flex items-center gap-2 text-xs cursor-pointer"
                        >
                          <MessageCircle className="w-4 h-4 text-emerald-600" />
                          Test WhatsApp Link
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => setItems(items.filter((i) => i.id !== item.id))}
                          className="flex items-center gap-2 text-xs text-red-600 focus:bg-red-50 dark:focus:bg-red-950/40 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete Listing
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}