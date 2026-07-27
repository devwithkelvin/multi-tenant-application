// "use client"

// import { useState } from "react"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { AlertTriangle, Trash2 } from "lucide-react"

// interface ClearCartModalProps {
//   onClearCart: () => void
//   trigger?: React.ReactNode
// }

// export default function ClearCartModal({ onClearCart, trigger }: ClearCartModalProps) {
//   const [open, setOpen] = useState(false)
//   const [confirmationInput, setConfirmationInput] = useState("")

//   const isConfirmed = confirmationInput.trim().toLowerCase() === "clear"

//   const handleClear = () => {
//     if (!isConfirmed) return
//     onClearCart()
//     setConfirmationInput("")
//     setOpen(false)
//   }

//   const handleOpenChange = (newOpen: boolean) => {
//     setOpen(newOpen)
//     if (!newOpen) {
//       setConfirmationInput("") // Reset input when closed
//     }
//   }

//   return (
//     <Dialog open={open} onOpenChange={handleOpenChange}>
//       <DialogTrigger >
//         {trigger || (
//           <Button
//             variant="outline"
//             size="sm"
//             className="text-red-500 py-6  hover:text-red-600 rounded-xs px-6 hover:bg-red-50 dark:hover:bg-red-950/30"
//           >
//             Clear Cart
//           </Button>
//         )}
//       </DialogTrigger>

//       <DialogContent className="sm:max-w-md rounded-xs border-gray-200 dark:border-gray-800">
//         <DialogHeader className="space-y-3">
//           <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-950/50 flex items-center justify-center text-red-600 dark:text-red-400">
//             <AlertTriangle className="w-6 h-6" />
//           </div>
//           <DialogTitle className="text-xl font-bold text-gray-900 dark:text-white">
//             Are you sure you want to clear your cart?
//           </DialogTitle>
//           <DialogDescription className="text-sm text-gray-500 dark:text-gray-400">
//             This action will permanently remove all items from your shopping cart. To confirm, type{" "}
//             <span className="font-semibold text-gray-900 dark:text-white">clear</span> below.
//           </DialogDescription>
//         </DialogHeader>

//         <div className="py-2">
//           <Input
//             type="text"
//             placeholder='Type "clear" to confirm'
//             value={confirmationInput}
//             onChange={(e) => setConfirmationInput(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter" && isConfirmed) {
//                 handleClear()
//               }
//             }}
//             className="rounded-xs border-gray-300 dark:border-gray-700 focus-visible:ring-[#30B54A]"
//             autoFocus
//           />
//         </div>

//         <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-5">
//           <Button
//             type="button"
//             variant="outline"
//             onClick={() => setOpen(false)}
//             className="rounded-xs"
//           >
//             Cancel
//           </Button>
//           <Button
//             type="button"
//             variant="destructive"
//             disabled={!isConfirmed}
//             onClick={handleClear}
//             className="rounded-xs text-white gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-50"
//           >
//             <Trash2 className="w-4 h-4" />
//             Clear Everything
//           </Button>
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   )
// }


"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertTriangle, Trash2 } from "lucide-react"

interface ClearCartModalProps {
  onClearCart: () => void
  trigger?: React.ReactNode
}

export default function ClearCartModal({ onClearCart, trigger }: ClearCartModalProps) {
  const [open, setOpen] = useState(false)
  const [confirmationInput, setConfirmationInput] = useState("")

  const isConfirmed = confirmationInput.trim().toLowerCase() === "clear"

  const handleClear = () => {
    if (!isConfirmed) return
    onClearCart()
    setConfirmationInput("")
    setOpen(false)
  }

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen)
    if (!newOpen) {
      setConfirmationInput("")
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {/* 
        If trigger is provided, render it. 
        Otherwise style DialogTrigger directly so no extra <Button> is nested inside.
      */}
      {trigger ? (
        <DialogTrigger>{trigger}</DialogTrigger>
      ) : (
        <DialogTrigger className="inline-flex items-center justify-center text-sm font-medium border border-gray-200 dark:border-gray-800 text-red-500 hover:text-red-600 rounded-xs px-6 py-2.5 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer">
          Clear Cart
        </DialogTrigger>
      )}

      <DialogContent className="sm:max-w-md rounded-xs border-gray-200 dark:border-gray-800">
        <DialogHeader className="space-y-3">
          <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-950/50 flex items-center justify-center text-red-600 dark:text-red-400">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <DialogTitle className="text-xl font-bold text-gray-900 dark:text-white">
            Are you sure you want to clear your cart?
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-500 dark:text-gray-400">
            This action will permanently remove all items from your shopping cart. To confirm, type{" "}
            <span className="font-semibold text-gray-900 dark:text-white">clear</span> below.
          </DialogDescription>
        </DialogHeader>

        <div className="py-2">
          <Input
            type="text"
            placeholder='Type "clear" to confirm'
            value={confirmationInput}
            onChange={(e) => setConfirmationInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && isConfirmed) {
                handleClear()
              }
            }}
            className="rounded-xs border-gray-300 dark:border-gray-700 focus-visible:ring-[#30B54A]"
            autoFocus
          />
        </div>

        <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-5">
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            className="rounded-xs"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={!isConfirmed}
            onClick={handleClear}
            className="rounded-xs text-white gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
            Clear Everything
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}