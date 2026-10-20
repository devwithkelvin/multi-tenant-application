"use server"
import prisma from "@/lib/prisma";
import { redis } from "@/lib/redis";
import Error from "next/error";
const MARKETPLACE_PRODUCTS_KEY = "marketplace:products"

//queries for the users(buyers)
export async function GetAllProducts() {
  try {
    const cachedProducts = await redis.get(MARKETPLACE_PRODUCTS_KEY)
    if (cachedProducts) {
      console.log("Returning cached products")
      return {
        success: true,
        status: 200,
        data: typeof cachedProducts === "string" ? JSON.parse(cachedProducts) : cachedProducts,
      }
    }
    //  fetch from DB
    console.log("Fetching from Database")
    const products = await prisma.product.findMany({
      include: {
        images: true,
        seller: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    })
    if (!products || products.length === 0) {
      return {
        success: false,
        error: "Cannot get products from the marketplace",
      }
    }
    await redis.set(MARKETPLACE_PRODUCTS_KEY, products, { ex: 600 })//set result in redis
    return {
      success: true,
      status: 200,
      data: products,
    }
  } catch (err: any) {
    console.error("Error occurred: " + err.message)
    return {
      success: false,
      error: "500 error " + err.message,
    }
  }
}

//getting individual product with ID
export async function GetIndividualProduct(productId: string) {
  try {

    console.log("Fetching from Database")
    if (!productId) {
      return {
        success: false,
        error: "No product found"
      }
    }

    const product = await prisma.product.findUnique({
      where: {
        id: productId
      },
      include: {
        images: true,
        seller: true
      }
    })

    if (!product) {
      return {
        success: false,
        error: "No product found"
      }
    }
    return {
      success: true,
      data: product,
      status: 200
    }

  } catch (err: any) {
    console.error("Error occured: " + err.message)
    return {
      success: false,
      error: "500 error " + err.message
    }
  }
}

//getting orders for clients after they have paid using mpesa
export async function GetOrdersByClient({ userId }: { userId: string }) {
  try {
    if (!userId) {
      return {
        success: false,
        status: 401,
        message: "Unauthorized. Get authorized to view orders.",
        orders: [],
      }
    }

    const orders = await prisma.order.findMany({
      where: {
        buyerId: userId,
      },
      include: {
        items: {
          include: {
            product: true, // Includes product title, image, etc.
            seller: true,  // Includes seller details
          },
        },
        transactions: true, // Includes M-Pesa receipt and status
      },
      orderBy: {
        createdAt: "desc", // Latest orders first
      },
    })

    return {
      success: true,
      orders: orders || [],
      status: 200,
    }
  } catch (err: any) {
    console.error("GetOrdersByClient Error:", err.message)
    return {
      success: false,
      status: 500,
      message: "Internal server error: " + err.message,
      orders: [],
    }
  }
}

//to get all transaction made by a client
export async function getAllTransactions({ userId }: { userId: string }) {
  try {
    if (!userId) {
      return {
        success: false,
        status: 401,
        message: "Unauthorized. Please log in to view transactions.",
        transactions: [],
      }
    }

    const transactions = await prisma.transaction.findMany({
      where: {
        userId: userId,
      },
      include: {
        order: {
          include: {
            items: {
              include: {
                product: true,
                seller: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc", // Newest transactions first
      },
    })

    return {
      success: true,
      status: 200,
      transactions: transactions || [],
    }
  } catch (err: any) {
    console.error("getAllTransactions Error:", err.message)
    return {
      success: false,
      status: 500,
      message: "Internal server error: " + err.message,
      transactions: [],
    }
  }
}