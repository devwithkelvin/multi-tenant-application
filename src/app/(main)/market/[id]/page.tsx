import ProductIdPage from "@/components/cards/productIdCard"
export default async function Product({ params }: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    return (
        <div>
            <ProductIdPage productId={id}></ProductIdPage>
        </div>
    )
}