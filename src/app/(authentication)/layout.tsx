import AuthenticationNavbar from "@/components/globals/authenticationNavbar"
export default function AuthenticationRootLayout({ children }: {
    children: React.ReactNode
}) {
    return (
        <div>
            <AuthenticationNavbar></AuthenticationNavbar>
            <div>
                {children}
            </div>
        </div>

    )
}