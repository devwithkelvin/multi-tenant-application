"use client"
import ProductCard from "@/components/cards/productCard"
import { dummyProducts } from "../../../../../public/dummy"
import SearchBar from "@/components/globals/searchComponent"
export default function MarketPage(){
    return(
        <div>
            <h3 className="text-xl dark:text-gray-100 font-semibold text-gray-800 lg:text-2xl">Hi Kelvin😀, Welcome to uzabuy</h3>
            <p className="text-sm dark:text-gray-300 text-gray-500">Get both secondhand and brandnew products listed by sellers in Uzabuy </p>
       <SearchBar ></SearchBar>
       <div className="mt-6">
        <ProductCard  data={dummyProducts}></ProductCard>
       </div>
        </div>
    )
}