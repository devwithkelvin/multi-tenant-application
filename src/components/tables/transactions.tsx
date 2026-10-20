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
export default function TransactionsTable({transactions}:{transactions:any}){

    
    return(
        <div>
              <div className="hidden md:block border rounded-xl overflow-hidden bg-card text-card-foreground shadow-sm">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-muted/60 border-b font-medium text-muted-foreground">
                <tr>
                  <th className="p-4">Receipt / Req ID</th>
                  <th className="p-4">Payment Method</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date & Time</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {transactions.map((tx:any) => (
                  <tr key={tx.id} className="hover:bg-muted/30 transition-colors">
                    <td className="p-4 font-mono text-xs font-medium">
                      {tx.mpesaReceiptNumber || tx.checkoutRequestId || tx.id}
                    </td>
                    <td className="p-4">{tx.paymentMethod || "M-Pesa STK Push"}</td>
                    <td className="p-4 font-bold text-green-600 dark:text-green-400">
                      {tx.currency || "KES"} {tx.amount?.toLocaleString()}
                    </td>
                    <td className="p-4">{getStatusBadge(tx.status)}</td>
                    <td className="p-4 text-xs text-muted-foreground">
                      {new Date(tx.createdAt).toLocaleString(undefined, {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
    )
}