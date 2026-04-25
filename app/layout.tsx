import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/react"
import { Bricolage_Grotesque } from "next/font/google"
import { ThemeProvider } from "@/providers/ThemeProvider"
import Loader from "@/components/Loader"
import Header from "@/components/layouts/MainHeader"
import Footer from "@/components/sections/Footer"
import "./globals.css"

const bricolage = Bricolage_Grotesque({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "PeppyPixels",
  description: "Marketing beyond the ordinary.",
  applicationName: "Website",
  openGraph: {
    type: "website",
    url: "",
    title: "",
    description: "",
    siteName: "PeppyPixels | Marketing beyond the ordinary.",
    images: [
      {
        url: "",
      },
    ],
  },
  authors: {
    name: "",
  },
  generator: "",
  keywords: ["", "", "", ""],
  creator: "",
  icons: {
    icon: "/favicon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <Analytics />
      <body className={bricolage.className}>
        <Loader />

        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
