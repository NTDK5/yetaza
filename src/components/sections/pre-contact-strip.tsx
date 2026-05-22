"use client"

import { RemoteAssetImage } from "@/components/figma-image"

import { TerracottaArcRings } from "@/components/decorative/terracotta-arc-rings"
import { assets } from "@/lib/assets"

/**
 * Bowl art in normal document flow; contact pulls up by ~half its height so the
 * midpoint meets the forest section (lower half hidden under contact).
 */
export function PreContactStrip() {
  return (
    <section className="relative z-[5] overflow-visible bg-cream pb-0 pt-14 sm:pt-20 md:pt-24 lg:pt-20">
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

      <div className="relative mx-auto w-full max-w-5xl px-4 sm:max-w-6xl sm:px-6">
        <div className="relative mx-auto w-full max-w-[min(100%,32rem)] sm:max-w-[min(100%,36rem)]">
          <div
            className="pointer-events-none absolute left-1/2 top-[50%] z-0 aspect-square w-[min(118%,34rem)] -translate-x-1/2 -translate-y-1/2 text-terracotta"
            aria-hidden
          >
            <TerracottaArcRings />
          </div>

          <RemoteAssetImage
            src={assets.preContactIllustration}
            alt=""
            width={560}
            height={420}
            className="relative z-[1] mx-auto mt-4 h-auto w-full max-w-[min(132%,28rem)] translate-y-6 object-contain sm:mt-6 sm:max-w-[min(138%,32rem)] sm:translate-y-8 lg:max-w-[min(142%,36rem)] lg:translate-y-10"
            sizes="(max-width: 768px) 92vw, 560px"
            priority
          />
        </div>
      </div>
    </section>
  )
}
