"use client"
import { useState } from "react"
import GoogleAuthentication from "../globals/auth/socials"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { signInImage } from "../../../public/images"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { signIn } from "@/lib/auth-client"
import { Card, CardContent } from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function SignInForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget // Store form element reference

    setIsLoading(true)

    try {
      const formData = new FormData(e.currentTarget)
      const data = Object.fromEntries(formData)

      // const username = data.username as string
      const email = data.email as string
      const password = data.password as string

      const res = await signIn.email({
        email: email,
        password: password,
      })

      if (res.error) {
        toast.error(res.error.message)
        console.log(res.error)
      } else {
        toast.success("you have been authenticated, wait abit to be directed to the marketplace")
       form.reset()
        //navigation to the market place will happen here      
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
                  <h1 className="text-2xl font-bold">Welcome Back To UzaBuy</h1>
                  <p className="text-balance text-muted-foreground">
                    Log in to your UzaBuy account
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
                  <div className="flex items-center">
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <a
                      href="/forgot-password"
                      className="ml-auto text-sm underline-offset-2 hover:underline"
                    >
                      Forgot your password?
                    </a>
                  </div>
                  <Input
                    id="password"
                    name="password"
                    type="password"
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
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Logging in...
                      </span>
                    ) : (
                      "Log In"
                    )}
                  </Button>
                </Field>

                <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                  Or continue with
                </FieldSeparator>

                <Field>
                  <GoogleAuthentication></GoogleAuthentication>
                </Field>

                <FieldDescription className="text-center">
                  I don't have an Account? <a href="/sign-up">create account</a>
                </FieldDescription>
              </FieldGroup>
            </form>

            <div className="relative hidden bg-green-200 md:block">
              <img
                src={signInImage.src}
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