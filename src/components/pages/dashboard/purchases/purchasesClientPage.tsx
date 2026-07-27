"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  ExternalLink, 
  Receipt, 
  Store, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  ArrowUpRight,
  ChevronRight,
  Download,
  PhoneCall
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

// Types matching your transaction schema
export interface PurchaseTransaction {
  id: string
  mpesaReceiptNumber: string
  merchantName: string
  merchantPhone: string
  productTitle: string
  productImage: string
  productId: string
  amount: number
  currency: string
  paymentMethod: "M-Pesa STK Push" | "M-Pesa Till" | "Card"
  status: "COMPLETED" | "PENDING" | "FAILED"
  createdAt: string
}

// Sample Data (Replace with API fetch from your backend/Prisma DB)
const MOCK_PURCHASES: PurchaseTransaction[] = [
  {
    id: "tx-101",
    mpesaReceiptNumber: "SJK48912KL",
    merchantName: "Nairobi Tech Hub",
    merchantPhone: "+254 712 345 678",
    productTitle: "Wireless Noise-Canceling Headphones",
    productImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
    productId: "prod-881",
    amount: 6500,
    currency: "KES",
    paymentMethod: "M-Pesa STK Push",
    status: "COMPLETED",
    createdAt: "2026-07-24T14:32:00Z",
  },
  {
    id: "tx-102",
    mpesaReceiptNumber: "SJK31049MM",
    merchantName: "Lavington Auto Spares",
    merchantPhone: "+254 722 987 654",
    productTitle: "Subaru WRX Hawkeye Aftermarket Cat-Back Exhaust",
    productImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop",
    productId: "prod-902",
    amount: 45000,
    currency: "KES",
    paymentMethod: "M-Pesa STK Push",
    status: "COMPLETED",
    createdAt: "2026-07-18T09:15:00Z",
  },
  {
    id: "tx-103",
    mpesaReceiptNumber: "SJK11002AB",
    merchantName: "Urban Thrift Kenya",
    merchantPhone: "+254 700 112 233",
    productTitle: "Vintage Denim Jacket",
    productImage: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop",
    productId: "prod-332",
    amount: 2800,
    currency: "KES",
    paymentMethod: "M-Pesa STK Push",
    status: "PENDING",
    createdAt: "2026-07-27T10:05:00Z",
  },
];

export default function PurchasesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<"ALL" | "COMPLETED" | "PENDING" | "FAILED">("ALL")
  const [selectedTx, setSelectedTx] = useState<PurchaseTransaction | null>(null)

  // Calculations
  const filteredPurchases = MOCK_PURCHASES.filter((item) => {
    const matchesSearch =
      item.productTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.merchantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.mpesaReceiptNumber.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "ALL" || item.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const totalSpent = MOCK_PURCHASES
    .filter((tx) => tx.status === "COMPLETED")
    .reduce((acc, curr) => acc + curr.amount, 0)

  const successfulTxCount = MOCK_PURCHASES.filter((tx) => tx.status === "COMPLETED").length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          {/* <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <ShoppingBag className="w-7 h-7 text-[#30B54A]" /> My Purchases
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Track all payments sent to merchants and view your transaction receipts.
          </p> */}
          <h3 className="text-xl dark:text-gray-100 font-semibold text-gray-800 lg:text-2xl">View and manage all your purchases in one place</h3>
            <p className="text-sm dark:text-gray-300 text-gray-500">Track all purchases you have done over the platform</p> 
        </div>

        <Link href="/products">
          <Button className="bg-[#30B54A] hover:bg-[#28993f] text-white py-6 px-6 rounded-xs">
            Explore Marketplace
          </Button>
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-white dark:bg-zinc-900/30 border border-gray-200 dark:border-zinc-800 rounded-xs shadow-xs space-y-2">
          <span className="text-xs font-semibold   text-gray-500 dark:text-gray-400">
            Total Money Paid
          </span>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            KES {totalSpent.toLocaleString()}
          </div>
          <p className="text-xs text-gray-500">Across all completed orders</p>
        </div>

        <div className="p-5 bg-white dark:bg-zinc-900/30 border border-gray-200 dark:border-zinc-800 rounded-xs shadow-xs space-y-2">
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
            Completed Orders
          </span>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {successfulTxCount}
          </div>
          <p className="text-xs text-emerald-600 dark:text-emerald-400">Verified via M-Pesa</p>
        </div>

        <div className="p-5 bg-white dark:bg-zinc-900/30 border border-gray-200 dark:border-zinc-800 rounded-xs shadow-xs space-y-2">
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
            Unique Merchants
          </span>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {new Set(MOCK_PURCHASES.map((p) => p.merchantName)).size}
          </div>
          <p className="text-xs text-gray-500">Sellers interacted with</p>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white dark:bg-zinc-900/40 p-4 border border-gray-200 dark:border-zinc-800 rounded-xs">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search by product, seller, or M-Pesa code (e.g. SJK48912KL)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 rounded-xs border-gray-200 dark:border-zinc-800"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-2 text-sm bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xs text-gray-700 dark:text-gray-200 focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="COMPLETED">Completed</option>
            <option value="PENDING">Pending</option>
            <option value="FAILED">Failed</option>
          </select>
        </div>
      </div>

      {/* Purchases List */}
      <div className="space-y-4">
        {filteredPurchases.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-zinc-900/30 border border-gray-200 dark:border-zinc-800 rounded-xs">
           I will add a lottie file here
            {/* <Receipt className="w-12 h-12 text-gray-400 mx-auto mb-3" /> */}
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">No purchases found</h3>
            <p className="text-sm text-gray-500 max-w-sm mx-auto mt-1">
              You haven't made any purchases matching your search filter.
            </p>
          </div>
        ) : (
          filteredPurchases.map((tx) => (
            <div
              key={tx.id}
              className="bg-white dark:bg-zinc-900/30 border border-gray-200 dark:border-zinc-800 rounded-xs p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-gray-300 dark:hover:border-zinc-700 transition-colors"
            >
              {/* Product & Merchant Info */}
              <div className="flex items-center gap-4 flex-1">
                <div className="relative w-16 h-16 rounded-xs overflow-hidden bg-gray-100 dark:bg-zinc-800 shrink-0 border border-gray-200 dark:border-zinc-800">
                  <Image
                    src={tx.productImage}
                    alt={tx.productTitle}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-gray-400">
                    {/* <Store className="w-3.5 h-3.5" /> */}
                    {tx.merchantName}
                  </span>

                  <h4 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white line-clamp-1">
                    {tx.productTitle}
                  </h4>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
                    <span>{new Date(tx.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                    <span>•</span>
                    <span className="font-mono bg-gray-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded-xs text-gray-700 dark:text-gray-300">
                      {tx.mpesaReceiptNumber}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Badge & Amount */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100 dark:border-zinc-800">
                <div className="text-left sm:text-right">
                  <div className="text-base font-bold text-gray-900 dark:text-white">
                    {tx.currency} {tx.amount.toLocaleString()}
                  </div>
                  
                  {/* Status Badge */}
                  <div className="mt-1">
                    {tx.status === "COMPLETED" && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-xs">
                        {/* <CheckCircle2 className="w-3 h-3" /> */}
                         Paid
                      </span>
                    )}
                    {tx.status === "PENDING" && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-xs">
                        <Clock className="w-3 h-3" /> Processing
                      </span>
                    )}
                    {tx.status === "FAILED" && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-2 py-0.5 rounded-xs">
                        <XCircle className="w-3 h-3" /> Failed
                      </span>
                    )}
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedTx(tx)}
                  className="rounded-xs gap-1 text-xs"
                >
                  Details <ChevronRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Detail Modal */}
      <Dialog open={!!selectedTx} onOpenChange={() => setSelectedTx(null)}>
        {selectedTx && (
          <DialogContent className="sm:max-w-md rounded-xs border-gray-200 dark:border-zinc-800">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {/* <Receipt className="w-5 h-5 text-[#30B54A]" /> */}
                 Payment Receipt
              </DialogTitle>
              <DialogDescription>
                Transaction reference: <span className="font-mono text-gray-900 dark:text-white">{selectedTx.mpesaReceiptNumber}</span>
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-2 text-sm">
              <div className="p-3 bg-gray-50 dark:bg-zinc-800/60 rounded-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-500">Merchant:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{selectedTx.merchantName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Merchant Contact:</span>
                  <a href={`tel:${selectedTx.merchantPhone}`} className="text-[#30B54A] hover:underline flex items-center gap-1">
                    <PhoneCall className="w-3 h-3" /> {selectedTx.merchantPhone}
                  </a>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Payment Method:</span>
                  <span className="font-medium text-gray-800 dark:text-gray-200">{selectedTx.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Date & Time:</span>
                  <span>{new Date(selectedTx.createdAt).toLocaleString()}</span>
                </div>
              </div>

              <div className="border-t border-b border-gray-100 dark:border-zinc-800 py-3 flex justify-between items-center">
                <span className="font-semibold text-gray-900 dark:text-white">Amount Paid:</span>
                <span className="text-lg font-bold text-[#30B54A]">
                  {selectedTx.currency} {selectedTx.amount.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <Link href={`/product/${selectedTx.productId}`} className="flex-1">
                <Button variant="outline" className="w-full rounded-xs text-xs gap-1">
                  View Product <ExternalLink className="w-3.5 h-3.5" />
                </Button>
              </Link>
              <Button
                onClick={() => setSelectedTx(null)}
                className="flex-1 bg-[#30B54A] hover:bg-[#28993f] text-white rounded-xs text-xs"
              >
                Close
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}