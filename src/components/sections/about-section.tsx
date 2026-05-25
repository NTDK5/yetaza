"use client"

import { RemoteAssetImage } from "@/components/figma-image"
import { ScrollReveal } from "@/components/motion/scroll-reveal"
import { SiteCtaPair } from "@/components/ui/site-cta"

import { TerracottaArcRings } from "@/components/decorative/terracotta-arc-rings"
import { WheatDecorLayer } from "@/components/decorative/wheat-decor-layer"
import { assets } from "@/lib/assets"
import { cn } from "@/lib/utils"

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 snap-start overflow-x-clip overflow-y-visible bg-cream py-14 sm:scroll-mt-28 sm:py-20 md:min-h-[100dvh] lg:flex lg:items-center lg:py-24"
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
        <div className="grid items-start gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-5 xl:gap-10">
          <ScrollReveal direction="left" className="relative order-1 overflow-visible">
            <div className="relative mx-auto w-full max-w-[18rem] overflow-visible sm:max-w-md md:max-w-lg lg:mx-0 lg:max-w-none lg:w-full lg:translate-y-[30px]">
              <RemoteAssetImage
                src={assets.aboutIllustration}
                alt="Illustration of someone enjoying a warm bowl of oats"
                width={934}
                height={876}
                className="h-auto w-full object-contain"
                sizes="(max-width: 1023px) 70vw, 58vw"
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

              <p className="max-w-lg">
              Established in 2016 by two visionary shareholders, Taza Foods PLC has successfully evolved from a startup into a prominent agrifood company specializing in high-quality granola and quick oats. Originally branded as TAZA before transitioning to the more personal "YETAZA" to foster a homely appeal, the company has expanded its product line from two initial flavors—Banana Bread and Cinnamon Raisin—to a diverse range including Banana & Cinnamon, Coconut & Raisin, and Oats & Honey. These products are available in 350g and 500g sizes and are distributed through major outlets like Fresh Corner and Bambis, reaching over 100 locations across Addis Ababa and regional cities such as Bahir Dar and Awassa.
              </p>
            </div>

            <div className="mt-6 sm:mt-8">
              <SiteCtaPair
                surface="cream"
                className="items-stretch justify-start sm:flex-row sm:justify-start"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
