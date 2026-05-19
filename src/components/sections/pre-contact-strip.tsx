"use client"

import { RemoteAssetImage } from "@/components/figma-image"
import { ScrollReveal } from "@/components/motion/scroll-reveal"

import { TerracottaArcRings } from "@/components/decorative/terracotta-arc-rings"
import { assets } from "@/lib/assets"
import { cn } from "@/lib/utils"

const IMAGE_SHIFT =
  "translate-y-[clamp(1.25rem,4.5dvh,2.75rem)] sm:translate-y-[clamp(1.75rem,5.5dvh,3.5rem)] md:translate-y-[clamp(2.25rem,6dvh,4.25rem)] lg:translate-y-[clamp(4.5rem,11dvh,7.5rem)]"

const STRIP_PADDING_BOTTOM =
  "pb-[clamp(1.25rem,4.5dvh,2.75rem)] sm:pb-[clamp(1.75rem,5.5dvh,3.5rem)] md:pb-[clamp(2.25rem,6dvh,4.25rem)] lg:pb-[clamp(4.5rem,11dvh,7.5rem)]"

/**
 * Figma-style overlap: the asset is shifted down (translate-y) so roughly the lower half of
 * the illustration sits under ContactSection (higher z-index + negative margin on contact);
 * only the upper portion reads in the cream band. Bottom padding matches translate-y so layout
 * height includes the shifted art (avoids overflow-x-hidden + visible-y scroll container quirk).
 * Strip: overflow-x-clip only; image wrapper pointer-events-none so contact stays clickable.
 */
export function PreContactStrip() {
  return (
    <section
      aria-hidden
      className={cn(
        "relative z-0 overflow-x-clip bg-cream pt-10 sm:pt-16 md:pt-20 lg:pt-14",
        STRIP_PADDING_BOTTOM
      )}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-1/4 size-[min(55vw,20rem)] rotate-[18deg] opacity-[0.07]">
          <RemoteAssetImage
            src={assets.wheat}
            alt=""
            fill
            className="object-contain"
            sizes="320px"
          />
        </div>
        <div className="absolute -right-16 bottom-1/4 size-[min(50vw,18rem)] -rotate-12 opacity-[0.06]">
          <RemoteAssetImage
            src={assets.wheat}
            alt=""
            fill
            className="object-contain"
            sizes="280px"
          />
        </div>
      </div>

      <div className="relative z-[1] mx-auto flex w-full max-w-4xl justify-center px-4 sm:px-6">
        <ScrollReveal className="relative w-full max-w-2xl">
          <div
            className={cn(
              "pointer-events-none relative mx-auto w-full min-h-[min(52vw,16rem)] sm:min-h-[min(48vw,22rem)] lg:min-h-[min(42vw,26rem)]",
              IMAGE_SHIFT
            )}
          >
            <div
              className="pointer-events-none absolute left-1/2 top-[48%] z-0 aspect-square w-[min(118%,34rem)] -translate-x-1/2 -translate-y-1/2 text-terracotta sm:top-[50%] sm:w-[min(125%,38rem)]"
              aria-hidden
            >
              <TerracottaArcRings />
            </div>

            <div className="relative z-[1] aspect-[4/3] w-full sm:aspect-[16/10]">
              <RemoteAssetImage
                src={assets.preContactIllustration}
                alt=""
                fill
                className="object-contain object-center"
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
