/**
 * Local static file under `public/assets/`. Returns the raw path with spaces — do NOT
 * pre-encode here, or next/image will double-encode it (works in dev, 404s in production).
 */
export function assetFile(filename: string): string {
  return `/assets/${filename}`
}

export type ProductSlideArt = {
  pack: string
  /** Optional loose-ingredient pile composited in front of / below the pack (e.g. brown oats spill) */
  packSpill?: string
  /** Optional second product box shown beside the main pack (e.g. brown horizontal torn box) */
  packSecondary?: string
  floaterA: string
  floaterB: string
  floaterC: string
  floaterD: string
  /** Lower duplicate floater slot; defaults to `floaterA` when omitted */
  floaterRepeat?: string
  /** Optional extra ingredient (e.g. cinnamon quill, top-view coconut) */
  floaterExtra?: string
}

export const productSlideAssets: Record<
  "cream" | "yellow" | "green" | "red" | "brown" | "cocoa",
  ProductSlideArt
> = {
  cream: {
    pack: assetFile("quick-cooking-oats.png"),
    floaterA: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 9.png"
    ),
    floaterB: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 8.png"
    ),
    floaterC: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 6.1 1.png"
    ),
    floaterD: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 3.2 1.png"
    ),
    floaterRepeat: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 8.png"
    ),
  },
  yellow: {
    pack: assetFile("banana-cinnamon-granola.png"),
    floaterA: assetFile("floating-cinnamon-sticks-aromatic-spice-burst 1.png"),
    floaterB: assetFile("floating-cinnamon-sticks-aromatic-spice-burst 1.png"),
    floaterC: assetFile(
      "group-pairs-two-slices-banana-isolated copy 2 1.png"
    ),
    floaterD: assetFile(
      "group-pairs-two-slices-banana-isolated copy 2 1.png"
    ),
    floaterRepeat: assetFile("floating-cinnamon-sticks-aromatic-spice-burst 1.png"),
    floaterExtra: assetFile("yellow-cinnamon-quill.png"),
  },
  green: {
    pack: assetFile("coconut-raisins-granola.png"),
    floaterA: assetFile("date.png"),
    floaterB: assetFile("coconut.png"),
    floaterC: assetFile("dates1.png"),
    floaterD: assetFile("dates.png"),
    floaterRepeat: assetFile("dates.png"),
  },
  red: {
    pack: assetFile("oats-honey-granola.png"),
    floaterA: assetFile("golden-honey-dripping-from-wooden-dipper 1.png"),
    floaterB: assetFile("golden-liquid-splash-burst-amber-hues 1.png"),
    floaterC: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 3.2 3.png"
    ),
    floaterD: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 7 1.png"
    ),
    floaterRepeat: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 8.png"
    ),
  },
  brown: {
    pack: assetFile("brown-oats-combined.png"),
    floaterA: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 9.png"
    ),
    floaterB: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 6.1 1.png"
    ),
    floaterC: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 8.png"
    ),
    floaterD: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 3.2 1.png"
    ),
    floaterRepeat: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 9.png"
    ),
  },
  cocoa: {
    pack: assetFile("flaxseed-ginger-pack.png"),
    floaterA: assetFile("ginger-root-1.png"),
    floaterB: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 9.png"
    ),
    floaterC: assetFile("ginger-root-2.png"),
    floaterD: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 6.1 1.png"
    ),
    floaterRepeat: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 8.png"
    ),
    floaterExtra: assetFile("ginger-root-1.png"),
  },
}

export const assets = {
  logo: assetFile("Logo.png"),
  wheat: assetFile(
    "vecteezy_wheat-logo-template-vector-illustration-design_11139559-removebg-preview 2.png"
  ),
  /** Decorative wheat (hero, about, blog). PNG has a black matte — use mix-blend-screen on cream. */
  wheatDecor: assetFile("wheat.png"),
  heroProducts: assetFile("hero-products-all-together.png"),
  aboutIllustration: assetFile(
    "photo_2026-05-05_18-48-29__2_-removebg-preview 1.png"
  ),
  decorativeLeaf: assetFile("dates_blur.png"),
  preContactIllustration: assetFile(
    "e7fd81fa-5470-4461-a84f-65266c4f8f59-removebg-preview 1.png"
  ),
  blog1: assetFile("blog-crunchy-banana-snack.png"),
  blog2: assetFile("blog-granola-parfait.png"),
  blog3: assetFile("blog-greek-yoghurt-bowl.png"),
  /** News section imagery (reuses brand photography until dedicated press assets land) */
  newsFactory: assetFile("hero-products-all-together.png"),
  newsFlavor: assetFile("blog-granola-parfait.png"),
  newsFarmers: assetFile("blog-greek-yoghurt-bowl.png"),
  newsExpo: assetFile("blog-crunchy-banana-snack.png"),
  newsWholesale: assetFile(
    "photo_2026-05-05_18-48-29__2_-removebg-preview 1.png"
  ),
  newsCommunity: assetFile("oats-honey-granola.png"),
  /** Contact section full-bleed backdrop */
  contactLeaves: assetFile("Frame 5.png"),
  footerBg: assetFile("Group 1000001775.png"),
  footerLogo: assetFile("image 548.png"),
} as const
