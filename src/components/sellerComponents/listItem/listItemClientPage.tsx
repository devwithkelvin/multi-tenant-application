"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"

// import { ImageUpload } from "@/components/globals/ImageUpload"
// import ImageUpload from "@/components/globals/ImageUpload"

import createProductAction from "@/actions/product"
import {
  UploadCloud,
  AlertCircle,
  FileText,
  DollarSign,
  ArrowLeft,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import ImageUpload from "@/components/globals/imageUpload"

const CATEGORIES = [
  "Electronics",
  "Audio & Music",
  "Phones & Tablets",
  "Computing",
  "Wearables",
  "Fashion & Clothing",
  "Home & Furniture",
  "Vehicles & Parts",
  "Other",
]

const CONDITIONS = [
  "Brand New",
  "Like New",
  "Refurbished",
  "Fairly Used",
]

interface FormState {
  title: string
  description: string
  price: string
  category: string
  condition: string
  status: "AVAILABLE" | "DRAFT"
}

export default function ListItemClientPage() {
  const router = useRouter()

  const [formData, setFormData] = useState<FormState>({
    title: "",
    description: "",
    price: "",
    category: "",
    condition: "Brand New",
    status: "AVAILABLE",
  })

  // Images state populated by Cloudinary
  const [images, setImages] = useState<
    { url: string; isPrimary: boolean }[]
  >([])

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Cloudinary URL Callback Handler
  const handleAddImageCloudinary = (url: string) => {
    setImages((prev) => [
      ...prev,
      {
        url,
        isPrimary: prev.length === 0, // First image is primary by default
      },
    ])
  }

  // Remove Image
  const handleRemoveImage = (index: number) => {
    setImages((prev) => {
      const updated = prev.filter((_, i) => i !== index)
      if (updated.length > 0 && !updated.some((img) => img.isPrimary)) {
        updated[0].isPrimary = true
      }
      return updated
    })
  }

  // Set Primary Image
  const handleSetPrimary = (index: number) => {
    setImages((prev) =>
      prev.map((img, i) => ({
        ...img,
        isPrimary: i === index,
      }))
    )
  }

  // Form Submit Handler linked to Prisma Server Action
  const handleSubmit = async (
    e: React.FormEvent,
    statusOverride?: "AVAILABLE" | "DRAFT"
  ) => {
    e.preventDefault()
    setError(null)

    // Form Client-side Validation
    if (!formData.title || !formData.price || !formData.category || !formData.condition) {
      setError("Please fill in all required fields (Title, Price, Category, and Condition).")
      return
    }

    if (images.length === 0) {
      setError("Please upload at least one product image.")
      return
    }

    const numericPrice = parseFloat(formData.price)
    if (isNaN(numericPrice) || numericPrice <= 0) {
      setError("Please enter a valid price amount.")
      return
    }

    setIsSubmitting(true)

    try {
      // Execute Server Action
      const response = await createProductAction({
        title: formData.title,
        description: formData.description,
        price: numericPrice,
        category: formData.category,
        condition: formData.condition,
        status: statusOverride || formData.status,
        images,
        sellerId:"16ec3ca6-0127-466f-82a8-3a1668cb23e2"//this means that I need real sellerId to list a product to the DB
      })

      if (!response.success) {
        setError(response.error || "Failed to save product listing. Please try again.")
        return
      }
console.log(response.product)
      // Successful DB insert -> Navigate back to seller listings page
      router.push("/sell")

    } catch (err) {
      console.error("Error submitting form action:", err)
      setError("An unexpected error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 dark:border-zinc-800 pb-6">
        <div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className="text-xs text-gray-500 hover:text-gray-900 dark:hover:text-white p-0 mb-2 gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
          </Button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
            List a New Item 📦
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Create an active listing on UzaBuy to start reaching verified buyers.
          </p>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 rounded-xs text-red-700 dark:text-red-300 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={(e) => handleSubmit(e, "AVAILABLE")} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Form Area */}
        <div className="lg:col-span-8 space-y-6">
          {/* Card 1: Details */}
          <Card className="border-gray-200 dark:border-zinc-800 rounded-xs shadow-2xs">
            <CardContent className="p-6 space-y-5">
              <div className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-zinc-800 pb-3">
                <FileText className="w-4 h-4 text-[#30B54A]" />
                <h3>Product Details</h3>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title" className="text-xs font-semibold uppercase text-gray-600 dark:text-gray-400">
                  Product Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="e.g. Dell XPS 13 9310 (Core i7, 16GB RAM)"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  disabled={isSubmitting}
                  className="rounded-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category" className="text-xs font-semibold uppercase text-gray-600 dark:text-gray-400">
                    Category <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.category || ""}
                    disabled={isSubmitting}
                    onValueChange={(val: string | null) =>
                      setFormData({ ...formData, category: val ?? "" })
                    }
                  >
                    <SelectTrigger className="rounded-xs">
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="condition" className="text-xs font-semibold uppercase text-gray-600 dark:text-gray-400">
                    Condition <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.condition || ""}
                    disabled={isSubmitting}
                    onValueChange={(val: string | null) =>
                      setFormData({ ...formData, condition: val ?? "" })
                    }
                  >
                    <SelectTrigger className="rounded-xs">
                      <SelectValue placeholder="Select Condition" />
                    </SelectTrigger>
                    <SelectContent>
                      {CONDITIONS.map((cond) => (
                        <SelectItem key={cond} value={cond}>
                          {cond}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-xs font-semibold uppercase text-gray-600 dark:text-gray-400">
                  Description & Specifications
                </Label>
                <Textarea
                  id="description"
                  rows={4}
                  placeholder="Describe your item's condition, features, inclusion of original packaging, warranty, etc."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  disabled={isSubmitting}
                  className="rounded-xs"
                />
              </div>
            </CardContent>
          </Card>

          {/* Card 2: Pricing */}
          <Card className="border-gray-200 dark:border-zinc-800 rounded-xs shadow-2xs">
            <CardContent className="p-6 space-y-5">
              <div className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-zinc-800 pb-3">
                <DollarSign className="w-4 h-4 text-[#30B54A]" />
                <h3>Pricing (KES)</h3>
              </div>

              <div className="space-y-2 max-w-sm">
                <Label htmlFor="price" className="text-xs font-semibold uppercase text-gray-600 dark:text-gray-400">
                  Price (KSh) <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400">
                    KES
                  </span>
                  <Input
                    id="price"
                    type="number"
                    placeholder="0.00"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    disabled={isSubmitting}
                    className="pl-12 rounded-xs font-mono font-semibold"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Card 3: Product Media */}
          <Card className="border-gray-200 dark:border-zinc-800 rounded-xs shadow-2xs">
            <CardContent className="p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
                  <UploadCloud className="w-4 h-4 text-[#30B54A]" />
                  <h3>Product Media</h3>
                </div>
                <span className="text-xs text-gray-400">{images.length} uploaded</span>
              </div>

              <ImageUpload
                images={images}
                onImageUpload={handleAddImageCloudinary}
                onRemoveImage={handleRemoveImage}
                onSetPrimary={handleSetPrimary}
              />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Summary & Controls */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="border-gray-200 dark:border-zinc-800 rounded-xs shadow-2xs sticky top-24">
            <CardContent className="p-6 space-y-5">
              <h4 className="text-base font-bold text-gray-900 dark:text-white">
                Publish Listing
              </h4>
              <Separator />

              <div className="space-y-3 text-xs text-gray-600 dark:text-gray-400">
                <div className="flex justify-between">
                  <span>Target Marketplace:</span>
                  <strong className="text-gray-900 dark:text-white">UzaBuy Kenya</strong>
                </div>
                <div className="flex justify-between">
                  <span>Seller Contact:</span>
                  <strong className="text-gray-900 dark:text-white">WhatsApp STK Ready</strong>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#30B54A] hover:bg-[#28993e] text-white font-semibold py-6 rounded-xs shadow-xs cursor-pointer"
                >
                  {isSubmitting ? "Publishing..." : "Publish Item Now"}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  disabled={isSubmitting}
                  onClick={(e) => handleSubmit(e, "DRAFT")}
                  className="w-full font-semibold py-5 rounded-xs cursor-pointer"
                >
                  Save as Draft
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  )
}