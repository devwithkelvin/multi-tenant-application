"use client"

import React, { useState, useEffect } from "react"
import { Doughnut } from "react-chartjs-2"
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js"
import { DollarSign, ShoppingBag, Tag, Plus, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { getShopStats } from "@/actions/product"

ChartJS.register(ArcElement, Tooltip, Legend)

export default function SellClientPage() {
  const [allItems, setAllItems] = useState<number>(0)

  useEffect(() => {
    const fetchFn = async () => {
      try {
        const stats = await getShopStats()
        if (stats?.data) {
          setAllItems(stats.data.length)
        }
      } catch (error: any) {
        console.log("error in getting stats " + error)
      }
    }
    fetchFn()
  }, [])

  const metrics = {
    totalListings: allItems,
    totalSales: 6,
    totalIncome: 45000,
  }

  const chartData = {
    labels: ["Active Listings", "Completed Sales"],
    datasets: [
      {
        data: [metrics.totalListings, metrics.totalSales],
        backgroundColor: ["#2563EB", "#30B54A"], // Royal Blue & UzaBuy Emerald Green
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        cornerRadius: 8,
      },
    },
    cutout: "75%",
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            Hi Humphrey 🙋‍♂️, Welcome to your shop Dashboard
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            View all metrics about your shop in a centralized dashboard.
          </p>
        </div>
        <Button className="bg-[#092e94] hover:bg-[#092981] text-white font-semibold gap-2 py-5 px-5 rounded-xs shadow-xs">
          <Plus className="w-5 h-5" />
          Post New Item
        </Button>
      </div>
      <Separator />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white dark:bg-zinc-900/20 border border-gray-100 dark:border-zinc-900 p-5 rounded-xs shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-200">
              Total Revenue
            </span>
          </div>
          <p className="text-xl font-black text-gray-900 dark:text-white">
            KSh {metrics.totalIncome.toLocaleString("en-KE")}
          </p>
          <p className="text-xs dark:text-gray-300 text-gray-500">All money in the wallet</p>
        </div>

        <div className="bg-white dark:bg-zinc-900/20 border border-gray-100 dark:border-zinc-900 p-5 rounded-xs shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold dark:text-gray-100 text-gray-500">
              Completed Sales
            </span>
          </div>
          <p className="text-xl font-black text-gray-900 dark:text-white">
            {metrics.totalSales} items
          </p>
          <span className="text-xs dark:text-gray-200 text-gray-500">Successful seller orders</span>
        </div>

        <div className="bg-white dark:bg-zinc-900/20 border border-gray-200 dark:border-zinc-900 p-5 rounded-xs shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold dark:text-gray-100 text-gray-500">
              Active Listings
            </span>
          </div>
          <p className="text-xl font-black text-gray-900 dark:text-white">
            {allItems} items
          </p>
          <span className="text-xs dark:text-gray-300 text-gray-500">Published on UzaBuy marketplace</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white dark:bg-zinc-900/20 border border-gray-200 dark:border-zinc-900/20 p-6 rounded-xs shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white">
              Inventory Ratio
            </h4>
            <span className="text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2.5 py-1 rounded-full">
              Real-time
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8 py-4">
            {/* Chart Canvas */}
            <div className="relative w-48 h-48 flex-shrink-0 flex items-center justify-center">
              <Doughnut data={chartData} options={chartOptions} />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-extrabold text-gray-900 dark:text-white">
                  {allItems + metrics.totalSales}
                </span>
                <span className="text-[10px] text-gray-500 uppercase font-semibold">
                  Total Items
                </span>
              </div>
            </div>

            <div className="flex-1 w-full space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xs bg-gray-50 dark:bg-zinc-800/40 border border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#30B54A]" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Completed Sales
                  </span>
                </div>
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  {metrics.totalSales}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xs bg-gray-50 dark:bg-zinc-800/40 border border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#2563EB]" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Active Listings
                  </span>
                </div>
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  {allItems}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-gradient-to-br from-[#30B54A]/10 via-emerald-500/5 to-transparent border border-[#30B54A]/20 p-6 rounded-xs space-y-4">
          <h4 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
            💡 Seller Growth Tip
          </h4>
          <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
            Products with clear photos and responsive WhatsApp communication sell up to 3x faster on UzaBuy. Keep your stock quantity updated regularly.
          </p>
        </div>
      </div>
    </div>
  )
}