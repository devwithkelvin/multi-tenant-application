"use server"

import axios from "axios"
import prisma from "@/lib/prisma"

// access token
export const getAuthorizationToken = async (): Promise<string> => {
  const AUTH_URL =
    process.env.DARAJA_AUTHORIZATION_URL ||
    "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials"

  const CONSUMER_KEY = process.env.CONSUMER_KEY
  const CONSUMER_SECRET = process.env.CONSUMER_SECRET

  if (!CONSUMER_KEY || !CONSUMER_SECRET) {
    throw new Error("Missing CONSUMER_KEY or CONSUMER_SECRET in environment variables.")
  }

  const auth = Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString("base64")

  try {
    const response = await axios.get(AUTH_URL, {
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
    })

    return response.data.access_token
  } catch (error: any) {
    console.error("Daraja Auth Error:", error.response?.data || error.message)
    throw new Error("OAuth Authorization failed with Safaricom Daraja.")
  }
}

// 2. get user details from DB
export const getUserInSession = async (userId: string) => {
  try {
    if (!userId) {
      return { status: "error", message: "User ID is required." }
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
    })

    const phone = user?.phone || user?.phone

    if (!user || !phone) {
      return {
        status: "error",
        message: "No phone number attached to this user account.",
      }
    }

    return {
      status: "success",
      phone: phone,
    }
  } catch (err: any) {
    console.error("getUserInSession Error:", err.message)
    return { status: "error", message: "Failed to query user record." }
  }
}

// Helper to format phone numbers to Safaricom standard (2547XXXXXXXX or 2541XXXXXXXX)
const formatPhoneNumber = (phone: string): string => {
  let cleaned = phone.replace(/\D/g, "")
  if (cleaned.startsWith("0")) {
    cleaned = "254" + cleaned.substring(1)
  } else if (cleaned.startsWith("7") || cleaned.startsWith("1")) {
    cleaned = "254" + cleaned
  } else if (cleaned.startsWith("+254")) {
    cleaned = cleaned.substring(1)
  }
  return cleaned
}

// 3. Complete STK Push Action
// export const stkPush = async (amount: number, userId: string, customPhone?: string) => {
//   try {
//     let targetPhone: any = customPhone

//     // Fetch from DB if custom phone is not passed from frontend
//     if (!targetPhone) {
//       const userRes = await getUserInSession(userId)
//       if (userRes.status !== "success" || !userRes.phone) {
//         return {
//           success: false,
//           message: userRes.message || "Phone number missing.",
//         }
//       }
//       targetPhone = userRes.phone
//     }

//     const formattedPhone = formatPhoneNumber(targetPhone)

//     // Match your custom env variable names
//     const SHORTCODE = process.env.APPLICATION_SHORTCODE || "174379"
//     const PASSKEY = process.env.APPLICATION_PASSKEY
//     const STK_URL =
//       process.env.DARAJA_STK_PUSH_URL ||
//       "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest"
//     const CALLBACK_URL =
//       process.env.DARAJA_CALLBACK_URL || "https://your-domain.com/api/payments/callback"

//     if (!PASSKEY) {
//       throw new Error("APPLICATION_PASSKEY missing in environment variables.")
//     }

//     // Format Timestamp: YYYYMMDDHHmmss
//     const date = new Date()
//     const timestamp =
//       date.getFullYear().toString() +
//       String(date.getMonth() + 1).padStart(2, "0") +
//       String(date.getDate()).padStart(2, "0") +
//       String(date.getHours()).padStart(2, "0") +
//       String(date.getMinutes()).padStart(2, "0") +
//       String(date.getSeconds()).padStart(2, "0")

//     // Password: Base64(Shortcode + Passkey + Timestamp)
//     const password = Buffer.from(`${SHORTCODE}${PASSKEY}${timestamp}`).toString("base64")

//     // Get OAuth Access Token
//     const accessToken = await getAuthorizationToken()

//     const payload = {
//       BusinessShortCode: SHORTCODE,
//       Password: password,
//       Timestamp: timestamp,
//       TransactionType: "CustomerPayBillOnline",
//       Amount: Math.ceil(amount),
//       PartyA: formattedPhone,
//       PartyB: SHORTCODE,
//       PhoneNumber: formattedPhone,
//       CallBackURL: CALLBACK_URL,
//       AccountReference: "UzaBuy Order",
//       TransactionDesc: "Payment for UzaBuy Checkout",
//     }

//     const response = await axios.post(STK_URL, payload, {
//       headers: {
//         Authorization: `Bearer ${accessToken}`,
//         "Content-Type": "application/json",
//       },
//     })

//     console.log("Daraja STK Push Response:", response.data)

//     if (response.data.ResponseCode === "0") {
//       //meaning succesfull payment
//       const checkoutRequestId = response.data.CheckoutRequestID
//       await prisma.transaction.create({
//         data: {
//           checkoutRequestId: checkoutRequestId,
//           userId: userId,
//           amount: Math.ceil(amount),
//           currency: "KES",
//           paymentMethod: "M-Pesa STK Push",
//           status: "PENDING",
//           phoneNumber: formattedPhone,
//         },
//       })
//       //making an entry into the orders table
//       await prisma.order.create({
//         data:{
//           buyerId:userId,
//           totalAmount:amount,
//           currency:"KES",
        

//         }
//       })
//       return {
//         success: true,
//         message: "STK Push sent! Enter your M-Pesa PIN on your phone.",
//         checkoutRequestId: response.data.CheckoutRequestID,
//         merchantRequestId: response.data.MerchantRequestID,
//       }
//     } else {
//       return {
//         success: false,
//         message: response.data.ResponseDescription || "Failed to trigger STK Push.",
//       }
//     }
//   } catch (error: any) {
//     const errorMsg =
//       error.response?.data?.errorMessage ||
//       error.response?.data?.ResponseDescription ||
//       error.message

//     console.error("STK Push Failed:", errorMsg)

//     return {
//       success: false,
//       message: errorMsg || "STK Push transaction error.",
//     }
//   }
// } 

export const stkPush = async (amount: number, userId: string, customPhone?: string) => {
  try {
    let targetPhone: any = customPhone

    // Fetch from DB if custom phone is not passed from frontend
    if (!targetPhone) {
      const userRes = await getUserInSession(userId)
      if (userRes.status !== "success" || !userRes.phone) {
        return {
          success: false,
          message: userRes.message || "Phone number missing.",
        }
      }
      targetPhone = userRes.phone
    }

    const formattedPhone = formatPhoneNumber(targetPhone)

    // Match your custom env variable names
    const SHORTCODE = process.env.APPLICATION_SHORTCODE || "174379"
    const PASSKEY = process.env.APPLICATION_PASSKEY
    const STK_URL =
      process.env.DARAJA_STK_PUSH_URL ||
      "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest"
    const CALLBACK_URL =
      process.env.DARAJA_CALLBACK_URL || "https://your-domain.com/api/payments/callback"

    if (!PASSKEY) {
      throw new Error("APPLICATION_PASSKEY missing in environment variables.")
    }

    // Format Timestamp: YYYYMMDDHHmmss
    const date = new Date()
    const timestamp =
      date.getFullYear().toString() +
      String(date.getMonth() + 1).padStart(2, "0") +
      String(date.getDate()).padStart(2, "0") +
      String(date.getHours()).padStart(2, "0") +
      String(date.getMinutes()).padStart(2, "0") +
      String(date.getSeconds()).padStart(2, "0")

    // Password: Base64(Shortcode + Passkey + Timestamp)
    const password = Buffer.from(`${SHORTCODE}${PASSKEY}${timestamp}`).toString("base64")

    // Get OAuth Access Token
    const accessToken = await getAuthorizationToken()

    const payload = {
      BusinessShortCode: SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      TransactionType: "CustomerPayBillOnline",
      Amount: Math.ceil(amount),
      PartyA: formattedPhone,
      PartyB: SHORTCODE,
      PhoneNumber: formattedPhone,
      CallBackURL: CALLBACK_URL,
      AccountReference: "UzaBuy Order",
      TransactionDesc: "Payment for UzaBuy Checkout",
    }

    const response = await axios.post(STK_URL, payload, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    })

    console.log("Daraja STK Push Response:", response.data)

    if (response.data.ResponseCode === "0") {
      const checkoutRequestId = response.data.CheckoutRequestID

      // Atomic DB transaction creating the Order and linking it directly to the Transaction
      await prisma.$transaction(async (tx) => {
        // 1. Create Order entry
        const newOrder = await tx.order.create({
          data: {
            buyerId: userId,
            totalAmount: Math.ceil(amount),
            currency: "KES",
            status: "PENDING",
          },
        })

        // 2. Create Transaction linked to orderId
        await tx.transaction.create({
          data: {
            checkoutRequestId: checkoutRequestId,
            userId: userId,
            orderId: newOrder.id,
            amount: Math.ceil(amount),
            currency: "KES",
            paymentMethod: "M-Pesa STK Push",
            status: "PENDING",
            phoneNumber: formattedPhone,
          },
        })
      })

      return {
        success: true,
        message: "STK Push sent! Enter your M-Pesa PIN on your phone.",
        checkoutRequestId: response.data.CheckoutRequestID,
        merchantRequestId: response.data.MerchantRequestID,
      }
    } else {
      return {
        success: false,
        message: response.data.ResponseDescription || "Failed to trigger STK Push.",
      }
    }
  } catch (error: any) {
    const errorMsg =
      error.response?.data?.errorMessage ||
      error.response?.data?.ResponseDescription ||
      error.message

    console.error("STK Push Failed:", errorMsg)

    return {
      success: false,
      message: errorMsg || "STK Push transaction error.",
    }
  }
}