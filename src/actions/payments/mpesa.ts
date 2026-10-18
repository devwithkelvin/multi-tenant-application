"use server"

import prisma from "@/lib/prisma"
import axios from "axios"

export const getUserInSession = async (userId: string) => {
  try {
    if (!userId) {
      return {
        status: "error",
        message: "User ID is required",
      }
    }

    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        id: true,
        phone: true, 
      },
    })

    if (!user || !user.phone) {
      return {
        status: "error",
        message: "User or user phone number not found",
      }
    }

    return {
      status: "success",
      phone: user.phone,
    }
  } catch (err: any) {
    console.error("getUserInSession Error:", err.message)
    return {
      status: "error",
      message: "Database query failed",
    }
  }
}


const formatPhoneNumber = (phone: string): string => {
  let cleaned = phone.replace(/\D/g, "") 
  if (cleaned.startsWith("0")) {
    cleaned = "254" + cleaned.substring(1)
  } else if (cleaned.startsWith("7") || cleaned.startsWith("1")) {
    cleaned = "254" + cleaned
  }
  return cleaned
}

export const getAuthorizationToken = async (): Promise<string> => {
  try {
    const AUTH_URL =
      process.env.DARAJA_AUTHORIZATION_URL ||
      "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials"
    const CONSUMER_KEY = process.env.CONSUMER_KEY
    const CONSUMER_SECRET = process.env.CONSUMER_SECRET

    if (!CONSUMER_KEY || !CONSUMER_SECRET) {
      throw new Error("Missing DARAJA CONSUMER_KEY or CONSUMER_SECRET in environment variables.")
    }


    const auth = Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString("base64")

    const response = await axios.get(AUTH_URL, {
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
    })

    const accessToken: string = response.data.access_token

    if (!accessToken) {
      throw new Error("Access token missing in Safaricom Daraja response payload.")
    }
    console.log(accessToken)
    return accessToken
  } catch (error: any) {
    const errorMessage = error.response?.data?.errorMessage || error.message
    console.error("Daraja OAuth Authorization Failed:", errorMessage)


    throw new Error(`Daraja Auth Error: ${errorMessage}`)
  }
}





// stkush Server Action
export const stkPush = async (amount: number, userId: string) => {
  try {
    // Get phone number for the user
    const userRes = await getUserInSession(userId)

    if (userRes.status !== "success" || !userRes.phone) {
      return {
        success: false,
        message: userRes.message || "Failed to retrieve phone number",
      }
    }

    const formattedPhone = formatPhoneNumber(userRes.phone)
    console.log(`Initiating STK Push for KSh ${amount} to ${formattedPhone}`)

    // TODO: Obtain Daraja OAuth Token & Send POST request to Safaricom STK Push endpoint
    // const token = await getAuthorizationToken()
    // const response = await axios.post(...)

    return {
      success: true,
      message: "STK push initiated successfully",
      phone: formattedPhone,
      amount,
    }
  } catch (error: any) {
    console.error("STK Push Error:", error.message)
    return {
      success: false,
      message: error.message || "STK Push failed",
    }
  }
}

