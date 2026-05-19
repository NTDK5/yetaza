"use client"

import { RemoteAssetImage } from "@/components/figma-image"
import Link from "next/link"
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type TouchEvent,
} from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { ctaHoverClass, ctaPillClass } from "@/components/motion/scroll-reveal"
import { productSlideAssets } from "@/lib/assets"
import {
  type ProductSlideTheme,
  products,
} from "@/lib/site"
import { cn } from "@/lib/utils"

const SLIDE_COUNT = products.length
const AUTO_MS = 7000
const TRACK_MS = 1.28

const THEME_SURFACE: Record<ProductSlideTheme, string> = {
  cream:
    "bg-[linear-gradient(123deg,#f8e5ce_0%,#f0dcc4_38%,#e8d0bc_100%)]",
  yellow:
    "bg-[linear-gradient(123deg,#f8ebd4_0%,#e8c46a_42%,#c9a03d_100%)]",
  green:
    "bg-[linear-gradient(123deg,#425414_0%,#2d3810_100%)]",
  red: "bg-[linear-gradient(123deg,#9c3828_0%,#4a150c_100%)]",
}

const THEME_EYEBROW: Record<ProductSlideTheme, string> = {
  cream: "text-soil/70",
  yellow: "text-soil/70",
  green: "text-cream/75",
  red: "text-cream/75",
}

const THEME_TITLE: Record<ProductSlideTheme, string> = {
  cream: "text-soil",
  yellow: "text-soil",
  green: "text-mustard",
  red: "text-mustard",
}

const THEME_ACCENT: Record<ProductSlideTheme, string> = {
  cream: "text-soil/80",
  yellow: "text-soil/80",
  green: "text-cream/85",
  red: "text-cream/85",
}

const THEME_BODY: Record<ProductSlideTheme, string> = {
  cream: "text-soil/90",
  yellow: "text-soil/90",
  green: "text-white",
  red: "text-cream/95",
}

function Floater({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduceMotion = useReducedMotion()
  if (reduceMotion) {
    return (
      <div className={cn("pointer-events-none absolute", className)}>
        {children}
      </div>
    )
  }
  return (
    <motion.div
      className={cn("pointer-events-none absolute", className)}
      animate={{ y: [0, -8, 0] }}
      transition={{
        duration: 5.2,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      {children}
    </motion.div>
  )
}

function ProductSlideVisual({
  theme,
  direction,
  animate,
  motionKey,
  packPriority,
  packAlt,
}: {
  theme: ProductSlideTheme
  direction: number
  animate: boolean
  motionKey: string
  packPriority: boolean
  packAlt: string
}) {
  const reduceMotion = useReducedMotion()
  const art = productSlideAssets[theme]
  const floaterOpacity =
    theme === "yellow" || theme === "cream"
      ? "opacity-90"
      : "opacity-[0.92]"

  const usesRepeatSwap = theme === "yellow" || theme === "cream"
  /** Yellow / cream: B ↔ bottom repeat slot (same delays swapped to match motion order). */
  const topRightSrc = usesRepeatSwap
    ? (art.floaterRepeat ?? art.floaterA)
    : art.floaterB
  const topRightDelay = usesRepeatSwap ? 0.7 : 0.55
  const bottomRepeatSrc = usesRepeatSwap
    ? art.floaterB
    : (art.floaterRepeat ?? art.floaterA)
  const bottomRepeatDelay = usesRepeatSwap ? 0.55 : 0.7

  /** Fixed-height stage; tall enough on mobile so pack + floaters fit without clipping. */
  const cluster = (
    <div className="relative mx-auto h-[min(52vh,520px)] w-full max-w-[min(96vw,540px)] sm:h-[min(70vh,820px)] sm:max-w-[600px] lg:h-[min(72vh,860px)] lg:max-w-[680px]">
      <div className="absolute left-[14%] top-[6%] w-[28%] max-w-[158px] sm:left-[10%] sm:top-[5%]">
        <Floater delay={0.2}>
          <RemoteAssetImage
            src={art.floaterD}
            alt=""
            width={158}
            height={116}
            className={cn("h-auto w-full object-cover drop-shadow-lg", floaterOpacity)}
            sizes="160px"
          />
        </Floater>
      </div>
      <div className="absolute right-[18%] top-[4%] w-[22%] max-w-[110px] sm:top-[3%]">
        <Floater delay={topRightDelay}>
          <RemoteAssetImage
            src={topRightSrc}
            alt=""
            width={91}
            height={75}
            className={cn("h-auto w-full object-cover drop-shadow-md", floaterOpacity)}
            sizes="120px"
          />
        </Floater>
      </div>
      <div className="absolute inset-x-0 top-0 bottom-[6%] flex items-center justify-center px-[6%] max-md:bottom-[5%] sm:top-[6%] sm:bottom-[6%]">
        <div className="relative h-full w-full max-w-[min(100%,520px)]">
          <RemoteAssetImage
            src={art.pack}
            alt={packAlt}
            fill
            className="object-contain object-center"
            sizes="(max-width: 768px) 92vw, 520px"
            priority={packPriority}
          />
        </div>
      </div>
      <div className="absolute right-[8%] top-[32%] w-[14%] max-w-[56px] sm:top-[30%] lg:top-[28%]">
        <Floater>
          <RemoteAssetImage
            src={art.floaterA}
            alt=""
            width={48}
            height={56}
            className={cn("h-auto w-full object-cover drop-shadow", floaterOpacity)}
            sizes="56px"
          />
        </Floater>
      </div>
      <div className="absolute bottom-[10%] left-[6%] w-[26%] max-w-[170px] -rotate-[8deg] sm:bottom-[9%]">
        <Floater delay={0.35}>
          <RemoteAssetImage
            src={art.floaterC}
            alt=""
            width={162}
            height={203}
            className={cn("h-auto w-full object-cover drop-shadow-lg", floaterOpacity)}
            sizes="180px"
          />
        </Floater>
      </div>
      <div className="absolute bottom-[12%] left-[22%] w-[18%] max-w-[100px] -rotate-[22deg] sm:bottom-[11%]">
        <Floater delay={bottomRepeatDelay}>
          <RemoteAssetImage
            src={bottomRepeatSrc}
            alt=""
            width={72}
            height={86}
            className={cn("h-auto w-full object-cover drop-shadow", floaterOpacity)}
            sizes="100px"
          />
        </Floater>
      </div>
    </div>
  )

  if (!animate || reduceMotion) {
    return (
      <div className="flex w-full min-h-0 items-center justify-center lg:justify-start">
        {cluster}
      </div>
    )
  }

  return (
    <div className="flex w-full min-h-0 items-center justify-center lg:justify-start">
      <motion.div
        key={motionKey}
        initial={{
          x: direction * 56,
          opacity: 0.75,
          scale: 0.96,
        }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 140,
          damping: 24,
          mass: 0.85,
        }}
        className="relative w-full max-w-[min(100%,680px)] lg:max-w-[720px]"
      >
        {cluster}
      </motion.div>
    </div>
  )
}

function OrderCta({
  href,
  label,
  theme,
}: {
  href: string
  label: string
  theme: ProductSlideTheme
}) {
  return (
    <Link
      href={href}
      className={cn(
        ctaPillClass,
        "h-11 w-full max-w-xs bg-terracotta text-sm uppercase tracking-[0.12em] text-white shadow-[0_12px_32px_rgba(0,0,0,0.25)] hover:bg-terracotta/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-transparent sm:w-auto sm:min-w-[13.9rem] sm:max-w-none",
        ctaHoverClass,
        (theme === "yellow" || theme === "cream") &&
          "shadow-[0_12px_32px_rgba(81,37,20,0.2)]"
      )}
    >
      {label}
    </Link>
  )
}

function ProductSlide({
  product,
  slideIndex,
  active,
  direction,
}: {
  product: (typeof products)[number]
  slideIndex: number
  active: number
  direction: number
}) {
  const isActive = slideIndex === active
  const t = product.theme

  return (
    <article
      className={cn(
        "relative flex h-full min-h-full w-full shrink-0 flex-col overflow-visible",
        THEME_SURFACE[t]
      )}
      aria-hidden={!isActive}
    >
      <div className="mx-auto flex h-full min-h-0 w-full max-w-[1512px] flex-1 flex-col justify-center gap-6 px-4 py-6 pb-24 max-md:justify-start max-md:gap-3 max-md:py-3 max-md:pb-[4.5rem] sm:gap-10 sm:px-8 sm:py-12 sm:pb-24 lg:min-h-0 lg:flex-row lg:items-center lg:gap-6 lg:px-12 lg:py-8 lg:pb-12 xl:px-16">
        <div className="flex w-full min-w-0 shrink-0 items-center justify-center overflow-visible max-md:flex-none max-md:pt-1 lg:min-h-0 lg:flex-[1.05] lg:max-w-[820px] lg:justify-start">
          <ProductSlideVisual
            theme={t}
            direction={direction}
            animate={isActive}
            motionKey={`${slideIndex}-${active}`}
            packPriority={slideIndex === 0}
            packAlt={`${product.title} packaging`}
          />
        </div>

        <motion.div
          key={`slide-copy-${slideIndex}-${active}`}
          initial={false}
          animate={
            isActive
              ? { opacity: 1, y: 0 }
              : { opacity: 0.35, y: 8 }
          }
          transition={{
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1] as const,
          }}
          className="flex min-h-0 w-full max-w-[608px] shrink flex-col gap-5 max-md:gap-3 lg:flex-[0.95] lg:gap-6"
        >
          <p
            className={cn(
              "text-xs font-light uppercase tracking-[0.42em]",
              THEME_EYEBROW[t]
            )}
          >
            {product.eyebrow}
          </p>
          <h3
            className={cn(
              "font-display text-[clamp(1.85rem,4.8vw,3rem)] font-bold uppercase leading-[1.15] tracking-[0.06em] sm:leading-[1.2]",
              THEME_TITLE[t]
            )}
          >
            {product.title}
          </h3>
          <p
            className={cn(
              "text-sm font-medium sm:text-base",
              THEME_ACCENT[t]
            )}
          >
            {product.accent}
          </p>
          <p
            className={cn(
              "max-w-[608px] text-base leading-relaxed sm:text-lg",
              THEME_BODY[t]
            )}
          >
            {product.description}
          </p>
          <div className="pt-2">
            <OrderCta
              href={product.ctaHref}
              label={product.ctaLabel}
              theme={t}
            />
          </div>
        </motion.div>
      </div>
    </article>
  )
}

const SWIPE_THRESHOLD_PX = 48

export function ProductsSection() {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  const goToSlide = useCallback((index: number, dir: number) => {
    setDirection(dir)
    setActive(index)
  }, [])

  const next = useCallback(() => {
    goToSlide((active + 1) % SLIDE_COUNT, 1)
  }, [active, goToSlide])

  const prev = useCallback(() => {
    goToSlide((active - 1 + SLIDE_COUNT) % SLIDE_COUNT, -1)
  }, [active, goToSlide])

  useEffect(() => {
    if (reduceMotion) return
    const id = setInterval(() => {
      setDirection(1)
      setActive((i) => (i + 1) % SLIDE_COUNT)
    }, AUTO_MS)
    return () => clearInterval(id)
  }, [reduceMotion])

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    const t = event.touches[0]
    if (!t) return
    touchStart.current = { x: t.clientX, y: t.clientY }
  }

  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (!touchStart.current) return
    const t = event.changedTouches[0]
    if (!t) return

    const deltaX = t.clientX - touchStart.current.x
    const deltaY = t.clientY - touchStart.current.y
    touchStart.current = null

    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) return
    if (Math.abs(deltaX) < Math.abs(deltaY) * 1.15) return

    if (deltaX < 0) next()
    else prev()
  }

  return (
    <section
      id="products"
      className="relative h-screen min-h-screen max-h-screen touch-pan-y overflow-hidden bg-soil max-md:snap-none md:snap-start md:snap-always"
      aria-labelledby="products-heading"
      aria-roledescription="carousel"
      aria-live="polite"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <h2 id="products-heading" className="sr-only">
        Our products
      </h2>
      {/* <header className="relative z-20 border-b border-cream/10 bg-soil px-4 py-4 text-center sm:py-5">
        <p className="text-[0.65rem] font-medium uppercase tracking-[0.42em] text-cream/60">
          Ye&apos;taza
        </p>
        <h2
          id="products-heading"
          className="font-display text-xl uppercase tracking-[0.18em] text-cream sm:text-2xl"
        >
          Our products
        </h2>
      </header> */}

      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="flex h-full min-h-full w-full will-change-transform"
          animate={{
            x: reduceMotion ? 0 : `${-active * 100}%`,
          }}
          transition={{
            type: "tween",
            duration: reduceMotion ? 0 : TRACK_MS,
            ease: [0.22, 1, 0.36, 1] as const,
          }}
        >
          {products.map((product, slideIndex) => (
            <div
              key={product.id}
              className="h-full min-h-full w-full min-w-full shrink-0 basis-full"
              role="group"
              aria-roledescription="slide"
              aria-label={`${product.title}, slide ${slideIndex + 1} of ${SLIDE_COUNT}`}
            >
              <ProductSlide
                product={product}
                slideIndex={slideIndex}
                active={active}
                direction={direction}
              />
            </div>
          ))}
        </motion.div>

        {/* Carousel chrome: chevrons + dots on md+ only; mobile uses swipe. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-[3] hidden h-11 md:block sm:h-12">
          <div className="pointer-events-auto absolute left-2 top-1/2 -translate-y-1/2 sm:left-4">
            <button
              type="button"
              onClick={prev}
              className="touch-manipulation rounded-full p-3 text-cream/75 transition hover:bg-cream/10 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-transparent active:opacity-80 min-h-11 min-w-11 inline-flex items-center justify-center"
              aria-label="Previous product"
            >
              <ChevronLeft className="size-7 sm:size-8" strokeWidth={1.75} aria-hidden />
            </button>
          </div>
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 gap-2 md:flex"
            aria-hidden
          >
            {products.map((p, i) => (
              <span
                key={p.id}
                className={cn(
                  "h-2 rounded-full transition-all duration-500",
                  i === active
                    ? "w-6 bg-cream/90"
                    : "w-2 bg-cream/35 ring-1 ring-black/10"
                )}
              />
            ))}
          </div>
          <div className="pointer-events-auto absolute right-2 top-1/2 -translate-y-1/2 sm:right-4">
            <button
              type="button"
              onClick={next}
              className="touch-manipulation rounded-full p-3 text-cream/75 transition hover:bg-cream/10 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-transparent active:opacity-80 min-h-11 min-w-11 inline-flex items-center justify-center"
              aria-label="Next product"
            >
              <ChevronRight className="size-7 sm:size-8" strokeWidth={1.75} aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
