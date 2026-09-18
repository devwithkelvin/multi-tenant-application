import InventoryProductClientPage from "@/components/sellerComponents/inventory/productId/productId"
import GetInventoryProductbyId from "@/actions/product"

export default async function InventoryProductId({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = await GetInventoryProductbyId(id)

  if (!product || !product.data) {
    return <div>Product not found</div>
  }

  const productData = product.data
  const productImages = productData.images || []

  return (
    <div>
      <InventoryProductClientPage 
        product={[productData]} 
        images={productImages} 
      ></InventoryProductClientPage>
    </div>
  )
}
