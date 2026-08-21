import type { Metadata } from "next"
import { Geist, Geist_Mono, Newsreader } from "next/font/google"
import { brand } from "@/lib/data"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
})

export const metadata: Metadata = {
  title: {
    default: `${brand.name} — Exclusive verified leads`,
    template: `%s · ${brand.name}`,
  },
  description: brand.tagline,
  openGraph: {
    title: `${brand.name} — Exclusive verified leads`,
    description: brand.tagline,
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "Meridian" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  )
}
