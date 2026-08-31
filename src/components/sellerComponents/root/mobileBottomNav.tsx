"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Store,
  ArrowUpRight,
  Box,
  Wallet,
  Settings,
} from "lucide-react"

export interface NavItem {
  title: string
  url: string
  icon: React.ReactNode
}

const navItems: NavItem[] = [
  {
    title: "Overview",
    url: "/sell",
    icon: <LayoutDashboard className="h-5 w-5" />,
  },
  {
    title: "Inventory",
    url: "/inventory",
    icon: <Store className="h-5 w-5" />,
  },
  {
    title: "List",
    url: "/list",
    icon: <ArrowUpRight className="h-5 w-5" />,
  },
  {
    title: "Orders",
    url: "/orders",
    icon: <Box className="h-5 w-5" />,
  },
  {
    title: "Wallet",
    url: "/wallet",
    icon: <Wallet className="h-5 w-5" />,
  }
]

export default function MobileBottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-100 bg-white/95 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/95 md:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const isActive =
            pathname === item.url ||
            (item.url !== "/" && pathname.startsWith(`${item.url}/`))

          return (
            <Link
              key={item.title}
              href={item.url}
              className={`flex flex-1 flex-col items-center justify-center gap-1 py-1 text-xs transition-colors ${
                isActive
                  ? "font-semibold text-secondarymain"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              <div
                className={`transition-transform ${
                  isActive ? "scale-110" : ""
                }`}
              >
                {item.icon}
              </div>
              <span className="truncate text-[10px] leading-none">
                {item.title}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}