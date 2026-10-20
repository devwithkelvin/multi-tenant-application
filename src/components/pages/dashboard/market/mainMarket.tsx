"use client"

import ProductCard from "@/components/cards/buyers/productCard"
import SearchBar from "@/components/globals/searchBars/searchComponent"
import { CategoriesFetcher } from "@/actions/helpers/categoriesFetcher"
import CategorySelectionMenu from "@/components/globals/categories/categories"
import CategoryCombobox from "@/components/globals/categories/combobox"
import { GetAllProducts } from "@/actions/queries"
import { useEffect, useState } from "react"

export default function MarketPage({ name }: { name: any }) {
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    async function fetchMarketData() {
      try {
        setLoading(true)

        // Run both server actions concurrently
        const [productsResponse, categoriesResponse] = await Promise.all([
          GetAllProducts(),
          CategoriesFetcher(),
        ])

        // Safely set products
        if (productsResponse && "data" in productsResponse && Array.isArray(productsResponse.data)) {
          setProducts(productsResponse.data)
        } else if (Array.isArray(productsResponse)) {
          setProducts(productsResponse)
        }

        // Safely set categories using the exact 'categories' key from your action
        if (categoriesResponse.success && categoriesResponse.categories) {
          setCategories(categoriesResponse.categories)
        } else {
          setCategories([])
        }
      } catch (err: any) {
        console.error("Error fetching market data:", err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchMarketData()
  }, [])

  return (
    <div>
      {/* <SearchBar /> */}

      <div className="my-4">
        {/* <CategorySelectionMenu categories={categories} /> */}
   <CategoryCombobox categories={categories} ></CategoryCombobox>
      </div>

      <div className="mt-6">
        {loading ? (
          <p className="text-sm text-gray-500 animate-pulse">Loading products...</p>
        ) : (
          <ProductCard data={products} />
        )}
      </div>
    </div>
  )
}