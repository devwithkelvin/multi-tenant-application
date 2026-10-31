import { GetAllListedProducts } from "@/actions/product"
import { Separator } from "@/components/ui/separator"
import InventoryCard from "@/components/cards/sellers/inventoryCard"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default async function InventoryClientPage() {
  const allItems = await GetAllListedProducts("16ec3ca6-0127-466f-82a8-3a1668cb23e2");
  return (
    <div>
      <div className="md:flex space-y-4 md:p-8 p-4 items-start justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-white">Inventory and listed products.</h1>
          <p className="text-sm text-gray-500 dark:text-gray-200 mt-1">Manage your active stock, draft listings, and past sales on UzaBuy.</p>
        </div>
        <Button className="bg-[#092e94]  cursor-pointer hover:bg-[#052785] text-white px-12 py-6 md:px-8 w-full text-center md:w-auto  rounded-sm md:py-6" variant={"default"}>
          <a href="/list" className="flex items-center gap-4">
          <Plus></Plus>
          <span>    List Item
          </span>
          </a>
              </Button>
      </div>{/*header section*/}
      <Separator></Separator>
      {/* main section*/}
      <div>
        <InventoryCard  allItems={allItems?.data}></InventoryCard>
      </div>
    </div>
  )
}