"use server"
//all product related functions
import prisma from "@/lib/prisma"
import { Prisma, ProductStatus } from "@/generated/prisma"
import { redis } from "@/lib/redis"
import { revalidatePath } from "next/cache"
import { success } from "zod"
import { Pridi } from "next/font/google"
import { Images } from "lucide-react"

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

//GLOBAL VARS
const MARKETPLACE_PRODUCTS_KEY = "marketplace:products"
let static_seller_id = "16ec3ca6-0127-466f-82a8-3a1668cb23e2";

//....FETCHING STATS FOR SHOP PERFORMANCE
export async function getShopStats() {
  try {
    const response = await prisma.product.findMany({
      where: {
        sellerId: static_seller_id,
      }
    });
    if (!response) {
      return {
        success: false,
        message: "there is no response"
      }
    }

    return {
      data: response
    }
  } catch (error: any) {
    console.error("Prisma stats collection error:", error)
    return {
      success: false,
      error: "Failed to create product listing in database.",
    }
  }
}
//end


// Listing a product
export async function createProductAction(data: CreateProductInput) {
  try {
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
    //  Create product & nested images in database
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


    await redis.del(MARKETPLACE_PRODUCTS_KEY)
    console.log(`redis Invalidate chache key: ${MARKETPLACE_PRODUCTS_KEY}`)
    revalidatePath("/sell")
    revalidatePath("/marketplace")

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


//getting all products listed by a seller
export async function GetAllListedProducts(sellerId: string) {
  try {
    const cachedProducts = await redis.get(MARKETPLACE_PRODUCTS_KEY);
    if (cachedProducts) {
      console.log("fetching cached products")
      return {
        success: true,
        status: 200,
        data: typeof cachedProducts === "string" ? JSON.parse(cachedProducts) : cachedProducts,
      }
    }
    console.log("fetching from DB")//if the response doesnt exist in the cache
    const response = await prisma.product.findMany({
      where: {
        sellerId: sellerId//raw feed(16ec3ca6-0127-466f-82a8-3a1668cb23e2)
      },
      include: {
        images: true
      },
      orderBy: {
        createdAt: "asc"
      }
    })
    if (response.length == 0) {
      return {
        success: false,
        message: "No products listed yet!"
      }
    }
    await redis.set(MARKETPLACE_PRODUCTS_KEY, response, { ex: 600 })
    return {
      status: "success",
      data: response
    }
  } catch (error: any) {
    console.log(error.message);
    return
  }
}
//get a listed product to show on the inventory Id section
export default async function GetInventoryProductbyId(id: string) {
  try {
    const productId = id;
    const response = await prisma.product.findUnique({
      where: {
        id: productId,
      }, 
       include: {
        images:true
      }
    })
    if (!response) {
      return {
        message: "No product listed has Id " + productId
      }
    }
    return {
      status: "success",
      data: response,
      Images:response.images
    }
  } catch (err: any) {
    console.log("error occured when collecting product details" + err.message);
    return {
      message: "Error occured in accessing the inventory product"
    }
  }
}