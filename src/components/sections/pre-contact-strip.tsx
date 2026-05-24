"use client"

import { RemoteAssetImage } from "@/components/figma-image"

import { TerracottaArcRings } from "@/components/decorative/terracotta-arc-rings"
import { assets } from "@/lib/assets"
import { cn } from "@/lib/utils"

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

      <div className="relative mx-auto w-full max-w-5xl overflow-visible px-4 sm:max-w-6xl sm:px-6">
        <div className="relative mx-auto w-full max-w-[min(100%,40rem)] overflow-visible sm:max-w-[min(100%,44rem)] lg:max-w-[min(100%,50rem)]">
          <div
            className={cn(
              "relative mx-auto w-full overflow-visible",
              "max-w-[min(155%,34rem)] sm:max-w-[min(162%,40rem)] lg:max-w-[min(168%,46rem)]",
              "translate-y-10 sm:translate-y-12 lg:translate-y-14"
            )}
          >
            <div
              className="pointer-events-none absolute -inset-[16%] z-0 text-terracotta sm:-inset-[17%] lg:-inset-[18%]"
              aria-hidden
            >
              <TerracottaArcRings />
            </div>

            <RemoteAssetImage
              src={assets.preContactIllustration}
              alt=""
              width={720}
              height={540}
              className="relative z-[1] mx-auto block h-auto w-full object-contain"
              sizes="(max-width: 768px) 96vw, 720px"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
