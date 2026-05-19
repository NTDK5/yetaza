"use client"

import { RemoteAssetImage } from "@/components/figma-image"
import { ctaHoverClass, ScrollReveal } from "@/components/motion/scroll-reveal"
import Link from "next/link"

import { TerracottaArcRings } from "@/components/decorative/terracotta-arc-rings"
import { WheatDecorLayer } from "@/components/decorative/wheat-decor-layer"
import { assets } from "@/lib/assets"
import { cn } from "@/lib/utils"

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 snap-start overflow-x-clip bg-cream py-14 sm:scroll-mt-28 sm:py-20 md:min-h-[100dvh] md:overflow-hidden lg:flex lg:items-center lg:py-24"
    >
      <WheatDecorLayer zone="about" className="z-0" />

      <div
        className={cn(
          "pointer-events-none absolute right-0 bottom-0 z-0 h-[min(72vw,22rem)] w-[min(72vw,22rem)]",
          "translate-x-1/2 translate-y-1/4 text-terracotta",
          "sm:h-[min(58vw,26rem)] sm:w-[min(58vw,26rem)] sm:translate-y-[18%]",
          "lg:h-[28rem] lg:w-[28rem] lg:translate-y-[22%]"
        )}
        aria-hidden
      >
        <TerracottaArcRings />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          <ScrollReveal direction="left" className="relative order-1">
            <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-[46rem] xl:max-w-[48rem]">
              <RemoteAssetImage
                src={assets.aboutIllustration}
                alt="Illustration of someone enjoying a warm bowl of oats"
                width={560}
                height={700}
                className="h-auto w-full object-contain"
                sizes="(max-width: 1023px) 88vw, 52vw"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal
            delay={0.06}
            className="order-2 flex flex-col justify-center text-left"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-terracotta sm:text-xs sm:tracking-[0.28em]">
              About us
            </p>

            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.8vw,2.9rem)] font-bold leading-[1.12] tracking-[0.03em] text-soil sm:mt-4">
              Rooted in Ethiopia, crafted with care
            </h2>

            <div className="mt-4 space-y-4 text-sm leading-relaxed text-soil/85 sm:mt-5 sm:text-base sm:leading-[1.65]">
              <p className="max-w-md">
                Ye&apos;taza was born from a desire to bring wholesome, nourishing
                food to every home.
              </p>
              <p className="max-w-md">
                Sourced from the fertile highlands of Ethiopia, our oats are crafted
                with care to deliver warmth, quality, and natural goodness in every
                bowl.
              </p>
            </div>

            <div className="mt-6 sm:mt-8">
              <Link
                href="#products"
                className={cn(
                  "inline-flex h-10 items-center justify-center rounded-lg bg-terracotta px-7 text-xs font-semibold uppercase tracking-[0.14em] text-cream shadow-md hover:bg-terracotta/90 sm:h-11 sm:px-8 sm:text-sm",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
                  ctaHoverClass
                )}
              >
                Explore more
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
