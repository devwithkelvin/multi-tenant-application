// "use client"

// import { useSession } from "@/lib/auth-client"
// import PurchasesPage from "@/components/pages/dashboard/purchases/purchasesPage"

// export default function PurchasesRootPage() {
//   const { data: user, isPending } = useSession()
//   if (isPending) {
//     return <div className="p-4 text-center text-muted-foreground">Loading session...</div>
//   }
//   const userId = user?.user.id
//   if (!userId) {
//     return <div className="p-4 text-center text-muted-foreground">Please log in to view your purchases.</div>
//   }
//   return (
//     <div>
//       <PurchasesPage userId={userId} />
//     </div>
//   )
// }