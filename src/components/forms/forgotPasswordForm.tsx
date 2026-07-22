"use client"
import Link from "next/link"
import { useState } from "react"
// import GoogleAuthentication from "../globals/socials"
import { resetPassword } from "../../../public/images"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { signInImage } from "../../../public/images"
import { Button } from "@/components/ui/button"
import { signIn } from "@/lib/auth-client"
import { Card, CardContent } from "@/components/ui/card"
import { requestPasswordReset } from "@/lib/auth-client"
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function ForgotPasswordForm({
    className,
    ...props
}: React.ComponentProps<"div">) {
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            const formData = new FormData(e.currentTarget)
            const data = Object.fromEntries(formData)

            const email = data.email as string

            // const res = await signIn.email({
            //     email: email,
            // })
            const res=await requestPasswordReset({
                email:email
            })

            if (res.error) {
                alert("Something went wrong")
                console.log(res.error)
            } else {
                console.log("Authentication successful")
            }
        } catch (err) {
            console.error(err)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
            <div
                className={cn("flex w-full max-w-4xl flex-col gap-6", className)}
                {...props}
            >
                <Card className="overflow-hidden p-0">
                    <CardContent className="grid p-0 md:grid-cols-2">
                        <form onSubmit={handleSubmit} className="p-6 md:p-8">
                            <FieldGroup>
                                <div className="flex flex-col items-center gap-2 text-center">
                                    <h1 className="text-2xl font-bold">Forgot you password? <span className="text-green-500">Relaax</span></h1>
                                    <p className="text-balance text-muted-foreground">
                                        Recorver your account right away
                                    </p>
                                </div>



                                <Field>
                                    <FieldLabel htmlFor="email">Email</FieldLabel>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="m@example.com"
                                        required
                                        disabled={isLoading}
                                    />
                                </Field>

               

                                <Field>
                                    <Button
                                        className="w-full dark:text-black bg-[#30B54A]"
                                        type="submit"
                                        disabled={isLoading}
                                    >
                                       Recorver Account
                                    </Button>
                                </Field>

                             

                                <Field>
                                    {/* <GoogleAuthentication></GoogleAuthentication> */}
                                </Field>

                                <FieldDescription className="text-center">
                                     <a href="/sign-in">Back to log in</a>
                                </FieldDescription>
                            </FieldGroup>
                        </form>

                        <div className="relative hidden bg-green-200 md:block">
                            <img
                                src={resetPassword.src}
                                alt="Image"
                                className="absolute inset-0 h-full w-full object-cover "
                            />
                        </div>
                    </CardContent>
                </Card>

                <FieldDescription className="px-6 text-center">
                    By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
                    and <a href="#">Privacy Policy</a>.
                </FieldDescription>
            </div>
        </div>
    )
}