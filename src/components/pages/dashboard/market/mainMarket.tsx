import ProductCard from "@/components/cards/buyers/productCard"
import SearchBar from "@/components/globals/searchComponent"
import { GetAllProducts } from "@/actions/queries"

// Server Component (Async)
export default async function MarketPage() {
  // Await the server action / DB query directly on the server
  const productsResponse = await GetAllProducts()

  return (
    <div>
      <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 lg:text-2xl">
        Hi Kelvin😀, Welcome to uzabuy
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-300">
        Get both secondhand and brand new products listed by sellers in Uzabuy
      </p>
      <SearchBar />
      <div className="mt-6">
        <ProductCard data={productsResponse} />
      </div>
    </div>
  )
}