"use client"
import Link from "next/link"
import TransactionsTable from "@/components/tables/transactions"
import { ArrowRight, CreditCard, Calendar, Hash } from "lucide-react"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { getAllTransactions } from "@/actions/queries"
import TransactionsCard from "@/components/cards/buyers/transactionCard"

export default function TransactionsClientPage({ userId }: { userId?: string }) {
  const [transactions, setTransactions] = useState<any[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    async function fetchTransactions() {
      if (!userId) return
      setLoading(true)
      try {
        const res = await getAllTransactions({ userId })
        if (res.success && Array.isArray(res.transactions)) {
          setTransactions(res.transactions)
        } else {
          setTransactions([])
        }
      } catch (error) {
        console.error("Failed to fetch transactions:", error)
        setTransactions([])
      } finally {
        setLoading(false)
      }
    }

    fetchTransactions()
  }, [userId])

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

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">All Transactions</h2>
          <p className="text-sm text-muted-foreground">
            View and manage all payments made on the market
          </p>
        </div>
    <Link href="/market" className="cursor-pointer">
        <Button className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white cursor-pointer py-5 rounded-md">
          Make new Purchase
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
    </Link>
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="p-8 text-center text-muted-foreground animate-pulse">
          Loading transaction history...
        </div>
      ) : transactions.length === 0 ? (
        <div className="p-12 text-center border rounded-xl bg-card text-card-foreground">
          <p className="text-lg font-medium text-muted-foreground">No transactions found.</p>
          <p className="text-xs text-muted-foreground mt-1">
            Your completed M-Pesa payments will appear here.
          </p>
        </div>
      ) : (
        <>
          {/* MOBILE VIEW: Cards (Visible only on small screens) */}
          <div className="grid gap-4 block md:hidden">
           <TransactionsCard transactions={transactions}></TransactionsCard>
          </div>

          {/* DESKTOP VIEW: Table (Visible on md screens and above) */}
          <div className="hidden md:block border rounded-xl overflow-hidden bg-card text-card-foreground shadow-sm">
         <TransactionsTable transactions={transactions}></TransactionsTable>
          </div>
        </>
      )}
    </div>
  )
}