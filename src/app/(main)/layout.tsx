import { AppSidebar } from "@/components/pages/app-sidebar"
import SiteHeader from "@/components/pages/site-header"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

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
          {/* <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <div className="aspect-video rounded-xl border bg-muted/50" />
            <div className="aspect-video rounded-xl border bg-muted/50" />
            <div className="aspect-video rounded-xl border bg-muted/50" />
          </div>
          <div className="min-h-[100vh] flex-1 rounded-xl border bg-muted/50 md:min-h-min" /> */}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}