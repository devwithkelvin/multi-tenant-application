import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Empty } from "@/components/ui/empty"
import { empty } from "../../../../public/images"
export default function Cart() {
    return (
        <div className="flex items-center justify-center h-screen">
            <div>
                <img className="w-screen md:w-100" src={empty.src} alt="" />
                <div className="text-center">
                    <h4 className="text-2xl mt-6">cart is empty</h4>
                    <p className="text-gray-600 dark:text-gray-200">Navigate to market to the market page.</p>
                    <Link href="/market">
                        <Button className="rounded-xs curdor-pointer w-full p-6 mt-8 bg-green-600">
                            Go To Shopping
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}