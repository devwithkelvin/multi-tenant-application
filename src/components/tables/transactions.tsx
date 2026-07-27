"use client"

import { useState } from "react"
import {
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Download,
  PhoneCall,
  CheckCircle2,
  Clock,
  XCircle,
  Smartphone,
  CreditCard,
  ChevronLeft,
  ChevronRight,
  Store,
} from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export interface Transaction {
  id: string
  mpesaReceiptNumber: string
  merchantName: string
  merchantPhone: string
  productTitle: string
  amount: number
  currency: string
  paymentMethod: "M-Pesa STK Push" | "M-Pesa Till" | "Card"
  status: "COMPLETED" | "PENDING" | "FAILED"
  createdAt: string
}

// Sample Data
const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "tx-101",
    mpesaReceiptNumber: "SJK48912KL",
    merchantName: "Nairobi Tech Hub",
    merchantPhone: "+254 712 345 678",
    productTitle: "Wireless Noise-Canceling Headphones",
    amount: 6500,
    currency: "KES",
    paymentMethod: "M-Pesa STK Push",
    status: "COMPLETED",
    createdAt: "2026-07-26T14:32:00Z",
  },
  {
    id: "tx-102",
    mpesaReceiptNumber: "SJK31049MM",
    merchantName: "Lavington Auto Spares",
    merchantPhone: "+254 722 987 654",
    productTitle: "Subaru WRX Hawkeye Aftermarket Cat-Back Exhaust",
    amount: 45000,
    currency: "KES",
    paymentMethod: "M-Pesa STK Push",
    status: "COMPLETED",
    createdAt: "2026-07-22T09:15:00Z",
  },
  {
    id: "tx-103",
    mpesaReceiptNumber: "SJK11002AB",
    merchantName: "Urban Thrift Kenya",
    merchantPhone: "+254 700 112 233",
    productTitle: "Vintage Denim Jacket",
    amount: 2800,
    currency: "KES",
    paymentMethod: "M-Pesa STK Push",
    status: "PENDING",
    createdAt: "2026-07-27T10:05:00Z",
  },
  {
    id: "tx-104",
    mpesaReceiptNumber: "SJK00291XC",
    merchantName: "Kilimani Electronics",
    merchantPhone: "+254 733 445 566",
    productTitle: "Mechanical Gaming Keyboard",
    amount: 8200,
    currency: "KES",
    paymentMethod: "Card",
    status: "FAILED",
    createdAt: "2026-07-20T16:40:00Z",
  },
]

export default function TransactionsComponent() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<"ALL" | "COMPLETED" | "PENDING" | "FAILED">("ALL")

  // Filter logic
  const filteredTransactions = MOCK_TRANSACTIONS.filter((tx) => {
    const matchesSearch =
      tx.productTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.merchantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.mpesaReceiptNumber.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "ALL" || tx.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="w-full space-y-4">
      {/* Controls Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search merchant, item, or code (e.g. SJK48912KL)..."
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
            className="px-3 py-2 text-sm bg-white dark:bg-zinc-900/30 border border-gray-200 dark:border-zinc-800 rounded-xs text-gray-700 dark:text-gray-200 focus:outline-none w-full sm:w-auto"
          >
            <option value="ALL">All Statuses</option>
            <option value="COMPLETED">Completed</option>
            <option value="PENDING">Pending</option>
            <option value="FAILED">Failed</option>
          </select>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 1. MOBILE CARD VIEW (Visible below 'md' breakpoint)        */}
      {/* ========================================================= */}
      <div className="block md:hidden space-y-3">
        {filteredTransactions.length === 0 ? (
          <div className="p-8 text-center text-gray-500 text-sm bg-white dark:bg-zinc-900/30 border border-gray-200 dark:border-zinc-800 rounded-xs">
            No transactions found matching your criteria.
          </div>
        ) : (
          filteredTransactions.map((tx) => (
            <div
              key={tx.id}
              className="p-4 bg-white dark:bg-zinc-900/30 border border-gray-200 dark:border-zinc-800 rounded-xs space-y-3 shadow-2xs"
            >
              {/* Card Header: Merchant, Receipt, and Action Menu */}
              <div className="flex items-start justify-between gap-2 border-b border-gray-100 dark:border-zinc-800/80 pb-2.5">
                <div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-900 dark:text-white">
                    <Store className="w-3.5 h-3.5 text-gray-400" />
                    {tx.merchantName}
                  </span>
                  <div className="text-[11px] font-mono text-gray-500 mt-0.5">
                    {tx.mpesaReceiptNumber}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Status Badge */}
                  {tx.status === "COMPLETED" && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-xs">
                      <CheckCircle2 className="w-3 h-3" /> Paid
                    </span>
                  )}
                  {tx.status === "PENDING" && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-xs">
                      <Clock className="w-3 h-3" /> Pending
                    </span>
                  )}
                  {tx.status === "FAILED" && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-2 py-0.5 rounded-xs">
                      <XCircle className="w-3 h-3" /> Failed
                    </span>
                  )}

                  {/* Options Dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger className="h-7 w-7 rounded-full inline-flex items-center justify-center hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-500 focus-visible:outline-none">
                      <MoreHorizontal className="h-4 w-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48 rounded-xs border-gray-200 dark:border-zinc-800">
                      <DropdownMenuLabel className="text-xs">Options</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-xs gap-2 cursor-pointer">
                        <Eye className="w-3.5 h-3.5 text-gray-500" /> View Receipt
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs gap-2 cursor-pointer">
                        <PhoneCall className="w-3.5 h-3.5 text-gray-500" /> Contact Merchant
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs gap-2 cursor-pointer">
                        <Download className="w-3.5 h-3.5 text-gray-500" /> Download PDF
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              {/* Product Title */}
              <p className="text-xs font-medium text-gray-800 dark:text-gray-200 line-clamp-2">
                {tx.productTitle}
              </p>

              {/* Card Footer: Method, Date, and Amount */}
              <div className="flex items-center justify-between pt-1 text-xs">
                <div className="space-y-0.5">
                  <div className="inline-flex items-center gap-1 text-gray-500">
                    {tx.paymentMethod.includes("M-Pesa") ? (
                      <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <CreditCard className="w-3.5 h-3.5 text-blue-600" />
                    )}
                    {tx.paymentMethod}
                  </div>
                  <div className="text-[11px] text-gray-400">
                    {new Date(tx.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs text-gray-400 block">Amount</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">
                    {tx.currency} {tx.amount.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ========================================================= */}
      {/* 2. DESKTOP TABLE VIEW (Visible on 'md' screens and up)    */}
      {/* ========================================================= */}
      <div className="hidden md:block rounded-xs border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/30 overflow-hidden shadow-xs">
        <Table>
          <TableHeader className="bg-gray-50/50 dark:bg-zinc-800/50">
            <TableRow className="border-gray-200 dark:border-zinc-800">
              <TableHead className="font-semibold text-xs text-gray-500">
                Receipt / Ref
              </TableHead>
              <TableHead className="font-semibold text-xs text-gray-500">
                Merchant & Product
              </TableHead>
              <TableHead className="font-semibold text-xs  text-gray-500">
                Method
              </TableHead>
              <TableHead className="font-semibold text-xs  text-gray-500">
                Date
              </TableHead>
              <TableHead className="font-semibold text-xs  text-gray-500 text-right">
                Amount
              </TableHead>
              <TableHead className="font-semibold text-xs  text-gray-500 text-center">
                Status
              </TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredTransactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-gray-500 text-sm">
                  No transactions found matching your criteria.
                </TableCell>
              </TableRow>
            ) : (
              filteredTransactions.map((tx) => (
                <TableRow
                  key={tx.id}
                  className="border-gray-200 dark:border-zinc-800 hover:bg-gray-50/50 dark:hover:bg-zinc-800/50"
                >
                  <TableCell className="font-mono text-xs font-semibold text-gray-900 dark:text-white">
                    {tx.mpesaReceiptNumber}
                  </TableCell>

                  <TableCell>
                    <div className="flex flex-col space-y-0.5">
                      <span className="text-xs font-semibold text-gray-900 dark:text-white">
                        {tx.merchantName}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
                        {tx.productTitle}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <span className="inline-flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-300">
                      {tx.paymentMethod.includes("M-Pesa") ? (
                        <Smartphone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <CreditCard className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      )}
                      {tx.paymentMethod}
                    </span>
                  </TableCell>

                  <TableCell className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {new Date(tx.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </TableCell>

                  <TableCell className="text-right font-bold text-xs text-gray-900 dark:text-white whitespace-nowrap">
                    {tx.currency} {tx.amount.toLocaleString()}
                  </TableCell>

                  <TableCell className="text-center">
                    {tx.status === "COMPLETED" && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-xs">
                        <CheckCircle2 className="w-3 h-3" /> Paid
                      </span>
                    )}
                    {tx.status === "PENDING" && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-xs">
                        <Clock className="w-3 h-3" /> Pending
                      </span>
                    )}
                    {tx.status === "FAILED" && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-2 py-0.5 rounded-xs">
                        <XCircle className="w-3 h-3" /> Failed
                      </span>
                    )}
                  </TableCell>

                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger className="h-8 w-8 rounded-full inline-flex items-center justify-center hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-500 dark:text-gray-400 focus-visible:outline-none cursor-pointer transition-colors">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Actions</span>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent align="end" className="w-48 rounded-xs border-gray-200 dark:border-zinc-800">
                        <DropdownMenuLabel className="text-xs">Options</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-xs gap-2 cursor-pointer">
                          <Eye className="w-3.5 h-3.5 text-gray-500" /> View Receipt
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-xs gap-2 cursor-pointer">
                          <PhoneCall className="w-3.5 h-3.5 text-gray-500" /> Contact Merchant
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-xs gap-2 cursor-pointer">
                          <Download className="w-3.5 h-3.5 text-gray-500" /> Download PDF
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Desktop Footer / Pagination Bar */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 dark:border-zinc-800 text-xs text-gray-500">
          <span>
            Showing <strong className="text-gray-900 dark:text-white">{filteredTransactions.length}</strong> of{" "}
            <strong className="text-gray-900 dark:text-white">{MOCK_TRANSACTIONS.length}</strong> transactions
          </span>

          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" className="h-7 w-7 p-0 rounded-xs" disabled>
              <ChevronLeft className="w-3.5 h-3.5" />
            </Button>
            <Button variant="outline" size="sm" className="h-7 w-7 p-0 rounded-xs" disabled>
              <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}