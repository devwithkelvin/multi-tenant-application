// import {
//     Breadcrumb,
//     BreadcrumbItem,
//     BreadcrumbLink,
//     BreadcrumbList,
//     BreadcrumbPage,
//     BreadcrumbSeparator,
// } from "@/components/ui/breadcrumb"
// import {
//     SidebarInset,
//     SidebarProvider,
//     SidebarTrigger,
// } from "@/components/ui/sidebar"
// import { Separator } from "@base-ui/react"
// import { ModeToggle } from "@/components/globals/themeToggle"
// export default function SellerSiteHeader() {
//     return (

//         <header className="sticky top-0 z-50 flex h-16 w-full shrink-0 items-center justify-between border-b bg-background/95 px-4 backdrop-blur transition-[height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
//             <div className="flex items-center gap-2 px-4">
//                 <SidebarTrigger className="-ml-1" />
//                 <Separator
//                     orientation="vertical"
//                     className="mr-2 data-vertical:h-4 data-vertical:self-auto"
//                 />
//                 <Breadcrumb>
//                     <BreadcrumbList>
//                         <BreadcrumbItem className="hidden md:block">
//                             <BreadcrumbLink href="#">
//                                 Build Your Application
//                             </BreadcrumbLink>
//                         </BreadcrumbItem>
//                         <BreadcrumbSeparator className="hidden md:block" />
//                         <BreadcrumbItem>
//                             <BreadcrumbPage>Data Fetching</BreadcrumbPage>
//                         </BreadcrumbItem>
//                     </BreadcrumbList>
//                 </Breadcrumb>
//             </div>
//             <ModeToggle></ModeToggle>
//         </header>

//     )
// }
"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"

import { ModeToggle } from "@/components/globals/themeToggle"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

export default function SellerSiteHeader() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const pathSegments = pathname.split("/").filter(Boolean)

  const avatarUrl =
    "https://api.dicebear.com/7.x/initials/svg?seed=HUM&backgroundColor=30b54a&fontFamily=Arial&bold=true"

  return (
    <header className="sticky top-0 z-50 flex h-16 w-full shrink-0 items-center justify-between border-b bg-background/95 px-4 backdrop-blur transition-[height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
      <div className="flex items-center gap-2 min-w-0 flex-1 mr-2">
        <SidebarTrigger className="-ml-1 flex-shrink-0" />
        <Separator orientation="vertical" className="mr-2 h-8 flex-shrink-0" />

        <Breadcrumb className="min-w-0">
          <BreadcrumbList className="flex-nowrap">
            {pathSegments.length === 0 && (
              <BreadcrumbItem>
                <BreadcrumbPage>Home</BreadcrumbPage>
              </BreadcrumbItem>
            )}

            {/* --- MOBILE VIEW (Truncated with Ellipsis if > 2 segments) --- */}
            {pathSegments.length > 2 && (
              <div className="flex sm:hidden items-center gap-1.5 min-w-0">
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbEllipsis />
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem className="min-w-0">
                  <BreadcrumbPage className="truncate max-w-[120px] font-medium">
                    {pathSegments[pathSegments.length - 1]
                      .replace(/[-_]/g, " ")
                      .replace(/\b\w/g, (char) => char.toUpperCase())}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </div>
            )}

            {/* Mobile rendering for 1 or 2 segments */}
            {pathSegments.length > 0 && pathSegments.length <= 2 && (
              <div className="flex sm:hidden items-center gap-1.5 min-w-0">
                {pathSegments.map((segment, index) => {
                  const isLast = index === pathSegments.length - 1
                  const href = `/${pathSegments.slice(0, index + 1).join("/")}`
                  const formattedLabel = segment
                    .replace(/[-_]/g, " ")
                    .replace(/\b\w/g, (char) => char.toUpperCase())

                  return (
                    <React.Fragment key={`mobile-${href}`}>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem className="min-w-0">
                        {isLast ? (
                          <BreadcrumbPage className="truncate max-w-[120px]">
                            {formattedLabel}
                          </BreadcrumbPage>
                        ) : (
                          <Link
                            href={href}
                            className="transition-colors hover:text-foreground truncate max-w-[80px] block"
                          >
                            {formattedLabel}
                          </Link>
                        )}
                      </BreadcrumbItem>
                    </React.Fragment>
                  )
                })}
              </div>
            )}

            {/* --- DESKTOP VIEW (Full path rendering) --- */}
            <div className="hidden sm:flex items-center gap-1.5">
              {pathSegments.map((segment, index) => {
                const isLast = index === pathSegments.length - 1
                const href = `/${pathSegments.slice(0, index + 1).join("/")}`
                const formattedLabel = segment
                  .replace(/[-_]/g, " ")
                  .replace(/\b\w/g, (char) => char.toUpperCase())

                return (
                  <React.Fragment key={`desktop-${href}`}>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      {isLast ? (
                        <BreadcrumbPage className="max-w-[200px] truncate md:max-w-none">
                          {formattedLabel}
                        </BreadcrumbPage>
                      ) : (
                        <Link
                          href={href}
                          className="transition-colors hover:text-foreground"
                        >
                          {formattedLabel}
                        </Link>
                      )}
                    </BreadcrumbItem>
                  </React.Fragment>
                )
              })}
            </div>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <div className="relative h-8 w-8 rounded-xs overflow-hidden border border-border shadow-xs flex-shrink-0">
          <Image
            src={avatarUrl}
            alt="KN Avatar"
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        <ModeToggle />
      </div>
    </header>
  )
}