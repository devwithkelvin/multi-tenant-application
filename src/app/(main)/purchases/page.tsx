import { useSession } from "@/lib/auth-client"
import { GetOrdersByClient } from "@/actions/queries"
import PurchasesClientPage from "@/components/pages/dashboard/purchases/purchasesPage"
export default function PurchasesRootPage() {
    const { data: user, isPending } = useSession()
    const userId = user?.user.id
    return (
        <div>
            <PurchasesClientPage userId={userId}></PurchasesClientPage>
        </div>
    )
}