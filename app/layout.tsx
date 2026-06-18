import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import { Toaster } from "@/components/ui/sonner"
import { QueryProvider } from "@/components/providers/query-provider"
import "./globals.css"

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] })
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: {
    default: "MuGivies — The global music community",
    template: "%s · MuGivies",
  },
  description:
    "Discover gigs, find music jobs, share your sound, and connect with musicians, venues, promoters and fans around the world.",
  generator: "v0.app",
  keywords: [
    "music community",
    "gigs",
    "music jobs",
    "musicians",
    "venues",
    "promoters",
  ],
  openGraph: {
    title: "MuGivies — The global music community",
    description:
      "Discover gigs, find music jobs, share your sound, and connect with the global music scene.",
    type: "website",
  },
}

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0d0e12",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <QueryProvider>{children}</QueryProvider>
        <Toaster position="top-center" />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
