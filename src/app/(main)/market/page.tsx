"use client"
import MarketPage from "@/components/pages/dashboard/market/mainMarket"
import { useSession } from "@/lib/auth-client"
export default function Test() {
    const {data:session, isPending}=useSession();
    const name:any=session?.user.name
    if(isPending){
        return(
            <div className="flex items-center h-full justify-center">
                <p>Loading session...</p>
            </div>
        )
    }
    return (
        <div>
            <MarketPage name={name} ></MarketPage>
        </div>
    )
}