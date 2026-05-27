import type { Metadata } from "next"
import localFont from "next/font/local"
import { Poppins } from "next/font/google"
import { Toaster } from "sonner"

import { SiteChatWidget } from "@/components/chat/site-chat-widget"
import { AppProviders } from "@/components/providers/app-providers"
import { HeaderIdleVisibilityProvider } from "@/components/providers/header-idle-visibility"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})

const riftSoft = localFont({
  src: [
    {
      path: "../../public/fonts/rift-soft-2/Rift Soft Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/rift-soft-2/Rift Soft Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/rift-soft-2/Rift Soft Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/rift-soft-2/Rift Soft Demi.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/rift-soft-2/Rift Soft Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-rift-soft",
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
    images: [
      {
        url: "/assets/Logo.png",
        width: 1200,
        height: 630,
        alt: "Ye'taza logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ye'taza | Beyond breakfast",
    description:
      "Premium Ethiopian oats and granola — rooted in heritage, crafted with care.",
    images: ["/assets/Logo.png"],
  },
  icons: {
    icon: "/assets/Logo.png",
    shortcut: "/assets/Logo.png",
    apple: "/assets/Logo.png",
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
      className={`${poppins.variable} ${riftSoft.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        <AppProviders>
          <HeaderIdleVisibilityProvider>{children}</HeaderIdleVisibilityProvider>
          <SiteChatWidget />
          <Toaster richColors position="top-center" closeButton />
        </AppProviders>
      </body>
    </html>
  )
}
