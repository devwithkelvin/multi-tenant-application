// "use client"

// import { usePathname } from "next/navigation"
// import { useCart } from "@/context/cartContext"
// import { cn } from "@/lib/utils"
// import {
//   Collapsible,
//   CollapsibleContent,
//   CollapsibleTrigger,
// } from "@/components/ui/collapsible"
// import {
//   SidebarGroup,
//   SidebarGroupLabel,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   SidebarMenuSub,
//   SidebarMenuSubButton,
//   SidebarMenuSubItem,
// } from "@/components/ui/sidebar"
// import { ChevronRightIcon } from "lucide-react"

// export function NavMain({
//   items,
// }: {
//   items: {
//     title: string
//     url: string
//     icon?: React.ReactNode
//     isActive?: boolean
//     items?: {
//       title: string
//       url: string
//     }[]
//   }[]
// }) {
//   const pathname = usePathname()

//   const isUrlActive = (url: string) =>
//     pathname === url || pathname?.startsWith(`${url}/`)

//   const activeClasses =
//     "bg-green-500 text-green-700  hover:text-green-700 data-[active=true]:bg-green-500/15 data-[active=true]:text-green-700"
// //cartlength
// const {cart}=useCart()
// const totalItems=cart.length

//   return (
//     <SidebarGroup>
//       <SidebarGroupLabel>Platform</SidebarGroupLabel>
//       <SidebarMenu>
//         {items.map((item) => {
//           const hasSubItems = !!item.items && item.items.length > 0

//           if (hasSubItems) {
//             const subItemActive = item.items!.some((subItem) =>
//               isUrlActive(subItem.url)
//             )
//             const parentActive = subItemActive || isUrlActive(item.url)

//             return (
//               <Collapsible
//                 key={item.title}
//                 defaultOpen={item.isActive || parentActive}
//                 className="group/collapsible"
//                 render={<SidebarMenuItem />}
//               >
//                 <CollapsibleTrigger
//                   render={
//                     <SidebarMenuButton
//                       tooltip={item.title}
//                       isActive={parentActive}
//                       className={cn(parentActive && activeClasses)}
//                     />
//                   }
//                 >
//                   {item.icon}
//                   <span>{item.title}</span>
//                   <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-open/collapsible:rotate-90" />
//                 </CollapsibleTrigger>
//                 <CollapsibleContent>
//                   <SidebarMenuSub>
//                     {item.items!.map((subItem) => {
//                       const subActive = isUrlActive(subItem.url)
//                       return (
//                         <SidebarMenuSubItem key={subItem.title}>
//                           <SidebarMenuSubButton
//                             isActive={subActive}
//                             className={cn(subActive && activeClasses)}
//                             render={<a href={subItem.url} />}
//                           >
//                             <span>{subItem.title}</span>
//                           </SidebarMenuSubButton>
//                         </SidebarMenuSubItem>
//                       )
//                     })}
//                   </SidebarMenuSub>
//                 </CollapsibleContent>
//               </Collapsible>
//             )
//           }

//           const linkActive = isUrlActive(item.url)

//           return (
//             <SidebarMenuItem key={item.title}>
//               <SidebarMenuButton
//                 tooltip={item.title}
//                 isActive={linkActive}
//                 className={cn(linkActive && activeClasses) }
//                 render={<a href={item.url} />}
//               >
//                 {item.icon}
//                 <span>{item.title}</span>
//               </SidebarMenuButton>
//             </SidebarMenuItem>
//           )
//         })}
//       </SidebarMenu>
//     </SidebarGroup>
//   )
// }



// "use client"

// import { usePathname } from "next/navigation"
// import { useCart } from "@/context/cartContext"
// import { cn } from "@/lib/utils"
// import {
//   Collapsible,
//   CollapsibleContent,
//   CollapsibleTrigger,
// } from "@/components/ui/collapsible"
// import {
//   SidebarGroup,
//   SidebarGroupLabel,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   SidebarMenuSub,
//   SidebarMenuSubButton,
//   SidebarMenuSubItem,
// } from "@/components/ui/sidebar"
// import { ChevronRightIcon } from "lucide-react"

// export function NavMain({
//   items,
// }: {
//   items: {
//     title: string
//     url: string
//     icon?: React.ReactNode
//     isActive?: boolean
//     items?: {
//       title: string
//       url: string
//     }[]
//   }[]
// }) {
//   const pathname = usePathname()

//   const isUrlActive = (url: string) =>
//     pathname === url || pathname?.startsWith(`${url}/`)

//   const activeClasses =
//     "bg-green-500/15 text-green-700 hover:text-green-700 data-[active=true]:bg-green-500/15 data-[active=true]:text-green-700 font-medium"

//   // Cart Context integration
//   const { cart } = useCart()
//   const totalItems = cart.length

//   return (
//     <SidebarGroup>
//       <SidebarGroupLabel>Platform</SidebarGroupLabel>
//       <SidebarMenu>
//         {items.map((item) => {
//           const hasSubItems = !!item.items && item.items.length > 0
//           const isCartItem = item.url === "/cart" || item.title.toLowerCase() === "cart"

//           if (hasSubItems) {
//             const subItemActive = item.items!.some((subItem) =>
//               isUrlActive(subItem.url)
//             )
//             const parentActive = subItemActive || isUrlActive(item.url)

//             return (
//               <Collapsible
//                 key={item.title}
//                 defaultOpen={item.isActive || parentActive}
//                 className="group/collapsible"
//                 render={<SidebarMenuItem />}
//               >
//                 <CollapsibleTrigger
//                   render={
//                     <SidebarMenuButton
//                       tooltip={item.title}
//                       isActive={parentActive}
//                       className={cn(parentActive && activeClasses)}
//                     />
//                   }
//                 >
//                   {item.icon}
//                   <span>{item.title}</span>
//                   <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-open/collapsible:rotate-90" />
//                 </CollapsibleTrigger>
//                 <CollapsibleContent>
//                   <SidebarMenuSub>
//                     {item.items!.map((subItem) => {
//                       const subActive = isUrlActive(subItem.url)
//                       return (
//                         <SidebarMenuSubItem key={subItem.title}>
//                           <SidebarMenuSubButton
//                             isActive={subActive}
//                             className={cn(subActive && activeClasses)}
//                             render={<a href={subItem.url} />}
//                           >
//                             <span>{subItem.title}</span>
//                           </SidebarMenuSubButton>
//                         </SidebarMenuSubItem>
//                       )
//                     })}
//                   </SidebarMenuSub>
//                 </CollapsibleContent>
//               </Collapsible>
//             )
//           }

//           const linkActive = isUrlActive(item.url)

//           return (
//             <SidebarMenuItem key={item.title}>
//               <SidebarMenuButton
//                 tooltip={item.title}
//                 isActive={linkActive}
//                 className={cn(linkActive && activeClasses)}
//                 render={<a href={item.url} />}
//               >
//                 {item.icon}
//                 <span className="flex-1">{item.title}</span>

//                 {/* Render Cart Counter Badge */}
//                 {isCartItem && totalItems > 0 && (
//                   <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1.5 text-[11px] font-bold text-white shadow-2xs">
//                     {totalItems > 99 ? "99+" : totalItems}
//                   </span>
//                 )}
//               </SidebarMenuButton>
//             </SidebarMenuItem>
//           )
//         })}
//       </SidebarMenu>
//     </SidebarGroup>
//   )
// }




"use client"

import { usePathname } from "next/navigation"
import { useCart } from "@/context/cartContext"
import { useSidebar } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import { ChevronRightIcon } from "lucide-react"

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: React.ReactNode
    isActive?: boolean
    items?: {
      title: string
      url: string
    }[]
  }[]
}) {
  const pathname = usePathname()
  const { state } = useSidebar()
  const isCollapsed = state === "collapsed"

  const isUrlActive = (url: string) =>
    pathname === url || pathname?.startsWith(`${url}/`)

  const activeClasses =
    "bg-green-500/15 text-green-700 hover:text-green-700 data-[active=true]:bg-green-500/15 data-[active=true]:text-green-700 font-medium"

  // Cart Context integration
  const { cart } = useCart()
  const totalItems = cart.length

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Platform</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => {
          const hasSubItems = !!item.items && item.items.length > 0
          const isCartItem =
            item.url === "/cart" || item.title.toLowerCase() === "cart"

          if (hasSubItems) {
            const subItemActive = item.items!.some((subItem) =>
              isUrlActive(subItem.url)
            )
            const parentActive = subItemActive || isUrlActive(item.url)

            return (
              <Collapsible
                key={item.title}
                defaultOpen={item.isActive || parentActive}
                className="group/collapsible"
                render={<SidebarMenuItem />}
              >
                <CollapsibleTrigger
                  render={
                    <SidebarMenuButton
                      tooltip={item.title}
                      isActive={parentActive}
                      className={cn(parentActive && activeClasses)}
                    />
                  }
                >
                  {item.icon}
                  <span>{item.title}</span>
                  <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-open/collapsible:rotate-90" />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {item.items!.map((subItem) => {
                      const subActive = isUrlActive(subItem.url)
                      return (
                        <SidebarMenuSubItem key={subItem.title}>
                          <SidebarMenuSubButton
                            isActive={subActive}
                            className={cn(subActive && activeClasses)}
                            render={<a href={subItem.url} />}
                          >
                            <span>{subItem.title}</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      )
                    })}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
            )
          }

          const linkActive = isUrlActive(item.url)

          return (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                tooltip={item.title}
                isActive={linkActive}
                className={cn("relative", linkActive && activeClasses)}
                render={<a href={item.url} />}
              >
                <div className="relative inline-flex items-center justify-center">
                  {item.icon}
                  {/* Collapsed Badge (Overlayed top-right on the icon) */}
                  {isCartItem && totalItems > 0 && isCollapsed && (
                    <span className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-600 px-1 text-[9px] font-bold text-white shadow-xs">
                      {totalItems > 99 ? "99+" : totalItems}
                    </span>
                  )}
                </div>

                <span>{item.title}</span>

                {/* Expanded Badge (Inline at end of menu item) */}
                {isCartItem && totalItems > 0 && !isCollapsed && (
                  <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1.5 text-[11px] font-bold text-white shadow-2xs">
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}