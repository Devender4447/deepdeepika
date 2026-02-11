import type React from "react"
import type { Metadata } from "next"
import { Noto_Sans_Devanagari } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { LanguageProvider } from "@/context/LanguageContext"
import Footer from "@/components/footer"

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "दीपवीधिका - साहित्य का केंद्र",
  description: "हरियाणवी-राजस्थानी रंगों से सजे भक्ति, देशभक्ति और उत्सव भावों का साहित्यिक संग्रह",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="hi">
      <body className={`${notoSansDevanagari.variable} font-sans antialiased`}>
        <LanguageProvider>
          {children}
          <Footer />
          <Analytics />
        </LanguageProvider>
      </body>
    </html>
  )
}
