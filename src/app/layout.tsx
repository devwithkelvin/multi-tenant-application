import type { Metadata } from "next";
import {Roboto}from "next/font/google"
import { ThemeProvider } from "@/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { CartProvider } from "@/context/cartContext";
import "./globals.css";



const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-roboto",
});


export const metadata: Metadata = {
  title: "Uza Buy",
  description: "List Secondhand items adn get buyers to buy your products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${roboto.className}  h-full antialiased`}
     suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <CartProvider>
         <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
          <Toaster richColors></Toaster>
        </CartProvider>
        </body>
    </html>
  );
}
