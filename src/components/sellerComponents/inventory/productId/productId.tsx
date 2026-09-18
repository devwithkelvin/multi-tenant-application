"use client"

import { Button } from "@/components/ui/button"
import DeleteConfirmationModal from "@/components/modals/deleteProduct"
import EditProductModal from "@/components/modals/editProduct" // 1. Import Modal
import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Pencil,
  Trash2,
  Tag,
  Box,
  Hash,
  User,
  CheckCircle2,
  AlertCircle,
  Image as ImageIcon,
  Calendar,
} from "lucide-react"

export interface ProductImage {
  id: string
  url: string
  createdAt?: Date
  productId?: string
  publicId?: string | null
  isPrimary?: boolean
}

export interface ProductInterface {
  id: string
  title: string
  createdAt?: Date
  updatedAt?: Date
  currency: string
  status?: string
  description: string
  price: number
  category: string
  condition: string
  sellerId: string
}

interface InventoryProductClientPageProps {
  product: ProductInterface[]
  images: ProductImage[]
}

export default function InventoryProductClientPage({
  product,
  images,
}: InventoryProductClientPageProps) {
  const router = useRouter()
  const item = product[0]

  const primaryImg = images?.find((img) => img.isPrimary) || images?.[0]
  const [activeImage, setActiveImage] = useState<ProductImage | undefined>(primaryImg)
  
  // Delete Modal State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  // 2. Edit Modal State Management
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  if (!item) {
    return (
      <div className="flex h-64 flex-col items-center justify-center space-y-3 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-800">
        <p className="text-zinc-500">No product information found.</p>
        <Link
          href="/inventory"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          Return to Inventory
        </Link>
      </div>
    )
  }

  // Handle product update
  const handleEditSave = async (updatedData: Partial<ProductInterface>) => {
    setIsUpdating(true)
    try {
      // Execute Server Action here:
      // await updateProductAction(item.id, updatedData)
      console.log("Saving changes for product ID:", item.id, updatedData)

      setIsEditModalOpen(false)
      router.refresh()
    } catch (error) {
      console.error("Failed to update product:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleDeleteConfirm = async () => {
    setIsDeleting(true)
    try {
      console.log("Deleting product with ID:", item.id)
      setIsDeleteModalOpen(false)
      router.push("/inventory")
      router.refresh()
    } catch (error) {
      console.error("Failed to delete product:", error)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-6 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Image Gallery */}
        <div className="space-y-4 lg:col-span-6">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            {activeImage ? (
              <img
                src={activeImage.url}
                alt={item.title}
                className="h-full w-full object-cover transition-all duration-300"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center text-zinc-400">
                <ImageIcon className="h-12 w-12 stroke-[1.5]" />
                <p className="mt-2 text-xs">No media uploaded</p>
              </div>
            )}
          </div>

          {images && images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {images.map((img) => (
                <button
                  key={img.id}
                  onClick={() => setActiveImage(img)}
                  className={`relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border transition-all ${
                    activeImage?.id === img.id
                      ? "border-zinc-900 ring-2 ring-zinc-900 dark:border-zinc-100 dark:ring-zinc-100"
                      : "border-zinc-200 opacity-60 hover:opacity-100 dark:border-zinc-800"
                  }`}
                >
                  <img
                    src={img.url}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Listing Details */}
        <div className="flex flex-col space-y-6 lg:col-span-6">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                <Tag className="h-3.5 w-3.5 text-zinc-500" />
                {item.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                <Box className="h-3.5 w-3.5 text-zinc-500" />
                {item.condition}
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-700 dark:text-gray-100 sm:text-3xl">
              {item.title}
            </h1>
          </div>

          {/* Price & Status Box */}
          <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-500">
                Listing Price
              </p>
              <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                {item.currency || "KES"} {item.price?.toLocaleString()}
              </p>
            </div>

            <div className="text-right">
              <p className="mb-1 text-xs font-medium text-zinc-500">
                Status
              </p>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  item.status === "AVAILABLE" || !item.status
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                    : "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                }`}
              >
                {item.status === "AVAILABLE" || !item.status ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5" />
                )}
                {item.status || "AVAILABLE"}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Description
            </h3>
            <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800 dark:bg-zinc-950">
              <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.description || "No description provided for this item."}
              </p>
            </div>
          </div>

          {/* Metadata Table */}
          <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
            <div className="bg-zinc-50 px-4 py-2.5 text-xs font-semibold uppercase text-zinc-500 dark:bg-zinc-900">
              System Metadata
            </div>
            <div className="divide-y divide-zinc-200 text-xs dark:divide-zinc-800">
              <div className="flex justify-between p-3">
                <span className="inline-flex items-center gap-2 text-zinc-500">
                  <Hash className="h-3.5 w-3.5" /> Product Identifier
                </span>
                <span className="font-mono text-zinc-800 dark:text-zinc-200">{item.id}</span>
              </div>
              <div className="flex justify-between p-3">
                <span className="inline-flex items-center gap-2 text-zinc-500">
                  <User className="h-3.5 w-3.5" /> Seller Account ID
                </span>
                <span className="font-mono text-zinc-800 dark:text-zinc-200">{item.sellerId}</span>
              </div>
              {item.createdAt && (
                <div className="flex justify-between p-3">
                  <span className="inline-flex items-center gap-2 text-zinc-500">
                    <Calendar className="h-3.5 w-3.5" /> Date Listed
                  </span>
                  <span className="text-zinc-800 dark:text-zinc-200">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-end gap-2">
            {/* 3. Trigger Edit Modal on Click */}
            <Button
              variant={"outline"}
              className="cursor-pointer rounded-xs px-8 py-5"
              onClick={() => setIsEditModalOpen(true)}
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit Product
            </Button>

            <Button
              className="cursor-pointer rounded-xs px-8 py-5"
              variant={"destructive"}
              onClick={() => setIsDeleteModalOpen(true)}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete Product
            </Button>
          </div>
        </div>
      </div>

      {/* 4. Render Modals */}
      <EditProductModal
        isOpen={isEditModalOpen}
        product={item}
        isUpdating={isUpdating}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleEditSave}
      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        title={`Delete "${item.title}"?`}
        isDeleting={isDeleting}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  )
}