import { AppSidebar } from "@/components/sellerComponents/root/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import MobileBottomNav from "@/components/sellerComponents/root/mobileBottomNav"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import SellerSiteHeader from "@/components/sellerComponents/root/site-header"
export default function SellerRootPage({children}:{
    children:React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
<SellerSiteHeader></SellerSiteHeader>
<div>
    {children}
</div>
<MobileBottomNav></MobileBottomNav>
      </SidebarInset>
    </SidebarProvider>
  )
}
