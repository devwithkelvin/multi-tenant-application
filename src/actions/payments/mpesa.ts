"use server"
import { Request, Response } from "express"
import prisma from "@/lib/prisma"
import { useSession } from "@/lib/auth-client"
import axios from "axios"


//getting user in session to extract details such as number
const getUserInSession = async () => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: "8baL3nstE1bqDZqADx1kaT3FMCb0JIug"
      }
    })
    if (!user) {
      return {
        status: "error",
        message: `user not found`
      }
    }
    //when there is no error
    return {
      status: "success",
      user: user
    }
  } catch (err: any) {
    console.error(err.message);
    return {
      success: false,
      message: "error, user not found, to debug easily check the catch block"
    }
  }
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

    // Base64 encode Consumer Key and Consumer Secret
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

    // Re-throw so caller functions (e.g., STK Push) can catch it cleanly
    throw new Error(`Daraja Auth Error: ${errorMessage}`)
  }
}
//stk push 
export const stkPush = async (amount:number) => {
  try {
    const user=await getUserInSession();
    console.log([user.user?.phone,amount])
  } catch (error: any) {
        console.log(error.message);
      return {
      success: false,
      message: "error, user not found, to debug easily check the catch block"
    }
  }
}
//stk callback

