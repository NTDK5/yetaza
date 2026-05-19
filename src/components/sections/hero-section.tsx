"use client"

import { RemoteAssetImage } from "@/components/figma-image"
import { ctaHoverClass } from "@/components/motion/scroll-reveal"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { useLayoutEffect, useRef, useState } from "react"

import { WheatDecorLayer } from "@/components/decorative/wheat-decor-layer"
import { assets } from "@/lib/assets"
import { cn } from "@/lib/utils"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.06 },
  },
}

const item = {
  hidden: { opacity: 0, y: "0.8rem" },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  },
}

/**
 * Hero overlap anchor (Figma): the top edge of the bg-soil strip must coincide with the
 * vertical center of the hero product image (half the image in the cream-toned overlap zone,
 * half over brown). Implemented with ResizeObserver on the product wrapper: measure height h,
 * then marginTop: -h/2 + paddingTop: h/2 on the soil strip so (1) the strip’s border moves up
 * to the image midpoint and (2) the first h/2 of the strip is reserved brown “under” the
 * lower half of the image, with CTAs flowing below that band (no clipping; product is not a
 * descendant of the soil node). The measured h is the layout box (object-contain); for
 * extreme aspect ratios, tweak if optical center must differ.
 */
export function HeroSection() {
  const reduceMotion = useReducedMotion()
  const productWrapRef = useRef<HTMLDivElement>(null)
  const [halfHeightPx, setHalfHeightPx] = useState(0)

  useLayoutEffect(() => {
    const el = productWrapRef.current
    if (!el || typeof ResizeObserver === "undefined") return

    const measure = () => {
      const h = el.getBoundingClientRect().height
      setHalfHeightPx(Math.max(0, Math.round(h / 2)))
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const overlapPx = halfHeightPx

  return (
    <section
      id="home"
      className="relative flex h-[100dvh] max-h-[100dvh] min-h-0 snap-none flex-col overflow-x-hidden overflow-y-visible scroll-mt-24 sm:min-h-[100svh] sm:max-h-[100svh] sm:scroll-mt-28 md:snap-start md:snap-always"
    >
      {/* Cream — headline sits above overlap; extra bottom padding keeps copy clear of product */}
      <div className="relative z-0 flex min-h-0 flex-[0.42] flex-col justify-end bg-cream px-4 pt-[max(4.75rem,env(safe-area-inset-top,0px)+3.25rem)] pb-0 sm:flex-[0.38] md:flex-[0.40] md:justify-center md:px-6 md:pb-[clamp(1rem,3.5dvh,2.25rem)] lg:px-8">
        <WheatDecorLayer zone="hero-cream" />

        <div className="relative z-[1] mx-auto flex w-full max-w-6xl min-h-0 flex-1 flex-col items-center justify-end pb-0 pt-2 text-center sm:pb-2 sm:pt-0 md:justify-center md:pb-0">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex min-h-0 w-full max-w-5xl flex-col items-center justify-end md:justify-center"
          >
            <motion.h1
              variants={item}
              className={cn(
                "w-full max-w-full translate-y-3 px-1 text-center font-display font-bold uppercase text-soil sm:translate-y-0",
                "leading-[0.92] tracking-[0.08em] sm:leading-none sm:whitespace-nowrap",
                "text-[clamp(2.35rem,14vw,5.75rem)]",
                "sm:tracking-[0.1em] sm:text-[clamp(2.75rem,min(10vw,14dvh),6.75rem)]",
                "md:tracking-[0.12em] md:text-[clamp(3.25rem,min(8.5vw,15dvh),7.75rem)]",
                "lg:tracking-[0.14em] lg:text-[clamp(3.75rem,min(7.5vw,16dvh),8.75rem)]"
              )}
            >
              <span className="block sm:inline">BEYOND</span>
              <span className="block sm:inline">
                <span className="hidden sm:inline"> </span>
                BREAKFAST
              </span>
            </motion.h1>
          </motion.div>
        </div>
      </div>

      {/* Lower column: flex-1 overlap region (product) + soil strip (sibling below; not wrapping image) */}
      <div className="relative isolate z-[1] flex min-h-0 flex-1 flex-col overflow-visible">
        <div className="relative z-[2] flex min-h-0 flex-1 flex-col items-center justify-end overflow-visible">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 0.12,
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="relative flex w-full max-w-[min(100%,80rem)] flex-1 flex-col items-center justify-end overflow-visible pb-0"
          >
            <div className="pointer-events-none absolute bottom-[18%] left-0 z-[1] hidden sm:block sm:bottom-[16%] lg:bottom-[14%] lg:left-2">
              {reduceMotion ? (
                <div className="relative size-[min(18vw,5.5rem)] lg:size-[min(14vw,7rem)]">
                  <RemoteAssetImage
                    src={assets.decorativeLeaf}
                    alt=""
                    fill
                    className="object-contain opacity-65"
                    sizes="112px"
                  />
                </div>
              ) : (
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative size-[min(18vw,5.5rem)] lg:size-[min(14vw,7rem)]"
                >
                  <RemoteAssetImage
                    src={assets.decorativeLeaf}
                    alt=""
                    fill
                    className="object-contain opacity-65"
                    sizes="112px"
                  />
                </motion.div>
              )}
            </div>

            <div
              ref={productWrapRef}
              className="relative mx-auto h-full min-h-[11rem] w-full max-w-[min(100%,44rem)] flex-1 max-h-[min(70dvh,52rem)] sm:min-h-[10rem] sm:max-w-[min(100%,50rem)] sm:max-h-[min(62dvh,46rem)] md:min-h-[12rem] md:max-w-[min(98vw,76rem)] md:max-h-[min(82dvh,64rem)] lg:max-h-[min(86dvh,70rem)]"
            >
              <RemoteAssetImage
                src={assets.heroProducts}
                alt="Ye'taza granola boxes arranged with oats, honey, and cinnamon"
                fill
                priority
                className="object-contain object-center drop-shadow-[0_18px_50px_rgba(0,0,0,0.38)] [transform:translateZ(0)_scale(1.16)] sm:[transform:translateZ(0)_scale(1.05)] md:[transform:translateZ(0)_scale(1.15)] lg:[transform:translateZ(0)_scale(1.2)]"
                sizes="(max-width: 768px) 100vw, min(96vw, 1400px)"
              />
            </div>
          </motion.div>
        </div>

        {/* Soil: top border = image vertical center (see block comment). Wheat clipped here only; product is never inside this node. */}
        <div
          className="relative z-[1] flex min-h-[min(20dvh,10.5rem)] shrink-0 flex-col justify-center overflow-hidden bg-soil px-4 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] md:min-h-[min(28dvh,15rem)] md:px-6 lg:px-8"
          style={{
            marginTop: overlapPx ? -overlapPx : 0,
            paddingTop: overlapPx ? overlapPx : undefined,
          }}
        >
          <WheatDecorLayer zone="hero-soil" />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.35,
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="relative z-[1] flex w-full max-w-md -translate-y-10 flex-col flex-wrap items-stretch justify-center gap-2 py-0.5 sm:-translate-y-6 md:max-w-none md:translate-y-0 md:flex-row md:items-center md:gap-3 md:py-3"
          >
            <Link
              href="#products"
              className={cn(
                "inline-flex h-10 min-h-11 w-full items-center justify-center rounded-full bg-terracotta px-5 text-xs font-semibold text-cream hover:shadow-[0_12px_32px_-16px_rgba(175,62,37,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-soil sm:h-10 sm:min-w-[10rem] sm:w-auto sm:px-7 sm:text-sm",
                ctaHoverClass
              )}
            >
              Explore Products
            </Link>
            <Link
              href="#about"
              className={cn(
                "group inline-flex h-10 min-h-11 w-full items-center justify-center gap-1.5 rounded-full border border-cream/70 bg-transparent px-5 text-xs font-semibold text-cream hover:border-cream hover:bg-cream/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-soil sm:h-10 sm:min-w-[10rem] sm:w-auto sm:gap-2 sm:px-7 sm:text-sm",
                ctaHoverClass
              )}
            >
              Our Story
              <span
                aria-hidden
                className="text-base leading-none transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 sm:text-lg"
              >
                →
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
