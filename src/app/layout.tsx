import type { Metadata } from "next"
import { Oswald, Poppins } from "next/font/google"
import { Toaster } from "sonner"

import { AppProviders } from "@/components/providers/app-providers"
import { HeaderIdleVisibilityProvider } from "@/components/providers/header-idle-visibility"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://yetaza.com"),
  title: {
    default: "Ye'taza | Beyond breakfast",
    template: "%s | Ye'taza",
  },
  description:
    "Premium Ethiopian oats and granola — rooted in heritage, crafted with care.",
  openGraph: {
    title: "Ye'taza | Beyond breakfast",
    description:
      "Premium Ethiopian oats and granola — rooted in heritage, crafted with care.",
    type: "website",
    locale: "en_US",
    siteName: "Ye'taza",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ye'taza | Beyond breakfast",
    description:
      "Premium Ethiopian oats and granola — rooted in heritage, crafted with care.",
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${oswald.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <AppProviders>
          <HeaderIdleVisibilityProvider>{children}</HeaderIdleVisibilityProvider>
          <Toaster richColors position="top-center" closeButton />
        </AppProviders>
      </body>
    </html>
  )
}
