export default function InventoryProductClientPage({ product }: { product: any }) {
  return (
    <div>
     {product.map((prod:any)=>(
        <div key={prod.id}>
            <p>{prod.title}</p>
        </div>
     ))}
    </div>
  )
}