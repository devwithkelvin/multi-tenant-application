"use server"
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { error } from "console";
import { headers } from "next/headers";
import { success } from "zod";

export async function GetAllProducts() {
    try {
        // const session: any = await auth.api.getSession({
        //     headers: await headers()
        // })
        // if (!session.user?.id) {
        //     console.log("401, not authenticated")
        //     return {
        //         success: false,
        //         error: "products not fetched, user not authenticated"
        //     }
        // }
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

        // ✅ ADD `success: true` HERE
        return {
            success: true,
            status: 200,
            data: products,
        }
    } catch (err: any) {
        console.error("Error occured" + err.message)
        return {
            success: false,
            error: "500 error " + err.message
        }
    }
}

//getting individual product with ID
export async function GetIndividualProduct(productId: string) {
    try {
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

        // ✅ ADD `success: true` HERE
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