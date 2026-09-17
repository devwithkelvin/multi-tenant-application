"use client"
import React from "react"
import SearchBar from "@/components/globals/searchComponent"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import Link from "next/link"
export interface InventoryImage {
    id: string
    url: string
    publicId?: string | null
    isPrimary?: boolean
    productId?: string
}

export interface InventoryItem {
    id: string
    title: string
    description: string
    price: number
    currency?: string
    category: string
    condition: string
    status: string
    sellerId: string
    image?: any
    images?: InventoryImage[] | any
}

interface InventoryTableProps {
    allItems: InventoryItem[]
}

export default function InventoryTable({ allItems }: InventoryTableProps) {
    //local state
    const [searchQuery, setSearchQuery] = React.useState<string>("")

    const sanitizedProducts: InventoryItem[] = allItems || []

    // Helper to extract primary image URL from item.images or item.image
    const getImageSrc = (item: InventoryItem): string => {
        // Check both plural (images) and singular (image) properties
        const imageData = item.images ?? item.image

        if (!imageData) return "/placeholder.png"

        // If it's a direct string URL
        if (typeof imageData === "string") return imageData

        // If it's an array of image objects
        if (Array.isArray(imageData) && imageData.length > 0) {
            const primary = imageData.find((img) => img?.isPrimary) || imageData[0]
            return typeof primary === "string" ? primary : primary?.url || "/placeholder.png"
        }

        // If it's a single image object
        if (typeof imageData === "object" && imageData?.url) {
            return imageData.url
        }

        return "/placeholder.png"
    }

    if (sanitizedProducts.length === 0) {
        return (
            <div className="py-12 text-center text-zinc-500">
                No inventory items found.
            </div>
        )
    }
    return (
        <div>
            <div className="p-4 flex gap-4 items-center">
                <Input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-[90vw] md:w-100 rounded-xs" placeholder="search for any product you have listed">
                </Input>
                {searchQuery && <Button onClick={() => setSearchQuery("")} variant={"destructive"} className="rounded-xs">Clear</Button>}
            </div>
            <div className="w-full">
                {/* 📱 MOBILE VIEW: Cards */}
                <div className="grid grid-cols-1 gap-4 md:hidden">
                    {sanitizedProducts.map((item) => (
                        <Link     key={item.id} href={`/inventory/${item.id}`}>
                            <div
                            
                                onClick={() => console.log(item)}

                                className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800">
                                        <img
                                            src={getImageSrc(item)}
                                            alt={item.title}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2">
                                            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                                                {item.title}
                                            </h3>
                                            <span
                                                className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium flex-shrink-0 ${item.status === "AVAILABLE"
                                                    ? "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300"
                                                    : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                                                    }`}
                                            >
                                                {item.status}
                                            </span>
                                        </div>

                                        <p className="line-clamp-2 text-xs text-zinc-500 mt-0.5">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between border-t border-zinc-100 pt-3 dark:border-zinc-800/80 text-xs">
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium text-zinc-600 dark:text-zinc-400">
                                            {item.category}
                                        </span>
                                        <span className="text-zinc-300 dark:text-zinc-700">•</span>
                                        <span className="rounded bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                                            {item.condition}
                                        </span>
                                    </div>

                                    <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                        {item.currency || "KES"} {item.price.toLocaleString()}
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* 💻 DESKTOP VIEW: Full Table */}
                <div className="hidden w-full overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800 md:block">
                    <table className="w-full text-left text-sm text-zinc-600 dark:text-zinc-300">
                        <thead className="bg-zinc-100 text-xs uppercase text-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">Product</th>
                                <th scope="col" className="px-6 py-3">Category</th>
                                <th scope="col" className="px-6 py-3">Condition</th>
                                <th scope="col" className="px-6 py-3">Price</th>
                                <th scope="col" className="px-6 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                            {sanitizedProducts.map((item) => (
                                <Link key={item.id} href={`/inventory/${item.id}`}>
                                    <tr
                                        onClick={() => console.log(item)}
                                        key={item.id}
                                        className="hover:bg-zinc-50 cursor-pointer dark:hover:bg-zinc-900/50 transition-colors"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-md border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800">
                                                    <img
                                                        src={getImageSrc(item)}
                                                        alt={item.title}
                                                        className="h-full w-full object-cover"
                                                    />
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                                                        {item.title}
                                                    </p>
                                                    <p className="line-clamp-1 text-xs text-zinc-500">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 whitespace-nowrap font-medium">
                                            {item.category}
                                        </td>

                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="rounded bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                                                {item.condition}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4 whitespace-nowrap font-semibold text-zinc-900 dark:text-zinc-100">
                                            {item.currency || "KES"} {item.price.toLocaleString()}
                                        </td>

                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span
                                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${item.status === "AVAILABLE"
                                                    ? "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300"
                                                    : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                                                    }`}
                                            >
                                                {item.status}
                                            </span>
                                        </td>
                                    </tr>
                                </Link>

                            ))}
                        </tbody>
                    </table>

                </div>
            </div>
        </div>
    )
}