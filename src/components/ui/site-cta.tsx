import Link from "next/link"
import type { ReactNode } from "react"

import { ctaHoverClass } from "@/components/motion/scroll-reveal"
import { cn } from "@/lib/utils"

export const SITE_CTA = {
  order: { label: "Order Now", href: "#products" as const },
  explore: { label: "Explore Products", href: "#products" as const },
} as const

type SiteCtaLinkProps = {
  kind: keyof typeof SITE_CTA
  /** Soil = hero/footer strip; cream = light sections */
  surface?: "soil" | "cream"
  className?: string
  icon?: ReactNode
  href?: string
  label?: string
}

const base =
  "inline-flex h-10 min-h-11 items-center justify-center rounded-full px-5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:h-10 sm:min-w-[10rem] sm:px-7 sm:text-sm"

function isExternalHref(href: string) {
  return href.startsWith("http://") || href.startsWith("https://")
}

export function SiteCtaLink({
  kind,
  surface = "soil",
  className,
  icon,
  href: hrefOverride,
  label: labelOverride,
}: SiteCtaLinkProps) {
  const { label: defaultLabel, href: defaultHref } = SITE_CTA[kind]
  const href = hrefOverride ?? defaultHref
  const label = labelOverride ?? defaultLabel
  const external = isExternalHref(href)

  if (kind === "order") {
    const orderClassName = cn(
      base,
      "w-full gap-2 bg-terracotta text-cream hover:shadow-[0_12px_32px_-16px_rgba(175,62,37,0.6)] focus-visible:ring-cream sm:w-auto",
      surface === "cream" &&
        "focus-visible:ring-terracotta focus-visible:ring-offset-cream",
      surface === "soil" && "focus-visible:ring-offset-soil",
      ctaHoverClass,
      className
    )

    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={orderClassName}
        >
          {label}
          {icon}
        </a>
      )
    }

    return (
      <Link href={href} className={orderClassName}>
        {label}
        {icon}
      </Link>
    )
  }

  const exploreClassName = cn(
    base,
    "w-full border bg-transparent sm:w-auto",
    surface === "soil" &&
      "border-cream/70 text-cream hover:border-cream hover:bg-cream/5 focus-visible:ring-cream focus-visible:ring-offset-soil",
    surface === "cream" &&
      "border-soil/35 text-soil hover:border-soil/55 hover:bg-soil/5 focus-visible:ring-terracotta focus-visible:ring-offset-cream",
    ctaHoverClass,
    className
  )

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={exploreClassName}
      >
        {label}
      </a>
    )
  }

  return (
    <Link href={href} className={exploreClassName}>
      {label}
    </Link>
  )
}

/** Hero / about: primary + secondary side by side */
export function SiteCtaPair({
  surface = "soil",
  className,
}: {
  surface?: "soil" | "cream"
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex w-full max-w-md flex-col flex-wrap items-stretch justify-center gap-2 sm:max-w-none sm:flex-row sm:items-center sm:gap-3",
        className
      )}
    >
      <SiteCtaLink kind="order" surface={surface} />
      <SiteCtaLink kind="explore" surface={surface} />
    </div>
  )
}
