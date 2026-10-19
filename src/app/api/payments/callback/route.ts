import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function POST(req: Request) {
  try {
    const data = await req.json()
    console.log("M-Pesa Callback Payload:", JSON.stringify(data, null, 2))

    const callbackData = data?.Body?.stkCallback
    if (!callbackData) {
      return NextResponse.json({ ResultCode: 1, ResultDesc: "Invalid Payload" }, { status: 400 })
    }

    const resultCode = callbackData.ResultCode
    const checkoutRequestId = callbackData.CheckoutRequestID

    if (resultCode === 0) {
      //  Successful payments
      const items = callbackData.CallbackMetadata?.Item || []
      const mpesaReceiptNumber = items.find((item: any) => item.Name === "MpesaReceiptNumber")?.Value
      const amount = items.find((item: any) => item.Name === "Amount")?.Value
      const phoneNumber = items.find((item: any) => item.Name === "PhoneNumber")?.Value

      console.log(`Payment Success: ${mpesaReceiptNumber} | KSh ${amount} from ${phoneNumber}`)

      await prisma.transaction.update({
        where: { checkoutRequestId },
        data: {
          status: "COMPLETED", // Adjust if enum uses another name (e.g., COMPLETED)
          mpesaReceiptNumber: mpesaReceiptNumber?.toString(),
        },
      })
    } else {
      // Payment failed or cancelled by user (e.g., ResultCode 1032 for cancellation)
      console.log(`Payment Failed/Cancelled. ResultCode: ${resultCode}, Reason: ${callbackData.ResultDesc}`)

      // Update matching PENDING transaction in DB to FAILED
      await prisma.transaction.update({
        where: { checkoutRequestId },
        data: {
          status: "FAILED",
        },
      })
    }

    // Always respond with ResultCode 0 to acknowledge receipt to Safaricom
    return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" })
  } catch (error: any) {
    console.error("Callback Error:", error.message)
    return NextResponse.json({ ResultCode: 1, ResultDesc: "Internal Server Error" }, { status: 500 })
  }
}