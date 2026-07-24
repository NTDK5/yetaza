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
import { assets, productSlideAssets, type ProductSlideArt } from "@/lib/assets"
import {
  type ProductSlideTheme,
  products,
} from "@/lib/site"
import { cn } from "@/lib/utils"

type FloaterSource = keyof Pick<
  ProductSlideArt,
  "floaterA" | "floaterB" | "floaterC" | "floaterD" | "floaterRepeat" | "floaterExtra"
>

type ClusterFloaterSource = FloaterSource | "decorativeLeaf"

type BlurLevel = "none" | "sm" | "md" | "lg" | "xl" | "xxl"
type DepthLevel = "back" | "mid" | "front" | "over"

type ClusterFloaterDef = {
  source: ClusterFloaterSource
  className: string
  width: number
  height: number
  sizes: string
  depth: DepthLevel
  blur?: BlurLevel
  delay?: number
  /** Hide on narrow viewports to avoid clipping */
  hideMobile?: boolean
  /** Mobile: blurred behind copy (text column), never over CTA */
  mobileCopyBackdrop?: boolean
}

const MOBILE_COPY_BACKDROP_IMG =
  "max-lg:blur-[18px] max-lg:opacity-[0.28] max-lg:saturate-[0.85]"

type TextBackdropDef = {
  source: FloaterSource | "decorativeLeaf"
  className: string
  width: number
  height: number
  sizes: string
  blurClass: string
  opacityClass: string
  drift?: "a" | "b" | "c" | "d"
  delay?: number
}

const DEPTH_Z: Record<DepthLevel, string> = {
  back: "z-[2]",
  mid: "z-[6]",
  front: "z-[14]",
  over: "z-[22]",
}

const BLUR_STYLES: Record<BlurLevel, string> = {
  none: "",
  sm: "blur-[4px] opacity-90",
  md: "blur-[7px] opacity-[0.78]",
  lg: "blur-[12px] opacity-[0.55]",
  xl: "blur-[18px] opacity-[0.42]",
  xxl: "blur-[24px] opacity-[0.32]",
}

/** Sharp floaters — reference: drop-shadow(0 6px 14px …) */
const THEME_SHARP_SHADOW: Record<ProductSlideTheme, string> = {
  cream: "drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)]",
  yellow: "drop-shadow-[0_6px_14px_rgba(0,0,0,0.22)]",
  green: "drop-shadow-[0_6px_14px_rgba(0,0,0,0.32)]",
  red: "drop-shadow-[0_6px_14px_rgba(0,0,0,0.34)]",
  brown: "drop-shadow-[0_6px_14px_rgba(0,0,0,0.34)]",
  cocoa: "drop-shadow-[0_6px_14px_rgba(0,0,0,0.38)]",
}

/** Subtle edge separation only — floor shadow lives on ProductPackPedestal below the pack. */
const THEME_PACK_LIFT: Record<ProductSlideTheme, string> = {
  cream: "drop-shadow-[0_1px_0_rgba(0,0,0,0.06)]",
  yellow: "drop-shadow-[0_1px_0_rgba(0,0,0,0.05)]",
  green: "drop-shadow-[0_1px_0_rgba(0,0,0,0.08)]",
  red: "drop-shadow-[0_1px_0_rgba(0,0,0,0.08)]",
  brown: "drop-shadow-[0_1px_0_rgba(0,0,0,0.08)]",
  cocoa: "drop-shadow-[0_1px_0_rgba(0,0,0,0.1)]",
}

/** New product PNGs include generous transparent margins — tuned to match brown slide proportions. */
const THEME_PACK_CONTAINER: Record<ProductSlideTheme, string> = {
  cream:
    "max-w-[min(96%,660px)] max-md:h-[94%] sm:max-w-[86%] lg:max-w-[min(92%,700px)]",
  yellow:
    "max-w-[min(96%,660px)] max-md:h-[94%] sm:max-w-[86%] lg:max-w-[min(92%,700px)]",
  green:
    "max-w-[min(96%,660px)] max-md:h-[94%] sm:max-w-[86%] lg:max-w-[min(92%,700px)]",
  red:
    "max-w-[min(96%,660px)] max-md:h-[94%] sm:max-w-[86%] lg:max-w-[min(92%,700px)]",
  brown:
    "max-w-[min(98%,640px)] max-md:h-[94%] sm:max-w-[88%] lg:max-w-[min(94%,720px)]",
  cocoa:
    "max-w-[min(98%,640px)] max-md:h-[94%] sm:max-w-[88%] lg:max-w-[min(94%,720px)]",
}

const THEME_PACK_IMAGE: Record<ProductSlideTheme, string> = {
  cream:
    "object-contain object-bottom scale-[1.22] origin-[center_100%] translate-x-[8%]",
  yellow:
    "object-contain object-bottom scale-[1.60] origin-[center_100%] translate-y-[10%]",
  green:
    "object-contain object-bottom scale-[1.60] origin-[center_100%] translate-y-[10%]",
  red:
    "object-contain object-bottom scale-[1.54] origin-[center_100%] translate-y-[10%]",
  brown: "object-contain object-bottom",
  cocoa: "object-contain object-bottom",
}

const THEME_PACK_SLOT: Record<ProductSlideTheme, string> = {
  cream: "bottom-[6%] max-md:bottom-[5%] sm:bottom-[8%]",
  yellow: "bottom-[1%] max-md:bottom-[2%] sm:bottom-[3%]",
  green: "bottom-[1%] max-md:bottom-[2%] sm:bottom-[3%]",
  red: "bottom-[1%] max-md:bottom-[2%] sm:bottom-[3%]",
  brown: "bottom-[6%] max-md:bottom-[5%] sm:bottom-[8%]",
  cocoa: "bottom-[6%] max-md:bottom-[5%] sm:bottom-[8%]",
}

const THEME_PEDESTAL: Record<
  ProductSlideTheme,
  { core: string; mid: string; width: string }
> = {
  cream: {
    core: "rgba(0,0,0,0.38)",
    mid: "rgba(0,0,0,0.2)",
    width: "88%",
  },
  yellow: {
    core: "rgba(0,0,0,0.22)",
    mid: "rgba(0,0,0,0.12)",
    width: "78%",
  },
  green: {
    core: "rgba(0,0,0,0.52)",
    mid: "rgba(0,0,0,0.28)",
    width: "78%",
  },
  red: {
    core: "rgba(0,0,0,0.55)",
    mid: "rgba(0,0,0,0.3)",
    width: "78%",
  },
  brown: {
    core: "rgba(0,0,0,0.5)",
    mid: "rgba(0,0,0,0.28)",
    width: "78%",
  },
  cocoa: {
    core: "rgba(0,0,0,0.55)",
    mid: "rgba(0,0,0,0.3)",
    width: "78%",
  },
}

/** Studio spotlight over slide surface (reference .slide-bg::before). */
const THEME_SPOTLIGHT: Record<ProductSlideTheme, string> = {
  cream:
    "bg-[radial-gradient(ellipse_70%_55%_at_32%_58%,oklch(88%_0.03_85/0.55),transparent_72%)]",
  yellow:
    "bg-[radial-gradient(ellipse_70%_55%_at_32%_58%,oklch(92%_0.12_95/0.5),transparent_72%)]",
  green:
    "bg-[radial-gradient(ellipse_70%_55%_at_32%_58%,oklch(48%_0.06_125/0.35),transparent_72%)]",
  red:
    "bg-[radial-gradient(ellipse_70%_55%_at_32%_58%,oklch(42%_0.08_45/0.4),transparent_72%)]",
  brown:
    "bg-[radial-gradient(ellipse_70%_55%_at_32%_58%,oklch(68%_0.1_55/0.4),transparent_72%)]",
  cocoa:
    "bg-[radial-gradient(ellipse_70%_55%_at_32%_58%,oklch(52%_0.07_55/0.38),transparent_72%)]",
}

/**
 * Product-cluster floaters — positions tuned to reference HTML.
 * Reuses only productSlideAssets URLs (+ decorativeLeaf on green).
 */
/** Green / yellow / cream: rendered on full slide (product + copy). Red: cluster only. */
const SLIDE_FLOATER_THEMES = new Set<ProductSlideTheme>([
  "green",
  "yellow",
  "cream",
  "brown",
  "cocoa",
])

const CLUSTER_FLOATERS: Record<ProductSlideTheme, ClusterFloaterDef[]> = {
  green: [
    {
      source: "floaterB",
      className:
        "left-[6%] top-[8%] w-[38%] max-w-[315px] -rotate-[6deg] max-lg:left-[4%] max-lg:w-[34%] max-lg:max-w-[273px]",
      width: 357,
      height: 357,
      sizes: "315px",
      depth: "front",
      delay: 0.18,
    },
    {
      source: "floaterA",
      className: "left-[14%] top-[30%] w-[7%] max-w-[46px] rotate-[18deg]",
      width: 60,
      height: 60,
      sizes: "46px",
      depth: "back",
      blur: "md",
      delay: 0.24,
    },
    {
      source: "floaterC",
      className:
        "left-[20%] top-[42%] w-[8%] max-w-[52px] -rotate-[10deg] max-lg:top-[46%]",
      width: 70,
      height: 70,
      sizes: "52px",
      depth: "front",
      delay: 0.5,
    },
    {
      source: "floaterRepeat",
      className: "left-[40%] top-[26%] w-[7%] max-w-[44px] -rotate-[28deg]",
      width: 65,
      height: 65,
      sizes: "44px",
      depth: "back",
      blur: "lg",
      delay: 0.4,
    },
  ],
  red: [
    {
      source: "floaterB",
      className:
        "right-[-5%] bottom-[-2%] w-[13%] max-w-[88px] rotate-[15deg]",
      width: 130,
      height: 130,
      sizes: "88px",
      depth: "back",
      blur: "xl",
      hideMobile: true,
    },
    {
      source: "floaterB",
      className: "right-[-2%] top-[10%] w-[10%] max-w-[68px]",
      width: 100,
      height: 100,
      sizes: "68px",
      depth: "back",
      blur: "xl",
      hideMobile: true,
    },
    {
      source: "floaterC",
      className: "left-[3%] top-0 w-[12%] max-w-[80px]",
      width: 110,
      height: 110,
      sizes: "80px",
      depth: "back",
      blur: "md",
      delay: 0.2,
    },
    {
      source: "floaterRepeat",
      className: "right-[38%] bottom-[6%] w-[9%] max-w-[60px]",
      width: 80,
      height: 80,
      sizes: "60px",
      depth: "back",
      blur: "lg",
      delay: 0.35,
    },
    {
      source: "floaterB",
      className:
        "left-[20%] top-[-10%] w-[46%] max-w-[280px] max-md:w-[40%] max-md:max-w-[200px]",
      width: 320,
      height: 280,
      sizes: "280px",
      depth: "mid",
      delay: 0.1,
    },
    {
      source: "floaterA",
      className:
        "left-[-6%] bottom-[4%] w-[23%] max-w-[150px] max-md:left-0 max-md:w-[20%]",
      width: 180,
      height: 180,
      sizes: "150px",
      depth: "mid",
      delay: 0.4,
    },
    {
      source: "floaterD",
      className:
        "right-[5%] top-[34%] w-[13%] max-w-[90px] rotate-[18deg] max-md:hidden",
      width: 120,
      height: 120,
      sizes: "90px",
      depth: "back",
      blur: "md",
    },
    {
      source: "floaterD",
      className: "right-0 top-[6%] w-[14%] max-w-[96px] rotate-[18deg]",
      width: 130,
      height: 130,
      sizes: "96px",
      depth: "front",
      delay: 0.5,
    },
    {
      source: "floaterRepeat",
      className:
        "left-[2%] bottom-[14%] w-[10%] max-w-[72px] -rotate-[30deg]",
      width: 100,
      height: 100,
      sizes: "72px",
      depth: "front",
      delay: 0.65,
    },
    {
      source: "floaterC",
      className: "right-[6%] bottom-[10%] w-[9%] max-w-[64px]",
      width: 90,
      height: 90,
      sizes: "64px",
      depth: "front",
      delay: 0.8,
    },
    {
      source: "floaterRepeat",
      className: "right-[14%] bottom-[18%] w-[8%] max-w-[58px]",
      width: 80,
      height: 80,
      sizes: "58px",
      depth: "over",
      delay: 1,
    },
  ],
  yellow: [
    {
      source: "floaterB",
      className:
        "left-[70%] top-[20%] w-[11%] max-w-[72px] -rotate-[24deg] max-lg:left-[66%] max-lg:top-[54%]",
      width: 95,
      height: 95,
      sizes: "72px",
      depth: "back",
      blur: "xl",
      delay: 0.1,
      mobileCopyBackdrop: true,
    },
    {
      source: "floaterExtra",
      className:
        "left-[74%] top-[12%] w-[7%] max-w-[44px] -rotate-[14deg] max-lg:left-[72%] max-lg:top-[48%]",
      width: 65,
      height: 65,
      sizes: "44px",
      depth: "back",
      blur: "md",
      delay: 0.4,
      mobileCopyBackdrop: true,
    },
    {
      source: "floaterC",
      className:
        "left-[8%] top-[20%] w-[12%] max-w-[82px] -rotate-[31deg] max-lg:w-[9%] max-lg:max-w-[58px]",
      width: 110,
      height: 110,
      sizes: "82px",
      depth: "back",
      blur: "lg",
      delay: 0.22,
    },
    {
      source: "floaterExtra",
      className:
        "left-[66%] top-[46%] w-[8%] max-w-[52px] rotate-[19deg] max-lg:left-[10%] max-lg:top-[60%]",
      width: 75,
      height: 75,
      sizes: "52px",
      depth: "back",
      blur: "lg",
      delay: 0.34,
    },
    {
      source: "floaterA",
      className:
        "left-[5%] bottom-[36%] w-[8%] max-w-[50px] rotate-[27deg] max-lg:top-[58%] max-lg:bottom-auto",
      width: 70,
      height: 70,
      sizes: "50px",
      depth: "back",
      blur: "md",
    },
    {
      source: "floaterB",
      className:
        "left-[28%] top-[12%] w-[20%] max-w-[150px] -rotate-[38deg] max-lg:left-[22%] max-lg:w-[18%] max-lg:max-w-[120px]",
      width: 185,
      height: 185,
      sizes: "150px",
      depth: "mid",
      delay: 0.14,
    },
    {
      source: "floaterC",
      className:
        "left-[6%] top-[14%] w-[15%] max-w-[108px] -rotate-[22deg] max-lg:left-[6%] max-lg:w-[10%] max-lg:max-w-[68px]",
      width: 130,
      height: 130,
      sizes: "108px",
      depth: "front",
      delay: 0.38,
    },
    {
      source: "floaterD",
      className:
        "left-[44%] top-[24%] w-[13%] max-w-[92px] rotate-[33deg] max-lg:left-[42%] max-lg:w-[9%] max-lg:max-w-[60px]",
      width: 118,
      height: 118,
      sizes: "92px",
      depth: "front",
      delay: 0.54,
    },
    {
      source: "floaterB",
      className:
        "left-[14%] bottom-[28%] w-[12%] max-w-[82px] rotate-[44deg] max-lg:bottom-[24%]",
      width: 105,
      height: 105,
      sizes: "82px",
      depth: "mid",
      delay: 0.68,
    },
    {
      source: "floaterD",
      className: "left-[20%] top-[38%] w-[8%] max-w-[50px] rotate-[11deg]",
      width: 75,
      height: 75,
      sizes: "50px",
      depth: "front",
      delay: 0.28,
    },
    {
      source: "floaterC",
      className:
        "left-[38%] bottom-[18%] w-[6%] max-w-[38px] rotate-[5deg] max-lg:left-[34%]",
      width: 58,
      height: 58,
      sizes: "38px",
      depth: "over",
      delay: 0.96,
    },
    {
      source: "floaterD",
      className:
        "left-[52%] top-[60%] w-[7%] max-w-[40px] -rotate-[9deg] max-lg:top-[66%]",
      width: 62,
      height: 62,
      sizes: "40px",
      depth: "back",
      blur: "md",
      delay: 0.5,
    },
  ],
  cream: [],
  brown: [],
  cocoa: [],
}

const CREAM_FLOATERS: ClusterFloaterDef[] = [
    {
      source: "floaterA",
      className:
        "left-[6%] top-[14%] w-[14%] max-w-[88px] -rotate-[17deg] max-lg:left-[4%]",
      width: 120,
      height: 120,
      sizes: "88px",
      depth: "back",
      blur: "xxl",
      delay: 0,
    },
    {
      source: "floaterB",
      className:
        "left-[70%] top-[16%] w-[10%] max-w-[62px] rotate-[29deg] max-lg:left-[64%] max-lg:top-[50%]",
      width: 85,
      height: 85,
      sizes: "62px",
      depth: "back",
      blur: "lg",
      delay: 0.14,
    },
    {
      source: "floaterRepeat",
      className:
        "left-[76%] top-[44%] w-[8%] max-w-[48px] -rotate-[8deg] max-lg:left-[8%] max-lg:top-[62%]",
      width: 70,
      height: 70,
      sizes: "48px",
      depth: "back",
      blur: "md",
      delay: 0.26,
    },
    {
      source: "floaterD",
      className:
        "left-[42%] top-[8%] w-[8%] max-w-[46px] rotate-[35deg] max-lg:left-[38%]",
      width: 65,
      height: 65,
      sizes: "46px",
      depth: "back",
      blur: "md",
    },
    {
      source: "floaterC",
      className:
        "left-[2%] bottom-[32%] w-[9%] max-w-[54px] -rotate-[24deg] max-lg:bottom-[28%]",
      width: 75,
      height: 75,
      sizes: "54px",
      depth: "back",
      blur: "md",
      delay: 0.32,
    },
    {
      source: "floaterA",
      className:
        "left-[68%] bottom-[28%] w-[8%] max-w-[50px] rotate-[13deg] max-lg:left-[72%] max-lg:bottom-[34%]",
      width: 70,
      height: 70,
      sizes: "50px",
      depth: "back",
      blur: "md",
      delay: 0.4,
    },
    {
      source: "floaterD",
      className:
        "left-[10%] bottom-[12%] w-[18%] max-w-[120px] -rotate-[11deg] max-lg:w-[16%] max-lg:max-w-[100px]",
      width: 150,
      height: 150,
      sizes: "120px",
      depth: "mid",
      delay: 0.2,
    },
    {
      source: "floaterB",
      className:
        "left-[52%] top-[32%] w-[10%] max-w-[66px] rotate-[19deg] max-lg:left-[48%]",
      width: 90,
      height: 90,
      sizes: "66px",
      depth: "mid",
      blur: "sm",
      delay: 0.48,
    },
    {
      source: "floaterC",
      className:
        "left-[74%] top-[8%] w-[9%] max-w-[56px] -rotate-[32deg] max-lg:top-[46%]",
      width: 80,
      height: 80,
      sizes: "56px",
      depth: "mid",
      delay: 0.56,
    },
    {
      source: "floaterRepeat",
      className:
        "left-[26%] bottom-[14%] w-[11%] max-w-[70px] -rotate-[27deg] max-lg:left-[22%]",
      width: 100,
      height: 100,
      sizes: "70px",
      depth: "front",
      delay: 0.68,
    },
    {
      source: "floaterA",
      className:
        "left-[58%] top-[22%] w-[7%] max-w-[40px] rotate-[42deg] max-lg:left-[54%]",
      width: 60,
      height: 60,
      sizes: "40px",
      depth: "front",
      delay: 0.82,
    },
    {
      source: "floaterB",
      className: "left-[16%] top-[26%] w-[9%] max-w-[58px] rotate-[7deg]",
      width: 80,
      height: 80,
      sizes: "58px",
      depth: "front",
      delay: 0.44,
    },
    {
      source: "floaterD",
      className:
        "left-[64%] bottom-[18%] w-[8%] max-w-[44px] -rotate-[15deg] max-lg:left-[60%]",
      width: 68,
      height: 68,
      sizes: "44px",
      depth: "front",
      delay: 0.58,
    },
    {
      source: "floaterRepeat",
      className: "left-[5%] top-[22%] w-[8%] max-w-[46px] rotate-[23deg]",
      width: 65,
      height: 65,
      sizes: "46px",
      depth: "front",
      delay: 0.72,
    },
    {
      source: "floaterC",
      className:
        "left-[36%] top-[58%] w-[7%] max-w-[38px] -rotate-[6deg] max-lg:top-[64%]",
      width: 55,
      height: 55,
      sizes: "38px",
      depth: "over",
      delay: 0.9,
    },
    {
      source: "floaterA",
      className:
        "left-[48%] bottom-[8%] w-[12%] max-w-[72px] rotate-[16deg] max-lg:hidden",
      width: 95,
      height: 95,
      sizes: "72px",
      depth: "back",
      blur: "lg",
      delay: 0.36,
    },
]

/** Brown (Flavored Oats): subtle oat scatter, biased to the image (left) half so it
 *  never competes with the oat spill at the pack base. Max 2 blurred back layers. */
const BROWN_FLOATERS: ClusterFloaterDef[] = [
  {
    source: "floaterB",
    className: "left-[7%] top-[16%] w-[9%] max-w-[58px] -rotate-[16deg]",
    width: 80,
    height: 80,
    sizes: "58px",
    depth: "back",
    blur: "lg",
    delay: 0.1,
  },
  {
    source: "floaterD",
    className: "left-[34%] top-[12%] w-[8%] max-w-[50px] rotate-[22deg]",
    width: 70,
    height: 70,
    sizes: "50px",
    depth: "back",
    blur: "md",
    delay: 0.3,
  },
  {
    source: "floaterA",
    className:
      "left-[10%] top-[30%] w-[11%] max-w-[70px] -rotate-[12deg] max-lg:left-[8%]",
    width: 95,
    height: 95,
    sizes: "70px",
    depth: "front",
    delay: 0.2,
  },
  {
    source: "floaterC",
    className: "left-[26%] top-[22%] w-[8%] max-w-[52px] rotate-[18deg]",
    width: 72,
    height: 72,
    sizes: "52px",
    depth: "front",
    delay: 0.42,
  },
  {
    source: "floaterRepeat",
    className:
      "left-[40%] top-[40%] w-[7%] max-w-[44px] -rotate-[24deg] max-lg:left-[36%]",
    width: 65,
    height: 65,
    sizes: "44px",
    depth: "mid",
    delay: 0.54,
  },
  {
    source: "floaterA",
    className:
      "left-[5%] bottom-[34%] w-[8%] max-w-[50px] rotate-[9deg] max-lg:bottom-[30%]",
    width: 70,
    height: 70,
    sizes: "50px",
    depth: "over",
    delay: 0.7,
  },
]

/** Cocoa (Flaxseed & Ginger): all ginger roots on the image (left) half as sharp
 *  foreground; only a couple of soft oat scatter back layers, also left-biased. */
const COCOA_FLOATERS: ClusterFloaterDef[] = [
  {
    source: "floaterA",
    className:
      "left-[6%] top-[28%] w-[12%] max-w-[78px] -rotate-[10deg] max-lg:left-[6%]",
    width: 100,
    height: 100,
    sizes: "78px",
    depth: "front",
    delay: 0.18,
  },
  {
    source: "floaterC",
    className: "left-[30%] top-[16%] w-[10%] max-w-[64px] rotate-[16deg]",
    width: 88,
    height: 88,
    sizes: "64px",
    depth: "front",
    delay: 0.34,
  },
  {
    source: "floaterB",
    className: "left-[10%] top-[14%] w-[9%] max-w-[58px] rotate-[12deg]",
    width: 80,
    height: 80,
    sizes: "58px",
    depth: "back",
    blur: "md",
    delay: 0.26,
  },
  {
    source: "floaterD",
    className:
      "left-[34%] bottom-[34%] w-[8%] max-w-[50px] -rotate-[20deg] max-lg:left-[30%]",
    width: 70,
    height: 70,
    sizes: "50px",
    depth: "back",
    blur: "lg",
    delay: 0.44,
  },
]

CLUSTER_FLOATERS.cream = CREAM_FLOATERS
CLUSTER_FLOATERS.brown = BROWN_FLOATERS
CLUSTER_FLOATERS.cocoa = COCOA_FLOATERS

const TEXT_BACKDROP_LAYERS: Record<ProductSlideTheme, TextBackdropDef[]> = {
  cream: [],
  yellow: [],
  green: [],
  brown: [],
  cocoa: [],
  red: [
    {
      source: "floaterRepeat",
      className: "absolute -right-[8%] top-[8%] w-[min(40vw,200px)]",
      width: 200,
      height: 200,
      sizes: "200px",
      blurClass: "blur-[18px]",
      opacityClass: "opacity-[0.14]",
      drift: "a",
      delay: 0.1,
    },
    {
      source: "floaterRepeat",
      className: "absolute right-[0%] top-[42%] w-[min(38vw,175px)]",
      width: 175,
      height: 175,
      sizes: "175px",
      blurClass: "blur-[14px]",
      opacityClass: "opacity-[0.11]",
      drift: "c",
      delay: 1.3,
    },
    {
      source: "floaterC",
      className: "absolute left-[6%] top-[22%] w-[min(28vw,130px)]",
      width: 130,
      height: 130,
      sizes: "130px",
      blurClass: "blur-[12px]",
      opacityClass: "opacity-[0.1]",
      drift: "d",
      delay: 1.9,
    },
  ],
}

function floaterSrc(art: ProductSlideArt, source: FloaterSource) {
  if (source === "floaterExtra") {
    return art.floaterExtra ?? art.floaterA
  }
  return art[source] ?? art.floaterA
}

function clusterFloaterSrc(art: ProductSlideArt, source: ClusterFloaterSource) {
  if (source === "decorativeLeaf") return assets.decorativeLeaf
  return floaterSrc(art, source)
}

function backdropSrc(art: ProductSlideArt, source: TextBackdropDef["source"]) {
  if (source === "decorativeLeaf") return assets.decorativeLeaf
  return floaterSrc(art, source)
}

function ProductPackPedestal({ theme }: { theme: ProductSlideTheme }) {
  const { core, mid, width } = THEME_PEDESTAL[theme]
  return (
    <div
      className="pointer-events-none absolute bottom-[-4%] left-1/2 z-[4] h-[12%] -translate-x-1/2 translate-y-[8%] sm:bottom-[-5%] sm:translate-y-[10%]"
      style={{ width }}
      aria-hidden
    >
      <div
        className="absolute inset-0 blur-[12px]"
        style={{
          background: `radial-gradient(ellipse 100% 100% at 50% 72%, ${core} 0%, ${mid} 40%, transparent 74%)`,
          transform: "scaleY(0.5)",
        }}
      />
      <div
        className="absolute bottom-0 left-[10%] right-[10%] h-[40%] opacity-90 blur-[8px]"
        style={{
          background: `radial-gradient(ellipse 100% 100% at 50% 80%, ${core} 0%, transparent 70%)`,
        }}
      />
    </div>
  )
}

function ClusterFloater({
  def,
  art,
  theme,
  softenOnMobile = false,
}: {
  def: ClusterFloaterDef
  art: ProductSlideArt
  theme: ProductSlideTheme
  /** Slide canvas: blur floaters on mobile so they never compete with copy */
  softenOnMobile?: boolean
}) {
  const mobileSoft =
    def.mobileCopyBackdrop || softenOnMobile
  const image = (
    <RemoteAssetImage
      src={clusterFloaterSrc(art, def.source)}
      alt=""
      width={def.width}
      height={def.height}
      className={cn(
        "h-auto w-full object-contain",
        def.blur ? BLUR_STYLES[def.blur] : THEME_SHARP_SHADOW[theme],
        mobileSoft && MOBILE_COPY_BACKDROP_IMG
      )}
      sizes={def.sizes}
    />
  )
  const positionClass = cn(
    def.className,
    def.hideMobile && "max-md:hidden",
    mobileSoft && "max-lg:z-[2]"
  )
  const mobileBackdropLayer =
    mobileSoft &&
    (def.depth === "front" || def.depth === "over")

  if (def.depth === "back" || mobileBackdropLayer) {
    return (
      <div
        className={cn(
          "pointer-events-none absolute",
          mobileBackdropLayer ? DEPTH_Z.back : DEPTH_Z.back,
          positionClass
        )}
        aria-hidden
      >
        {image}
      </div>
    )
  }

  if (def.depth === "mid") {
    return (
      <Floater
        delay={def.delay ?? 0}
        className={cn(DEPTH_Z.mid, positionClass)}
      >
        {image}
      </Floater>
    )
  }

  return (
    <Floater
      delay={def.delay}
      className={cn(DEPTH_Z[def.depth], positionClass)}
    >
      {image}
    </Floater>
  )
}

/** Full-slide float canvas (product + copy zones) for green, yellow, cream. */
function ProductSlideFloatCanvas({
  theme,
  art,
}: {
  theme: ProductSlideTheme
  art: ProductSlideArt
}) {
  const floaters = CLUSTER_FLOATERS[theme]
  const backAndMid = floaters.filter(
    (f) => f.depth === "back" || f.depth === "mid"
  )
  const frontAndOver = floaters.filter(
    (f) => f.depth === "front" || f.depth === "over"
  )
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden max-lg:z-0"
        aria-hidden
      >
        {backAndMid.map((def, index) => (
          <ClusterFloater
            key={`slide-bg-${def.source}-${def.depth}-${index}`}
            def={def}
            art={art}
            theme={theme}
            softenOnMobile
          />
        ))}
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-[14] overflow-hidden max-lg:hidden"
        aria-hidden
      >
        {frontAndOver.map((def, index) => (
          <ClusterFloater
            key={`slide-fg-${def.source}-${def.depth}-${index}`}
            def={def}
            art={art}
            theme={theme}
          />
        ))}
      </div>
    </>
  )
}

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
  brown:
    "bg-[linear-gradient(123deg,#c47a45_0%,#9a4f28_45%,#7e3d1d_100%)]",
  cocoa:
    "bg-[linear-gradient(123deg,#6b4427_0%,#4a2c17_45%,#33200f_100%)]",
}

const THEME_EYEBROW: Record<ProductSlideTheme, string> = {
  cream: "text-soil/70",
  yellow: "text-soil/70",
  green: "text-cream/75",
  red: "text-cream/75",
  brown: "text-cream/75",
  cocoa: "text-cream/75",
}

const THEME_TITLE: Record<ProductSlideTheme, string> = {
  cream: "text-soil",
  yellow: "text-soil",
  green: "text-mustard",
  red: "text-mustard",
  brown: "text-mustard",
  cocoa: "text-mustard",
}

const THEME_ACCENT: Record<ProductSlideTheme, string> = {
  cream: "text-soil/80",
  yellow: "text-soil/80",
  green: "text-cream/85",
  red: "text-cream/85",
  brown: "text-cream/85",
  cocoa: "text-cream/85",
}

const THEME_BODY: Record<ProductSlideTheme, string> = {
  cream: "text-soil/90",
  yellow: "text-soil/90",
  green: "text-white",
  red: "text-cream/95",
  brown: "text-cream/95",
  cocoa: "text-cream/95",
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

const BACKDROP_DRIFT: Record<
  NonNullable<TextBackdropDef["drift"]>,
  { y: number[]; x: number[] }
> = {
  a: { y: [0, 14, 0], x: [0, 6, 0] },
  b: { y: [0, 10, 0], x: [0, -8, 0] },
  c: { y: [0, 18, 0], x: [0, -5, 0] },
  d: { y: [0, 8, 0], x: [0, 10, 0] },
}

const BACKDROP_DRIFT_MS: Record<
  NonNullable<TextBackdropDef["drift"]>,
  number
> = {
  a: 9,
  b: 10.5,
  c: 11,
  d: 8.5,
}

function BackgroundDrift({
  children,
  className,
  variant = "a",
  delay = 0,
}: {
  children: ReactNode
  className?: string
  variant?: NonNullable<TextBackdropDef["drift"]>
  delay?: number
}) {
  const reduceMotion = useReducedMotion()
  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }
  const driftAnim = BACKDROP_DRIFT[variant]
  return (
    <motion.div
      className={className}
      animate={driftAnim}
      transition={{
        duration: BACKDROP_DRIFT_MS[variant],
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      {children}
    </motion.div>
  )
}

function ProductSlideTextBackdrop({
  theme,
  art,
}: {
  theme: ProductSlideTheme
  art: ProductSlideArt
}) {
  const layers = TEXT_BACKDROP_LAYERS[theme]
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      {layers.map((layer, index) => {
        const image = (
          <RemoteAssetImage
            src={backdropSrc(art, layer.source)}
            alt=""
            width={layer.width}
            height={layer.height}
            className="h-auto w-full object-contain"
            sizes={layer.sizes}
          />
        )
        const layerClass = cn(
          layer.className,
          layer.blurClass,
          layer.opacityClass,
          theme === "red" && "overflow-hidden rounded-[28%]"
        )
        if (!layer.drift) {
          return (
            <div key={`backdrop-${index}`} className={layerClass}>
              {image}
            </div>
          )
        }
        return (
          <BackgroundDrift
            key={`backdrop-${index}`}
            className={layerClass}
            variant={layer.drift}
            delay={layer.delay ?? 0}
          >
            {image}
          </BackgroundDrift>
        )
      })}
    </div>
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
  const useSlideCanvas = SLIDE_FLOATER_THEMES.has(theme)
  const floaters = useSlideCanvas ? [] : CLUSTER_FLOATERS[theme]
  const backAndMid = floaters.filter(
    (f) => f.depth === "back" || f.depth === "mid"
  )
  const frontAndOver = floaters.filter(
    (f) => f.depth === "front" || f.depth === "over"
  )

  const cluster = (
    <div className="relative mx-auto h-[min(40dvh,340px)] w-full max-w-[min(94vw,640px)] overflow-visible sm:h-[min(74vh,560px)] sm:max-w-[680px] lg:h-[min(78vh,640px)] lg:max-w-[760px]">
      {backAndMid.map((def, index) => (
        <ClusterFloater
          key={`cluster-${def.source}-${def.depth}-${index}`}
          def={def}
          art={art}
          theme={theme}
        />
      ))}
      <div
        className={cn(
          "absolute inset-x-0 top-0 z-[8] flex items-end justify-center px-[4%]",
          THEME_PACK_SLOT[theme]
        )}
      >
        {theme === "red" ? (
          <div
            className="pointer-events-none absolute bottom-[-2%] left-[4%] z-[5] h-[6%] w-[22%] translate-y-[8%] max-md:left-[6%] max-md:w-[18%]"
            aria-hidden
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 45%, transparent 70%)",
              filter: "blur(7px)",
              transform: "scaleY(0.7)",
            }}
          />
        ) : null}
        <ProductPackPedestal theme={theme} />
        {art.packSecondary ? (
          <div className="relative flex h-full w-full items-end justify-center">
            <RemoteAssetImage
              src={art.pack}
              alt={packAlt}
              width={861}
              height={627}
              className={cn(
                "relative z-[2] h-[92%] w-auto object-contain object-bottom",
                THEME_PACK_LIFT[theme],
                THEME_PACK_IMAGE[theme]
              )}
              sizes="(max-width: 768px) 60vw, 520px"
              priority={packPriority}
            />
            <RemoteAssetImage
              src={art.packSecondary}
              alt=""
              width={538}
              height={504}
              className={cn(
                "relative z-[3] -ml-[22%] h-[62%] w-auto self-end object-contain object-bottom",
                THEME_PACK_LIFT[theme],
                THEME_PACK_IMAGE[theme]
              )}
              sizes="(max-width: 768px) 46vw, 360px"
            />
          </div>
        ) : (
          <div
            className={cn(
              "relative mx-auto h-full w-full",
              THEME_PACK_CONTAINER[theme]
            )}
          >
            <RemoteAssetImage
              src={art.pack}
              alt={packAlt}
              fill
              className={cn(THEME_PACK_LIFT[theme], THEME_PACK_IMAGE[theme])}
              sizes="(max-width: 768px) 92vw, 680px"
              priority={packPriority}
            />
          </div>
        )}
      </div>
      {art.packSpill ? (
        <div
          className="pointer-events-none absolute bottom-[3%] left-1/2 z-[10] w-[min(92%,520px)] -translate-x-1/2 max-md:bottom-[4%] sm:bottom-[5%]"
          aria-hidden
        >
          <div
            className="absolute inset-x-[6%] bottom-[8%] h-[36%] blur-[12px]"
            style={{
              background:
                "radial-gradient(ellipse 100% 100% at 50% 80%, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.22) 45%, transparent 72%)",
              transform: "scaleY(0.5)",
            }}
          />
          <RemoteAssetImage
            src={art.packSpill}
            alt=""
            width={520}
            height={340}
            className="relative h-auto w-full object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.32)]"
            sizes="(max-width: 768px) 88vw, 520px"
          />
        </div>
      ) : null}
      {frontAndOver.map((def, index) => (
        <ClusterFloater
          key={`cluster-fg-${def.source}-${def.depth}-${index}`}
          def={def}
          art={art}
          theme={theme}
        />
      ))}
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
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-0",
          THEME_SPOTLIGHT[t]
        )}
        aria-hidden
      />
      {SLIDE_FLOATER_THEMES.has(t) ? (
        <ProductSlideFloatCanvas theme={t} art={productSlideAssets[t]} />
      ) : null}
      <div className="relative z-[1] mx-auto flex h-full min-h-0 w-full max-w-[1512px] flex-1 flex-col justify-center gap-6 px-4 py-6 pb-24 max-md:justify-start max-md:gap-3 max-md:py-3 max-md:pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] max-lg:z-20 sm:gap-10 sm:px-8 sm:py-12 sm:pb-24 lg:min-h-0 lg:flex-row lg:items-center lg:gap-6 lg:px-12 lg:py-8 lg:pb-12 xl:px-16">
        <div
          className={cn(
            "flex w-full min-w-0 shrink-0 items-center justify-center overflow-visible max-md:flex-none max-md:pt-1 lg:min-h-0 lg:flex-[1.05] lg:max-w-[820px] lg:justify-start",
            SLIDE_FLOATER_THEMES.has(t) && "relative z-[8]"
          )}
        >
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
          className="relative z-10 flex min-h-0 w-full max-w-[608px] shrink flex-col max-md:gap-3 max-lg:z-30 lg:flex-[0.95]"
        >
          {TEXT_BACKDROP_LAYERS[t].length > 0 ? (
            <ProductSlideTextBackdrop
              theme={t}
              art={productSlideAssets[t]}
            />
          ) : null}
          <div className="relative z-10 flex flex-col gap-5 max-md:gap-3 lg:gap-6">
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
                href={product.ctaHref}
                label={product.ctaLabel}
                className={cn(
                  "w-full max-w-xs uppercase tracking-[0.12em] shadow-[0_12px_32px_rgba(0,0,0,0.25)] sm:max-w-none",
                  (t === "yellow" || t === "cream") &&
                    "shadow-[0_12px_32px_rgba(81,37,20,0.2)]"
                )}
              />
            </div>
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
