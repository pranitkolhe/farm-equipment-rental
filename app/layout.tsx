import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "FarmEquip - Farm Equipment Sharing Platform",
  description:
    "Share agricultural equipment affordably. Connect with farmers and equipment owners to rent machinery transparently.",
  generator: "farmequip.app",
  openGraph: {
    title: "FarmEquip - Smart Farm Equipment Sharing",
    description: "Connect farmers with agricultural equipment through our transparent rental platform",
    type: "website",
    locale: "en_US",
  },
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
