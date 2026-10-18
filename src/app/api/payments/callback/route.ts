import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const data = await req.json()
    console.log("M-Pesa Callback Payload:", JSON.stringify(data, null, 2))

    const callbackData = data.Body.stkCallback
    const resultCode = callbackData.ResultCode
    const checkoutRequestId = callbackData.CheckoutRequestID

    if (resultCode === 0) {
      // Payment Successful!
      // Extract Metadata (MpesaReceiptNumber, Amount, PhoneNumber)
      const items = callbackData.CallbackMetadata.Item
      const mpesaReceiptNumber = items.find((item: any) => item.Name === "MpesaReceiptNumber")?.Value
      const amount = items.find((item: any) => item.Name === "Amount")?.Value
      const phoneNumber = items.find((item: any) => item.Name === "PhoneNumber")?.Value

      console.log(`Payment Success: ${mpesaReceiptNumber} - KSh ${amount} from ${phoneNumber}`)

      // TODO: Update order status to PAID in Prisma DB using checkoutRequestId
    } else {
      // Payment failed or cancelled by user
      console.log(`Payment Failed/Cancelled. ResultCode: ${resultCode}, Reason: ${callbackData.ResultDesc}`)
      // TODO: Update order status to FAILED in Prisma DB
    }

    // Always respond with ResultCode 0 to acknowledge receipt to Safaricom
    return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" })
  } catch (error: any) {
    console.error("Callback Error:", error.message)
    return NextResponse.json({ ResultCode: 1, ResultDesc: "Internal Server Error" }, { status: 500 })
  }
}