"use client"

import { RemoteAssetImage } from "@/components/figma-image"

import { assets } from "@/lib/assets"

/**
 * Figma-style overlap: the asset is shifted down (translate-y) so roughly the lower half of
 * the illustration sits under ContactSection (higher z-index + negative margin on contact);
 * only the upper portion reads in the cream band. Tuned breakpoints:
 * - translate-y: clamp(1.25rem, 4.5dvh, 2.75rem) → sm: 1.75–3.5rem → md: 2.25–4.25rem → lg: 2.75–5rem
 * - Image frame min-height: mobile min(56vw, 18rem), sm+ min(48vw, 22rem) so enough art extends below for ~50% cover by contact’s -mt (see contact-section).
 * Strip: z-0, overflow-x-hidden; image wrapper pointer-events-none so contact stays clickable.
 */
export function PreContactStrip() {
  return (
    <section
      aria-hidden
      className="relative z-0 snap-start overflow-x-hidden overflow-y-visible bg-cream pt-12 pb-0 sm:pt-16 md:pt-20"
    >
      <div className="pointer-events-none absolute inset-0">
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
        <div className="relative w-full max-w-2xl">
          {/* Taller frame + translate-y: lower half extends below strip for contact overlap */}
          <div
            className="pointer-events-none relative mx-auto w-full min-h-[min(56vw,18rem)] translate-y-[clamp(1.25rem,4.5dvh,2.75rem)] sm:min-h-[min(48vw,22rem)] sm:translate-y-[clamp(1.75rem,5.5dvh,3.5rem)] md:translate-y-[clamp(2.25rem,6dvh,4.25rem)] lg:translate-y-[clamp(2.75rem,6.5dvh,5rem)]"
          >
            <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
              <RemoteAssetImage
                src={assets.preContactIllustration}
                alt=""
                fill
                className="object-contain object-center"
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
