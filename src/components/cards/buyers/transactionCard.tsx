"use client"

import { CreditCard, Calendar, Store } from "lucide-react"

// Helper function to render status badges
const getStatusBadge = (status: string) => {
  const isSuccess = status === "COMPLETED" || status === "SUCCESS" || status === "PAID"
  const isPending = status === "PENDING"

  return (
    <span
      className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${
        isSuccess
          ? "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400 border border-green-200 dark:border-green-900"
          : isPending
          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-950/40 dark:text-yellow-400 border border-yellow-200 dark:border-yellow-900"
          : "bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-400 border border-red-200 dark:border-red-900"
      }`}
    >
      {status}
    </span>
  )
}

export default function TransactionsCard({ transactions }: { transactions: any[] }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="p-6 text-center border rounded-xl bg-card text-muted-foreground text-sm">
        No transactions recorded yet.
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      {transactions.map((tx) => {
        // Extract product and seller info from nested order relations
        const firstItem = tx.order?.items?.[0]
        const productName = firstItem?.product?.title || "Market Item"
        const sellerName =
          firstItem?.seller?.user?.name ||
          firstItem?.seller?.storeName ||
          "Marketplace Seller"

        return (
          <div
            key={tx.id}
            className="border rounded-xl p-4 bg-card text-card-foreground shadow-sm space-y-3"
          >
            {/* Top Row: Receipt & Status */}
            <div className="flex justify-between items-start border-b pb-2">
              <div>
                <span className="text-[10px] uppercase font-semibold text-muted-foreground tracking-wider block">
                  Receipt / Req ID
                </span>
                <p className="font-mono text-xs font-medium">
                  {tx.mpesaReceiptNumber || tx.checkoutRequestId || tx.id}
                </p>
              </div>
              {getStatusBadge(tx.status)}
            </div>

            {/* Middle Row: Product, Seller, and Date */}
            <div className="space-y-1.5">
              <p className="text-sm font-semibold flex items-center gap-1.5">
                <CreditCard className="h-4 w-4 text-muted-foreground" />
                {productName}
              </p>

              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Store className="h-3.5 w-3.5 text-green-600 dark:text-green-400" />
                Seller: <span className="font-medium text-foreground">{sellerName}</span>
              </p>

              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {new Date(tx.createdAt).toLocaleString(undefined, {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
            </div>

            {/* Bottom Row: Total Amount */}
            <div className="flex justify-between items-center border-t pt-2 mt-2">
              <span className="text-xs font-medium text-muted-foreground">Total Paid</span>
              <p className="text-base font-bold text-green-600 dark:text-green-400">
                {tx.currency || "KES"} {tx.amount?.toLocaleString()}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}