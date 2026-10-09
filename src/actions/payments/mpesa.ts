"use server"
import {Request,Response} from "express"
import axios from "axios"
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
export const stkPush = async (req:Request,res:Response) => {
    try {
        const{phone,amount,accountReference,transactionDesc}=req.body
        if(!phone || !amount){
            return res.status(400).json({
                status:"error",
                message:"phone number and amount required!"
            })
        }
    
    } catch (error: any) {
  console.error("payments initiation failed" + error.message);
        return {
            status: "error",
            message: "payments function nested failed"
        }
    }
}
//stk callback

