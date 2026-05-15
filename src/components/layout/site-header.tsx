"use client"

import { RemoteAssetImage } from "@/components/figma-image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { motion, useMotionValueEvent, useScroll } from "framer-motion"
import { Menu, ShoppingCart, X } from "lucide-react"

import { useHeaderIdleVisibility } from "@/components/providers/header-idle-visibility"
import { ctaHoverClass, navLinkHoverClass } from "@/components/motion/scroll-reveal"
import { assets } from "@/lib/assets"
import { navLinks, siteConfig } from "@/lib/site"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const { scrollY } = useScroll()
  const headerIdle = useHeaderIdleVisibility()
  const idleHidden = headerIdle?.idleHidden ?? false
  const bumpActivity = headerIdle?.bumpActivity ?? (() => {})
  const [elevated, setElevated] = useState(
    () => typeof window !== "undefined" && window.scrollY > 24
  )
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, "change", (y) => {
    setElevated(y > 24)
  })

  useEffect(() => {
    if (open) bumpActivity()
  }, [open, bumpActivity])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={
        idleHidden
          ? {
              y: "-100%",
              opacity: 0,
              transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const },
            }
          : {
              y: 0,
              opacity: 1,
              transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
            }
      }
      onFocusCapture={() => bumpActivity()}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors",
        idleHidden && "pointer-events-none",
        elevated
          ? "border-border/60 bg-cream/90 backdrop-blur-md"
          : "border-soil/10 bg-cream/80 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:gap-6 sm:px-6 lg:px-8">
        <Link
          href="#home"
          className="relative flex shrink-0 items-center gap-2 outline-none ring-offset-2 ring-offset-cream focus-visible:ring-2 focus-visible:ring-terracotta"
          aria-label={`${siteConfig.name} home`}
        >
          <RemoteAssetImage
            src={assets.logo}
            alt=""
            width={56}
            height={48}
            className="h-9 w-auto sm:h-12"
            // style={{ width: "auto", height: "auto" }}
            priority
          />
          <span className="sr-only">{siteConfig.name}</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-sm font-medium md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                navLinkHoverClass,
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="#contact"
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-full bg-terracotta px-4 text-xs font-semibold text-cream shadow-none hover:bg-terracotta/95 hover:shadow-[0_8px_30px_-12px_rgba(175,62,37,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:h-10 sm:px-5 sm:text-sm",
              ctaHoverClass
            )}
          >
            <span className="whitespace-nowrap">Order Now</span>
            <ShoppingCart className="size-3.5 sm:size-4" aria-hidden />
          </Link>

          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full border border-soil/15 bg-cream/60 text-soil shadow-none backdrop-blur transition hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Toggle menu</span>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <motion.div
        id="mobile-nav"
        initial={false}
        animate={{
          height: open ? "auto" : 0,
          opacity: open ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
        className="overflow-hidden border-b border-border/60 bg-cream/95 backdrop-blur-md md:hidden"
      >
        <nav aria-label="Mobile primary" className="flex flex-col gap-1 px-4 py-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="min-h-11 rounded-lg px-3 py-2.5 text-sm font-medium text-soil/90 transition-colors hover:bg-soil/5 hover:text-terracotta"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </motion.div>
    </motion.header>
  )
}
