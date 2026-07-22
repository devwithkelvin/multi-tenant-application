import { email, z } from "zod"

const getEmailSchema = () =>(
    z.string().min(1,"Email is required").email()
)

const getPasswordSchema = (type:"password" | "confirmPassword" | "newPassword" | "currentPassword")=>(
    z.string().min(8, `${type} must be at least 8 characters`).max(32, `${type} cannot exceed 32 characters`)
)
export const signUpSchema = z.object({
    username: z.string().min(2,"username is required").max(50),
    email:getEmailSchema(),
    password:getPasswordSchema("password"),
    confirmPassword:getPasswordSchema("confirmPassword")
}).refine((data)=>data.password === data.confirmPassword,{
    message:"passwords do not match",
    //pinPoints where the error should be shown
    path:["confirmPassword"]
})

export const resetPasswordSchema = z.object({
    password:getPasswordSchema("newPassword"),
    confirmPassword:getPasswordSchema("confirmPassword")
}).refine((data)=>data.password === data.confirmPassword,{
    message:"passwords do not match",
    //pinPoints where the error should be shown
    path:["confirmPassword"]
})

export const signInSchema = z.object({
    password:getPasswordSchema("password"),
    email:getEmailSchema()
})

export const ForgotPasswordSchema = z.object({
    email:getEmailSchema()
})


