"use client"

import { Button } from "@/components/ui/button"
import { ArrowUpRight, Wallet, History, ArrowDownLeft } from "lucide-react"

interface WalletCardProps {
  cardProps?: {
    totalEarned?: number
    availableBalance?: number
    pendingBalance?: number
    onWithdraw?: () => void
  }
}

export default function WalletCard({ cardProps }: WalletCardProps) {


  return (
    <div className="w-full mt-6 rounded-sm border  p-3 text-card-foreground shadow-xs transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondarymain/10 text-secondarymain">
            <Wallet className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase ">
              Seller Wallet
            </h3>
            <p className="text-xs ">Manage payout balance</p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 rounded-sm text-xs  hover:text-foreground"
        >
          <History className="h-3.5 w-3.5" />
         Refresh Statement
        </Button>
      </div>

      <div className="my-4 rounded-sm p-4 border border-border/100">
        <span className="text-xs font-medium">
          Available for Withdrawal
        </span>
        <div className="mt-1 flex items-baseline justify-between gap-2">
          <p className="text-2xl font-bold">
            KSh 120
          </p>
          <Button
            onClick={cardProps?.onWithdraw}
            className="bg-[#1a1dca] hover:bg-[#141fb4] text-white font-semibold gap-1.5 shadow-sm py-6 px-3 rounded-xs"
          >
            Withdraw to M-Pesa
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}