"use client"

import { RemoteAssetImage } from "@/components/figma-image"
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

import { SiteCtaLink } from "@/components/ui/site-cta"
import { productSlideAssets } from "@/lib/assets"
import {
  type ProductSlideTheme,
  products,
} from "@/lib/site"
import { cn } from "@/lib/utils"

const SLIDE_COUNT = products.length
const AUTO_MS = 7000
const TRACK_MS = 0.72
const AUTO_PAUSE_MS = AUTO_MS * 1.5

/** Clone last + first for seamless wrap (no scrolling through every slide). */
const CAROUSEL_SLIDES = [
  products[SLIDE_COUNT - 1]!,
  ...products,
  products[0]!,
]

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
    <div className="relative mx-auto h-[min(40dvh,340px)] w-full max-w-[min(88vw,460px)] sm:h-[min(70vh,820px)] sm:max-w-[600px] lg:h-[min(72vh,860px)] lg:max-w-[680px]">
      <div className="absolute left-[14%] top-[6%] w-[28%] max-w-[158px] sm:left-[10%] sm:top-[5%]">
        <Floater delay={0.2}>
          <RemoteAssetImage
            src={art.floaterD}
            alt=""
            width={200}
            height={200}
            className={cn("h-auto w-full object-contain drop-shadow-lg", floaterOpacity)}
            sizes="160px"
          />
        </Floater>
      </div>
      <div className="absolute right-[18%] top-[4%] w-[22%] max-w-[110px] sm:top-[3%]">
        <Floater delay={topRightDelay}>
          <RemoteAssetImage
            src={topRightSrc}
            alt=""
            width={200}
            height={200}
            className={cn("h-auto w-full object-contain drop-shadow-md", floaterOpacity)}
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
            width={120}
            height={120}
            className={cn("h-auto w-full object-contain drop-shadow", floaterOpacity)}
            sizes="56px"
          />
        </Floater>
      </div>
      <div className="absolute bottom-[10%] left-[6%] w-[26%] max-w-[170px] -rotate-[8deg] sm:bottom-[9%]">
        <Floater delay={0.35}>
          <RemoteAssetImage
            src={art.floaterC}
            alt=""
            width={220}
            height={220}
            className={cn("h-auto w-full object-contain drop-shadow-lg", floaterOpacity)}
            sizes="180px"
          />
        </Floater>
      </div>
      <div className="absolute bottom-[12%] left-[22%] w-[18%] max-w-[100px] -rotate-[22deg] sm:bottom-[11%]">
        <Floater delay={bottomRepeatDelay}>
          <RemoteAssetImage
            src={bottomRepeatSrc}
            alt=""
            width={150}
            height={150}
            className={cn("h-auto w-full object-contain drop-shadow", floaterOpacity)}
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
        "relative flex h-full min-h-[100dvh] w-full shrink-0 flex-col overflow-visible sm:min-h-[100svh]",
        THEME_SURFACE[t]
      )}
      aria-hidden={!isActive}
    >
      <div className="mx-auto flex h-full min-h-0 w-full max-w-[1512px] flex-1 flex-col justify-center gap-6 px-4 py-6 pb-24 max-md:justify-start max-md:gap-3 max-md:py-3 max-md:pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] sm:gap-10 sm:px-8 sm:py-12 sm:pb-24 lg:min-h-0 lg:flex-row lg:items-center lg:gap-6 lg:px-12 lg:py-8 lg:pb-12 xl:px-16">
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
            <SiteCtaLink
              kind="order"
              surface="cream"
              className={cn(
                "w-full max-w-xs uppercase tracking-[0.12em] shadow-[0_12px_32px_rgba(0,0,0,0.25)] sm:max-w-none",
                (t === "yellow" || t === "cream") &&
                  "shadow-[0_12px_32px_rgba(81,37,20,0.2)]"
              )}
            />
          </div>
        </motion.div>
      </div>
    </article>
  )
}

const SWIPE_THRESHOLD_PX = 48

function trackIndexToActive(trackIndex: number) {
  if (trackIndex === 0) return SLIDE_COUNT - 1
  if (trackIndex === SLIDE_COUNT + 1) return 0
  return trackIndex - 1
}

export function ProductsSection() {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const [trackIndex, setTrackIndex] = useState(1)
  const [direction, setDirection] = useState(1)
  const [instant, setInstant] = useState(false)
  const pauseUntil = useRef(0)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  /** True while a transition (including the boundary snap-reset teleport) is in flight.
   *  Prevents rapid clicks/swipes/autoplay ticks from pushing trackIndex past the clones,
   *  which would slide the track past every slide and reveal only the section background. */
  const isAnimatingRef = useRef(false)

  const motionIndex = reduceMotion ? active : trackIndex

  useEffect(() => {
    if (reduceMotion) return
    setActive(trackIndexToActive(trackIndex))
  }, [trackIndex, reduceMotion])

  const pauseAutoplay = useCallback(() => {
    pauseUntil.current = Date.now() + AUTO_PAUSE_MS
  }, [])

  const step = useCallback(
    (dir: 1 | -1) => {
      if (isAnimatingRef.current) return
      pauseAutoplay()
      setDirection(dir)
      setInstant(false)
      if (reduceMotion) {
        setActive((i) => (i + dir + SLIDE_COUNT) % SLIDE_COUNT)
      } else {
        isAnimatingRef.current = true
        setTrackIndex((i) => i + dir)
      }
    },
    [pauseAutoplay, reduceMotion]
  )

  const next = useCallback(() => step(1), [step])
  const prev = useCallback(() => step(-1), [step])

  const onTrackComplete = useCallback(() => {
    if (trackIndex === 0) {
      setInstant(true)
      setTrackIndex(SLIDE_COUNT)
      return
    }
    if (trackIndex === SLIDE_COUNT + 1) {
      setInstant(true)
      setTrackIndex(1)
      return
    }
    isAnimatingRef.current = false
  }, [trackIndex])

  useEffect(() => {
    if (!instant) return
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setInstant(false))
    })
    return () => cancelAnimationFrame(id)
  }, [instant])

  useEffect(() => {
    if (reduceMotion) return
    const id = setInterval(() => {
      if (Date.now() < pauseUntil.current) return
      if (isAnimatingRef.current) return
      setDirection(1)
      setInstant(false)
      isAnimatingRef.current = true
      setTrackIndex((i) => i + 1)
    }, AUTO_MS)
    return () => clearInterval(id)
  }, [reduceMotion])

  useEffect(() => {
    if (!reduceMotion) return
    const id = setInterval(() => {
      if (Date.now() < pauseUntil.current) return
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
      className="relative h-[100dvh] min-h-[100dvh] max-h-[100dvh] touch-pan-y overflow-hidden bg-soil max-md:snap-none sm:min-h-[100svh] sm:h-[100svh] sm:max-h-[100svh] md:snap-start md:snap-always"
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

      <div className="absolute inset-0 min-h-[100dvh] overflow-hidden sm:min-h-[100svh]">
        <motion.div
          className="flex h-full min-h-full w-full will-change-transform"
          animate={{
            x: `${-motionIndex * 100}%`,
          }}
          transition={{
            type: "tween",
            duration: reduceMotion || instant ? 0 : TRACK_MS,
            ease: [0.22, 1, 0.36, 1] as const,
          }}
          onAnimationComplete={reduceMotion ? undefined : onTrackComplete}
        >
          {(reduceMotion ? products : CAROUSEL_SLIDES).map((product, trackIdx) => {
            const slideIndex = products.findIndex((p) => p.id === product.id)
            const isCurrent = trackIdx === motionIndex
            return (
              <div
                key={`${product.id}-${trackIdx}`}
                className="h-full min-h-full w-full min-w-full shrink-0 basis-full"
                role="group"
                aria-roledescription="slide"
                aria-label={`${product.title}, slide ${slideIndex + 1} of ${SLIDE_COUNT}`}
                aria-hidden={!isCurrent}
              >
                <ProductSlide
                  product={product}
                  slideIndex={slideIndex}
                  active={active}
                  direction={direction}
                />
              </div>
            )
          })}
        </motion.div>

        {/* Desktop: vertically centered circular chevrons; dots at bottom. */}
        <div className="pointer-events-none absolute inset-0 z-[3] hidden md:block">
          <div className="pointer-events-auto absolute left-4 top-1/2 z-10 -translate-y-1/2 sm:left-6 lg:left-8">
            <button
              type="button"
              onClick={prev}
              className="inline-flex size-14 touch-manipulation items-center justify-center rounded-full border border-cream/30 bg-soil/55 text-cream shadow-[0_8px_28px_rgba(0,0,0,0.35)] backdrop-blur-sm transition hover:border-cream/50 hover:bg-soil/70 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-transparent active:scale-95"
              aria-label="Previous product"
            >
              <ChevronLeft className="size-8" strokeWidth={2} aria-hidden />
            </button>
          </div>
          <div
            className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2"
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
          <div className="pointer-events-auto absolute right-4 top-1/2 z-10 -translate-y-1/2 sm:right-6 lg:right-8">
            <button
              type="button"
              onClick={next}
              className="inline-flex size-14 touch-manipulation items-center justify-center rounded-full border border-cream/30 bg-soil/55 text-cream shadow-[0_8px_28px_rgba(0,0,0,0.35)] backdrop-blur-sm transition hover:border-cream/50 hover:bg-soil/70 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-transparent active:scale-95"
              aria-label="Next product"
            >
              <ChevronRight className="size-8" strokeWidth={2} aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
