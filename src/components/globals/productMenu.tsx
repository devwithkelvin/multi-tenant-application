// "use client"

// import { MoreVertical, Trash2, Eye,MessageCircle } from "lucide-react"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,

// } from "@/components/ui/dropdown-menu"
// import { Button } from "@/components/ui/button"


// interface ProductMenuProps {
//   onView?: () => void
//   onDelete?: () => void
// }

// export default function ProductMenu({ onView, onDelete }: ProductMenuProps) {
//   return (
//     <DropdownMenu>
//       <DropdownMenuTrigger>
//         <Button
//           variant="ghost"
//           size="icon"
//           className="h-8 w-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 focus-visible:ring-0"
//         >
//           <MoreVertical className="h-4 w-4" />
//           <span className="sr-only">Open menu</span>
//         </Button>
//       </DropdownMenuTrigger>

//       <DropdownMenuContent align="end" className="w-44 rounded-xs shadow-xs border border-gray-200 dark:border-zinc-900 p-1">
//         <DropdownMenuItem
//           onClick={onView}
//           className="flex items-center gap-2 text-xs font-medium cursor-pointer rounded-lg py-2 text-gray-700 dark:text-gray-200 focus:bg-gray-100 dark:focus:bg-gray-800"
//         >
//           <MessageCircle className="h-4 w-4 text-gray-500" />
//           <span>Message Seller</span>
//         </DropdownMenuItem>
//             <DropdownMenuItem
//           onClick={onView}
//           className="flex items-center gap-2 text-xs font-medium cursor-pointer rounded-lg py-2 text-gray-700 dark:text-gray-200 focus:bg-gray-100 dark:focus:bg-gray-800"
//         >
//           <Eye className="h-4 w-4 text-gray-500" />
//           <span>View Details</span>
//         </DropdownMenuItem>

//         <DropdownMenuItem
//           onClick={onDelete}
//           className="flex items-center gap-2 text-xs font-medium cursor-pointer rounded-lg py-2 text-red-600 dark:text-red-400 focus:bg-red-50 dark:focus:bg-red-950/40 focus:text-red-600"
//         >
//           <Trash2 className="h-4 w-4" />
//           <span>Remove Item</span>
//         </DropdownMenuItem>
//       </DropdownMenuContent>
//     </DropdownMenu>
//   )
// }

"use client"

import { MoreVertical, Trash2, Eye, MessageCircle } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface ProductMenuProps {
  onView?: () => void
  onDelete?: () => void
}

export default function ProductMenu({ onView, onDelete }: ProductMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="h-8 w-8 rounded-full inline-flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 focus-visible:outline-none transition-colors cursor-pointer">
        <MoreVertical className="h-4 w-4" />
        <span className="sr-only">Open menu</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-44 rounded-xs shadow-xs border border-gray-200 dark:border-zinc-900 p-1">
        <DropdownMenuItem
          onClick={onView}
          className="flex items-center gap-2 text-xs font-medium cursor-pointer rounded-lg py-2 text-gray-700 dark:text-gray-200 focus:bg-gray-100 dark:focus:bg-gray-800"
        >
          <MessageCircle className="h-4 w-4 text-gray-500" />
          <span>Message Seller</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={onView}
          className="flex items-center gap-2 text-xs font-medium cursor-pointer rounded-lg py-2 text-gray-700 dark:text-gray-200 focus:bg-gray-100 dark:focus:bg-gray-800"
        >
          <Eye className="h-4 w-4 text-gray-500" />
          <span>View Details</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={onDelete}
          className="flex items-center gap-2 text-xs font-medium cursor-pointer rounded-lg py-2 text-red-600 dark:text-red-400 focus:bg-red-50 dark:focus:bg-red-950/40 focus:text-red-600"
        >
          <Trash2 className="h-4 w-4" />
          <span>Remove Item</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}