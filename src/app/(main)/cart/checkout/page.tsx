"use client"
import { useSession } from "@/lib/auth-client"
import CheckoutClientPage from "@/components/pages/dashboard/checkout/checkoutClientPage"
export default function CheckoutPage(){
    const {data:session, isPending}=useSession()
    const user=session?.user
return(
    <div>
        <CheckoutClientPage user={user}></CheckoutClientPage>
    </div>
)
}