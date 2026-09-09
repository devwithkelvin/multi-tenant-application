import WalletCard from "@/components/cards/sellers/walletCard"
export default function WalletClientPage() {
    return (
        <div className="p-2 md:p-4">
            <h3 className="text-2xl p-2 font-bold text-gray-900 dark:text-white">
                Hi 🙋‍♂️, Welcome to your wallet
            </h3>
            <p className="mt-3 p-2 text-gray-600 dark:text-gray-200">View the total amount of money in the site, withdraw and transfer funds to your phone number.</p>
      <WalletCard></WalletCard>
        </div>
    )

}