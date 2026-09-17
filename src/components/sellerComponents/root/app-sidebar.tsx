"use client"

import * as React from "react"
import { logo } from "../../../../public/images"
// import { NavMain } from "@/components/sellerComponents/nav-main"
import { NavMain } from "@/components/sellerComponents/root/nav-main"
import { NavProjects } from "@/components/sellerComponents/root/nav-projects"
import { NavUser } from "@/components/sellerComponents/root/nav-user"
import { TeamSwitcher } from "@/components/sellerComponents/root/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { GalleryVerticalEndIcon, AudioLinesIcon, TerminalIcon, TerminalSquareIcon, BotIcon, BookOpenIcon, Settings2Icon, FrameIcon, PieChartIcon, MapIcon } from "lucide-react"
import {LayoutDashboard,Store,Box,Wallet,Settings,ArrowUpRight} from "lucide-react"
// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },

  navMain: [
    {
      title: "Overview",
      url: "/sell",
      icon: (
        <LayoutDashboard
        />
      ),
      isActive: true,
    },
    {
      title: "Inventory",
      url: "/inventory",
      icon: (
        <Store
        />
      ),
    
    },
      {
      title: "List",
      url: "/list",
      icon: (
        <ArrowUpRight
        />
      ),
    
    },
    {
      title: "Orders",
      url: "/orders",
      icon: (
        <Box
        />
      ),
    
    },
    {
      title: "Wallet",
      url: "/wallet",
      icon: (
        <Wallet
        />
      ),
    },
      {
      title: "Settings",
      url: "/settings",
      icon: (
        <Settings
        />
      ),
  
    },
  ],
 
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <img width={130} className="p-4" src={logo.src} alt="uza buy" />
      </SidebarHeader>
      <SidebarContent className="">
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
