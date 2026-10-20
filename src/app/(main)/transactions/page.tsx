"use client"
import { useSession } from "@/lib/auth-client"
import TransactionsClientPage from "@/components/pages/dashboard/transactions/transactionsClientPage"
export default function TransactionsRootPage() {
    const{data:session, isPending}=useSession()
const userId=session?.user.id
    return (
        <div>
            <TransactionsClientPage userId={userId}></TransactionsClientPage>
        </div>
    )
}