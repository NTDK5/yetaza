import { RemoteAssetImage } from "@/components/figma-image"

import { assets } from "@/lib/assets"
import { cn } from "@/lib/utils"

const PLACEMENTS = {
  /** About — upper right, drifting off-canvas */
  "about-accent": cn(
    "absolute -right-6 top-12 size-[min(46vw,17rem)] rotate-[-32deg] opacity-[0.13]",
    "sm:right-[2%] sm:top-16 sm:size-[min(38vw,20rem)] lg:size-96 lg:opacity-[0.15]"
  ),
  /** Blog — lower left, tucked behind cards */
  "blog-accent": cn(
    "absolute -left-10 bottom-20 size-[min(40vw,15rem)] rotate-[48deg] opacity-[0.11]",
    "sm:left-0 sm:bottom-28 sm:size-[min(34vw,18rem)] lg:opacity-[0.12]"
  ),
} as const

type WheatPlacement = keyof typeof PLACEMENTS

export function WheatBackdrop({ placement }: { placement: WheatPlacement }) {
  return (
    <div className={cn("pointer-events-none", PLACEMENTS[placement])} aria-hidden>
      <RemoteAssetImage
        src={assets.wheat}
        alt=""
        fill
        className="object-contain"
        sizes="(max-width: 768px) 40vw, 320px"
      />
    </div>
  )
}
