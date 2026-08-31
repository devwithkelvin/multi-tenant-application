"use server"
//all product related functions
import prisma from "@/lib/prisma"
import { ProductStatus } from "@/generated/prisma"
import { redis } from "@/lib/redis"
import { revalidatePath } from "next/cache"
import { success } from "zod"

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
const MARKETPLACE_PRODUCTS_KEY="marketplace:products"
const GUEST_SELLER_ID="guest_system_seller_id"
//..



// Listing a product
export async function createProductAction(data: CreateProductInput) {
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


    await redis.del(MARKETPLACE_PRODUCTS_KEY)
    console.log(`redis Invalidate chache key: ${MARKETPLACE_PRODUCTS_KEY}`)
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


//getting all products listed by a seller
export async function GetAllListedProducts(sellerId:string) {
  try {
    const cachedProducts= await redis.get(MARKETPLACE_PRODUCTS_KEY);
    if(cachedProducts){
      console.log("fetching cached products")
      return{
        success:true,
        status:200,
          // Upstash Redis automatically parses JSON, but check type just in case:
        data: typeof cachedProducts === "string" ? JSON.parse(cachedProducts) : cachedProducts,
      }
    }
    console.log("fetching from DB")//if the response doesnt exist in the cache
    const response = await prisma.product.findMany({
      where: {
        sellerId: sellerId//raw feed(16ec3ca6-0127-466f-82a8-3a1668cb23e2)
      },
      include:{
        images:true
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

    //when the product iss there
    return {
      status: "success",
      data: response
    }


  } catch (error: any) {
    console.error(error.message);
    return
  }
}