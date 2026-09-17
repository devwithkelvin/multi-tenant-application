import InventoryProductClientPage from "@/components/sellerComponents/inventory/productId/productId"
import GetInventoryProductbyId from "@/actions/product"
export default async function InventoryProductId({params}:{
    params:Promise<{id:string}>
}) {
    const {id}=await params
    const product=  GetInventoryProductbyId(id)
    console.log((await product).data)
    return (
        <div>
            <InventoryProductClientPage product={(await product).data}></InventoryProductClientPage>
        </div>
    )
}