export default async function InventoryId({ params }: {
    params: Promise<{ id: string | number }>
}) {
    const { id } = await params
    return (
        <div>market page {id}</div>
    )
}

