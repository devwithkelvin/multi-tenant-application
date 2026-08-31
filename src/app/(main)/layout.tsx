import { AppSidebar } from "@/components/pages/app-sidebar"
import SiteHeader from "@/components/pages/site-header"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import MarketMobileBottomNav from "@/components/pages/marketBottomBar"
export default function MarketRootLayoutPage({children}:{
    children:React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
     <SiteHeader></SiteHeader>

        {/* Main Content Area */}
        <main className="flex flex-1 flex-col gap-4 p-4">
            {children}
        </main>
      </SidebarInset>
      <MarketMobileBottomNav></MarketMobileBottomNav>
    </SidebarProvider>
  )
}