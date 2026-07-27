import TransactionsComponent from "@/components/tables/transactions"
export default function TransactionsClientPage() {
    return (
        <div>
            <h3 className="text-xl dark:text-gray-100 font-semibold text-gray-800 lg:text-2xl">View all your transactions 🤑</h3>
            <p className="text-sm dark:text-gray-300 text-gray-500">Track all transactions you have done over the platform</p>
            <TransactionsComponent></TransactionsComponent>
        </div>
    )
}