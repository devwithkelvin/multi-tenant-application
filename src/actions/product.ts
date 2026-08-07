"use server"

import prisma from "@/lib/prisma"
import { ProductStatus } from "@/generated/prisma"
import { revalidatePath } from "next/cache"

interface ProductImageInput {
  url: string
  isPrimary: boolean
}

interface CreateProductInput {
  title: string
  description?: string
  price: number
  category: string
  condition: string
  status: ProductStatus
  images: ProductImageInput[]
  sellerId?: string
}

// Listing a product
export default async function createProductAction(data: CreateProductInput) {
  try {
    // 1. Validate required fields
    if (!data.title || !data.price || !data.category || !data.condition) {
      return {
        success: false,
        error: "Missing required fields.",
      }
    }

    if (!data.sellerId) {
      return {
        success: false,
        error: "Missing seller ID.",
      }
    }

    if (!data.images || data.images.length === 0) {
      return {
        success: false,
        error: "At least one image is required.",
      }
    }

    // 2. Create product & nested images in database
    const product = await prisma.product.create({
      data: {
        title: data.title,
        description: data.description || "",
        price: data.price,
        currency: "KES",
        category: data.category,
        condition: data.condition,
        status: data.status,
        sellerId: data.sellerId,
        images: {
          create: data.images.map((img) => ({
            url: img.url,
            isPrimary: img.isPrimary,
          })),
        },
      },
      include: {
        images: true, // Returns created ProductImage records attached to the product
      },
    })

    // 3. Revalidate Next.js cache
    revalidatePath("/sell")
    revalidatePath("/marketplace")

    // 4. MUST return success object with the created product!
    return {
      success: true,
      product,
    }
  } catch (err: any) {
    console.error("Prisma product creation error:", err)
    return {
      success: false,
      error: "Failed to create product listing in database.",
    }
  }
}