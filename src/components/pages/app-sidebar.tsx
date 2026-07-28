// "use client"

// import * as React from "react"
// import { logo } from "../../../public/images"
// import Image from "next/image"
// import { NavMain } from "@/components/pages/nav-main"
// import { NavUser } from "@/components/pages/nav-user"
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarFooter,
//   SidebarHeader,
//   SidebarRail,
// } from "@/components/ui/sidebar"

// import {
//   StoreIcon,
//   ShoppingCartIcon,
//   ShoppingBagIcon,
//   ReceiptIcon,
//   SettingsIcon,
// } from "lucide-react"

// const data = {
//   user: {
//     name: "shadcn",
//     email: "m@example.com",
//     avatar: "/avatars/shadcn.jpg",
//   },
//   navMain: [
//     {
//       title: "Market",
//       url: "/market",
//       icon: <StoreIcon />,
//     },
//     {
//       title: "Cart",
//       url: "/cart",
//       icon: <ShoppingCartIcon />,
//     },
//     {
//       title: "Purchases",
//       url: "/purchases",
//       icon: <ShoppingBagIcon />,
//     },
//     {
//       title: "Transactions",
//       url: "/transactions",
//       icon: <ReceiptIcon />,
//     },
//     {
//       title: "Settings",
//       url: "/settings",
//       icon: <SettingsIcon />,
//       items: [
//         {
//           title: "Profile",
//           url: "/settings/profile",
//         },
//         {
//           title: "Account Security",
//           url: "/settings/security",
//         },
//         {
//           title: "Shipping Addresses",
//           url: "/settings/addresses",
//         },
//         {
//           title: "Notifications",
//           url: "/settings/notifications",
//         },
//       ],
//     },
//   ],
// }

// export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
//   return (
//     <Sidebar collapsible="icon" {...props}>
//       <SidebarHeader>
//         <Image src={logo} className="w-[80px]" alt="UzaBuy Logo" />
//       </SidebarHeader>
//       <SidebarContent>
//         <NavMain items={data.navMain} />
//       </SidebarContent>
//       <SidebarFooter>
//         <NavUser user={data.user} />
//       </SidebarFooter>
//       <SidebarRail />
//     </Sidebar>
//   )
// }

"use client"

import * as React from "react"
import { logo } from "../../../public/images"
import Image from "next/image"
import { NavMain } from "@/components/pages/nav-main"
import { NavUser } from "@/components/pages/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

import {
  StoreIcon,
  ShoppingCartIcon,
  ShoppingBagIcon,
  ReceiptIcon,
  SettingsIcon,
} from "lucide-react"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Market",
      url: "/market",
      icon: <StoreIcon />,
    },
    {
      title: "Cart",
      url: "/cart",
      icon: <ShoppingCartIcon />,
    },
    {
      title: "Purchases",
      url: "/purchases",
      icon: <ShoppingBagIcon />,
    },
    {
      title: "Transactions",
      url: "/transactions",
      icon: <ReceiptIcon />,
    },
    {
      title: "Settings",
      url: "/settings",
      icon: <SettingsIcon />,
      items: [
        {
          title: "Profile",
          url: "/settings/profile",
        },
        {
          title: "Account Security",
          url: "/settings/security",
        },
        {
          title: "Shipping Addresses",
          url: "/settings/addresses",
        },
        {
          title: "Notifications",
          url: "/settings/notifications",
        },
      ],
    },
  ],
}

export function AppSidebar({ className, ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar 
      collapsible="icon" 
      className={`sticky top-0 h-screen ${className || ""}`}
      {...props}
    >
      <SidebarHeader>
        <Image src={logo} className="w-[80px]" alt="UzaBuy Logo" />
      </SidebarHeader>
      <SidebarContent className="overflow-y-auto">
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}