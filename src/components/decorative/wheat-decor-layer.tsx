import { RemoteAssetImage } from "@/components/figma-image"

import { assets } from "@/lib/assets"
import { cn } from "@/lib/utils"

type WheatDecorZone = "hero-cream" | "hero-soil" | "about" | "blog"

type WheatPlacement = {
  /** Position, size, rotation, opacity */
  className: string
  width: number
  height: number
  sizes: string
  priority?: boolean
  fetchPriority?: "high" | "low" | "auto"
  loading?: "eager" | "lazy"
}

/** wheat.png has a solid black backdrop — use screen blend on light (cream) sections. */
const CREAM_BLEND = "mix-blend-screen"

const PLACEMENTS: Record<WheatDecorZone, WheatPlacement[]> = {
  "hero-cream": [
    {
      className: cn(
        "absolute -left-8 -top-8 w-56 h-80 rotate-[14deg] opacity-40 sm:-left-10 sm:w-64 sm:h-[24rem]",
        CREAM_BLEND
      ),
      width: 350,
      height: 518,
      sizes: "400px",
      priority: true,
      fetchPriority: "high",
      loading: "eager",
    },
    {
      className: cn(
        "absolute -right-6 top-[4%] w-40 h-60 -scale-x-100 rotate-[-22deg] opacity-35 sm:top-[10%] sm:w-44 sm:h-64",
        CREAM_BLEND
      ),
      width: 250,
      height: 370,
      sizes: "250px",
    },
    {
      className: cn(
        "absolute left-[4%] bottom-0 w-36 h-52 rotate-[38deg] opacity-30 sm:left-[8%] sm:w-40 sm:h-60",
        CREAM_BLEND
      ),
      width: 200,
      height: 295,
      sizes: "200px",
    },
  ],
  "hero-soil": [
    {
      className:
        "absolute -right-12 -bottom-8 w-72 h-[26rem] -rotate-[8deg] opacity-[0.18] sm:w-80 sm:h-[30rem]",
      width: 350,
      height: 518,
      sizes: "480px",
    },
    {
      className:
        "absolute bottom-[14%] left-[4%] w-36 h-52 rotate-[30deg] opacity-15 sm:left-[8%] sm:w-40 sm:h-60",
      width: 225,
      height: 333,
      sizes: "225px",
    },
    {
      className:
        "absolute right-[18%] top-0 w-32 h-48 -scale-x-100 rotate-[-35deg] opacity-13 sm:w-36 sm:h-52",
      width: 150,
      height: 221,
      sizes: "150px",
    },
  ],
  about: [
    {
      className: cn(
        "absolute -left-2 top-8 w-52 h-76 rotate-[46deg] opacity-40 sm:top-12 sm:w-60 sm:h-[22rem]",
        CREAM_BLEND
      ),
      width: 350,
      height: 518,
      sizes: "320px",
    },
    {
      className: cn(
        "absolute right-0 top-[18%] w-44 h-64 -scale-x-100 rotate-[-28deg] opacity-36 sm:right-[4%] sm:w-52 sm:h-76",
        CREAM_BLEND
      ),
      width: 275,
      height: 406,
      sizes: "275px",
    },
    {
      className: cn(
        "absolute bottom-4 left-[14%] w-36 h-52 rotate-[52deg] opacity-34 sm:bottom-8 sm:w-40 sm:h-60",
        CREAM_BLEND
      ),
      width: 225,
      height: 333,
      sizes: "225px",
    },
  ],
  blog: [
    {
      className: cn(
        "absolute -left-2 top-12 w-52 h-76 rotate-[58deg] opacity-38 sm:top-20 sm:w-60 sm:h-[22rem]",
        CREAM_BLEND
      ),
      width: 350,
      height: 518,
      sizes: "350px",
    },
    {
      className: cn(
        "absolute -right-2 bottom-12 w-48 h-72 -scale-x-100 rotate-[-24deg] opacity-36 sm:bottom-20 sm:w-56 sm:h-80",
        CREAM_BLEND
      ),
      width: 325,
      height: 480,
      sizes: "325px",
    },
    {
      className: cn(
        "absolute right-[4%] top-6 w-32 h-48 rotate-[-16deg] opacity-32 sm:right-[8%] sm:top-10 sm:w-36 sm:h-52",
        CREAM_BLEND
      ),
      width: 200,
      height: 295,
      sizes: "200px",
    },
    {
      className: cn(
        "absolute left-[8%] bottom-[28%] w-40 h-60 rotate-[42deg] opacity-34 sm:left-[12%] sm:bottom-[32%] sm:w-44 sm:h-64",
        CREAM_BLEND
      ),
      width: 250,
      height: 370,
      sizes: "250px",
    },
    {
      className: cn(
        "absolute left-[38%] top-4 w-28 h-40 -scale-x-100 rotate-[18deg] opacity-28 sm:top-8 sm:w-32 sm:h-48",
        CREAM_BLEND
      ),
      width: 180,
      height: 266,
      sizes: "180px",
    },
    {
      className: cn(
        "absolute right-[22%] bottom-[8%] w-36 h-52 rotate-[-38deg] opacity-30 sm:bottom-[12%]",
        CREAM_BLEND
      ),
      width: 225,
      height: 333,
      sizes: "225px",
    },
  ],
}

export function WheatDecorLayer({
  zone,
  className,
}: {
  zone: WheatDecorZone
  className?: string
}) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-0",
        className
      )}
      aria-hidden
    >
      {PLACEMENTS[zone].map((placement, i) => (
        <div key={i} className={cn("relative", placement.className)}>
          <RemoteAssetImage
            src={assets.wheatDecor}
            alt=""
            width={placement.width}
            height={placement.height}
            className="size-full object-contain"
            sizes={placement.sizes}
            priority={placement.priority}
            fetchPriority={placement.fetchPriority}
            loading={placement.loading}
          />
        </div>
      ))}
    </div>
  )
}
