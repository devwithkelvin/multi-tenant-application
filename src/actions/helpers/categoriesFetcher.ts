"use server"

import prisma from "@/lib/prisma"

export async function CategoriesFetcher() {
  try {
    const categories = await prisma.product.findMany({
      select: {
        category: true,
      },
      distinct: ["category"],
      where: {
        status: "AVAILABLE", // Optional: only fetch categories with active listings
      },
    })

    // Extract raw string values: ["Electronics", "Fashion", "Home"]
    const uniqueCategories = categories.map((item) => item.category)

    return {
      success: true,
      categories: uniqueCategories,
    }
  } catch (error: any) {
    console.error("Error in CategoriesFetcher:", error.message)
    return {
      success: false,
      message: "Error fetching categories: " + error.message,
      categories: [],
    }
  }
}