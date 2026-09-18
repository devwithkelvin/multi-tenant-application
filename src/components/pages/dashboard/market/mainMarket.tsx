import ProductCard from "@/components/cards/buyers/productCard"
import SearchBar from "@/components/globals/searchBars/searchComponent"
import { GetAllProducts } from "@/actions/queries"

export default async function MarketPage() {
  const productsResponse = await GetAllProducts()

  return (
    <div>
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 lg:text-2xl">
        Hi Kelvin👋, Welcome to uzabuy
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-300">
        Get both second-hand and brand new products listed by sellers in Uzabuy
      </p>
      <SearchBar />
      <div className="mt-6">
        <ProductCard data={productsResponse} />
      </div>
    </div>
  )
}