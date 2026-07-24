import { assets } from "@/lib/assets"

export type SocialPlatform = "tiktok" | "instagram" | "facebook"

export const socialLinks = [
  {
    platform: "tiktok" as const,
    label: "TikTok",
    handle: "@taza_foods",
    href: "https://www.tiktok.com/@taza_foods",
  },
  {
    platform: "instagram" as const,
    label: "Instagram",
    handle: "@tazafoodsethiopia",
    href: "https://www.instagram.com/tazafoodsethiopia/",
  },
  {
    platform: "facebook" as const,
    label: "Facebook",
    handle: "ታዛ / Taza",
    href: "https://www.facebook.com/tazafoodsethiopia",
  },
] as const

export const siteConfig = {
  name: "Ye'taza",
  description:
    "Premium Ethiopian oats and granola — rooted in heritage, crafted with care.",
  url: "https://yetaza.com",
  contact: {
    companyName: "Taza Foods Plc",
    phones: ["+251911606138", "+251956911111"] as const,
    phone: "+251911606138",
    email: "tazafoodsethiopia@gmail.com",
    address: "Lemi Kura Subcity, Ayat Tafo Street",
    /** @deprecated Use `socialLinks` — kept for chat knowledge */
    instagram: socialLinks.find((s) => s.platform === "instagram")!.href,
    social: Object.fromEntries(
      socialLinks.map((s) => [s.platform, s.href])
    ) as Record<SocialPlatform, string>,
  },
} as const

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About us" },
  { href: "#products", label: "Our Products" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
] as const

/** Matches Figma slide frames: cream (oats), yellow, green (`97:87`), red. brown/cocoa = added oats lines. */
export type ProductSlideTheme =
  | "cream"
  | "yellow"
  | "green"
  | "red"
  | "brown"
  | "cocoa"

export const products = [
  {
    id: "oats",
    theme: "cream" as const,
    eyebrow: "OUR PRODUCTS",
    title: "Quick Cooking Oats",
    accent: "Stone-ground, naturally wholesome",
    description:
      "Quick Cooking Oats are designed for those who need a fast, nutritious breakfast option. These oats cook up effortlessly to a creamy texture, making them versatile for a range of recipes from classic oatmeal to innovative breakfast bowls. Convenient and wholesome, they are perfect for busy mornings.",
    ctaLabel: "Order now",
    ctaHref:
      "https://zemengebeya.et/magno/render/0000000001D4DBARm4BN/zemengebeya/productDetail.html?offeringID=0GbP000001UHycXZL7fE&storeId=ckLY000001UHujg08OK8&linkName=CustomersFavoritesFormStore#/",
  },
  {
    id: "banana-cinnamon",
    theme: "yellow" as const,
    eyebrow: "OUR PRODUCTS",
    title: "Banana & Cinnamon Granola",
    accent: "Warm mornings, slow rituals",
    description:
      "This granola combines the rich, comforting taste of ripe bananas with a warm, fragrant touch of cinnamon. It’s crafted to deliver a cozy and indulgent experience, with each bite offering a perfect fusion of fruity and spiced goodness.",
    ctaLabel: "Order now",
    ctaHref:
      "https://zemengebeya.et/magno/render/0000000001D4DBARm4BN/zemengebeya/productDetail.html?offeringID=0GbP000001UI0fihqAvw&storeId=ckLY000001UHujg08OK8#/",
  },
  {
    id: "date-honey",
    theme: "green" as const,
    eyebrow: "OUR PRODUCTS",
    title: "Coconut & Raisins Granola",
    accent: "Silky sweetness, honest ingredients",
    description:
    "Enjoy a tropical escape with Coconut & Raisins Granola, featuring the chewy texture of plump raisins paired with the rich, nutty flavour of toasted coconut. This granola is a deliciously sweet and crunchy treat that brings a taste of paradise to your breakfast.",
    ctaLabel: "Order now",
    ctaHref:
      "https://zemengebeya.et/magno/render/0000000001D4DBARm4BN/zemengebeya/productDetail.html?offeringID=0GbP000001UHz7LEadbE&storeId=ckLY000001UHujg08OK8&linkName=CustomersFavoritesFormStore#/",
  },
  {
    id: "coconut-raisin",
    theme: "red" as const,
    eyebrow: "OUR PRODUCTS",
    title: " Oats & Honey Granola",
    accent: "Tropical calm, grounded crunch",
    description:
      " A delightful blend of wholesome oats and sweet honey, enhanced with aromatic spices and a subtle hint of vanilla. This granola offers a perfect balance of natural sweetness and rich flavour, making it a delicious and satisfying choice for any time of day.",
    ctaLabel: "Order now",
    ctaHref:
      "https://zemengebeya.et/magno/render/0000000001D4DBARm4BN/zemengebeya/productDetail.html?offeringID=0GbP000001UI4ECDZtlA&storeId=ckLY000001UHujg08OK8&linkName=CustomersFavoritesFormStore#/",
  },
  {
    id: "flavored-oats",
    theme: "brown" as const,
    eyebrow: "OUR PRODUCTS",
    title: "Flavored Oats",
    accent: "Naturally flavored, everyday comfort",
    description:
      "Flavored Oats are designed for those who want a warm, comforting twist on a classic nutritious breakfast. These oats cook up effortlessly to a creamy texture, infusing your morning with the fragrant, sweet aroma of real cinnamon. Delightful and wholesome, they are perfect for bringing a cozy touch to busy mornings.",
    ctaLabel: "Order now",
    ctaHref: "#contact" as const,
  },
  {
    id: "flaxseed-ginger",
    theme: "cocoa" as const,
    eyebrow: "OUR PRODUCTS",
    title: "Flaxseed & Ginger Granola",
    accent: "Warming ginger, nourishing flaxseed",
    description:
      "This granola offers a vibrant and invigorating blend, pairing the earthy, nutty crunch of flax seeds with the sharp, warming zing of real ginger. It’s crafted to deliver a refreshing and wholesome experience, with each bite providing a perfectly balanced kick of natural spice and rustic texture.",
    ctaLabel: "Order now",
    ctaHref: "#contact" as const,
  },
] as const

export const blogPosts = [
  {
    title: "Slow mornings with steel-cut oats",
    category: "Cooking",
    excerpt:
      "A gentle approach to texture, timing, and toppings that honors the grain.",
    author: "Meron T.",
    date: "12 Feb 2026",
    image: assets.blog1,
    href: "#blog",
  },
  {
    title: "Building a breakfast ritual that sticks",
    category: "Breakfast",
    excerpt:
      "How small sensory cues — warmth, aroma, sound — turn habit into ceremony.",
    author: "Elias K.",
    date: "3 Feb 2026",
    image: assets.blog2,
    href: "#blog",
  },
  {
    title: "From soil to bowl: traceability at Ye'taza",
    category: "Story",
    excerpt:
      "Partnerships with growers, careful milling, and the patience of slow roasting.",
    author: "Sara A.",
    date: "21 Jan 2026",
    image: assets.blog3,
    href: "#blog",
  },
] as const
