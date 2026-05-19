/** Local static file under `public/assets/` (spaces etc. encoded for URL path). */
export function assetFile(filename: string): string {
  return `/assets/${encodeURIComponent(filename)}`
}

export type ProductSlideArt = {
  pack: string
  floaterA: string
  floaterB: string
  floaterC: string
  floaterD: string
  /** Lower duplicate floater slot; defaults to `floaterA` when omitted */
  floaterRepeat?: string
}

export const productSlideAssets: Record<
  "cream" | "yellow" | "green" | "red",
  ProductSlideArt
> = {
  cream: {
    pack: assetFile("Frame 6.png"),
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
    pack: assetFile("Gemini_Generated_Image_u535lpu535lpu535 1.png"),
    floaterA: assetFile("floating-cinnamon-sticks-aromatic-spice-burst 1.png"),
    floaterB: assetFile("golden-honey-dripping-from-wooden-dipper 1.png"),
    floaterC: assetFile("golden-liquid-splash-burst-amber-hues 1.png"),
    floaterD: assetFile(
      "group-pairs-two-slices-banana-isolated copy 2 1.png"
    ),
    floaterRepeat: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 3.2 1.png"
    ),
  },
  green: {
    pack: assetFile("Gemini_Generated_Image_44uc1o44uc1o44uc 1.png"),
    floaterA: assetFile("Layer 5 copy 6.png"),
    floaterB: assetFile("Layer 5 copy 5 1.png"),
    floaterC: assetFile("Layer 5 copy 2 1.png"),
    floaterD: assetFile("Layer 5 copy 4 1.png"),
  },
  red: {
    pack: assetFile("Gemini_Generated_Image_kaq5k9kaq5k9kaq5 1.png"),
    floaterA: assetFile(
      "halfopened-coconut-shell-showcasing-its-creamy-white-interior-small-bite-taken-out-it-its-delectable-treat-image-portrays-freshness-tropical-vibes copy 2 1.png"
    ),
    floaterB: assetFile(
      "halfopened-coconut-shell-showcasing-its-creamy-white-interior-small-bite-taken-out-it-its-delectable-treat-image-portrays-freshness-tropical-vibes copy 2 2.png"
    ),
    floaterC: assetFile(
      "dry-multigrain-cereals-are-poured-into-pile-isolated-white-background copy 7 1.png"
    ),
    floaterD: assetFile("Layer 5 copy 7.png"),
  },
}

export const assets = {
  logo: assetFile("Logo.png"),
  wheat: assetFile(
    "vecteezy_wheat-logo-template-vector-illustration-design_11139559-removebg-preview 2.png"
  ),
  /** Decorative wheat (hero, about, blog). PNG has a black matte — use mix-blend-screen on cream. */
  wheatDecor: assetFile("wheat.png"),
  heroProducts: assetFile("together 1.png"),
  aboutIllustration: assetFile(
    "photo_2026-05-05_18-48-29__2_-removebg-preview 1.png"
  ),
  decorativeLeaf: assetFile("Layer 5 copy 4 1.png"),
  preContactIllustration: assetFile(
    "e7fd81fa-5470-4461-a84f-65266c4f8f59-removebg-preview 1.png"
  ),
  blog1: "https://www.figma.com/api/mcp/asset/40fe6168-04d2-45d8-93e5-0dfe5acec65b",
  blog2: "https://www.figma.com/api/mcp/asset/7086940d-0518-444e-b408-e86bc2ff690d",
  blog3: "https://www.figma.com/api/mcp/asset/13f67378-c87a-435a-bca0-3c4762a5964f",
  contactLeaves:
    "https://www.figma.com/api/mcp/asset/b3cc48a5-a08a-40c2-a046-4c86ae17e227",
  contactPanel:
    "https://www.figma.com/api/mcp/asset/3df6c13f-1be7-4df1-8f14-00f1e5c79a5c",
  footerBg:
    "https://www.figma.com/api/mcp/asset/01f04378-3995-4f01-a3ef-17a8447c5e80",
  footerLogo: assetFile("image 548.png"),
} as const
