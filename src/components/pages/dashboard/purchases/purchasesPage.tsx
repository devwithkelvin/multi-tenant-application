import { GetOrdersByClient } from "@/actions/queries"
import PurchasesClientPage from "./purchasesClientPage"

export default async function PurchasesPage({ userId }: any) {
  const orderedProducts = await GetOrdersByClient(userId)
  return (
    <div>
      <PurchasesClientPage orderedProducts={orderedProducts} ></PurchasesClientPage>
    </div>
  )
}