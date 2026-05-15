export const siteConfig = {
  name: "Ye'taza",
  description:
    "Premium Ethiopian oats and granola — rooted in heritage, crafted with care.",
  url: "https://yetaza.com",
  contact: {
    phone: "+1 012 3456 789",
    email: "hello@yetaza.com",
    address: "Addis Ababa, Ethiopia",
  },
} as const

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About us" },
  { href: "#products", label: "Our Products" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
] as const

/** Matches Figma slide frames: cream (oats), yellow, green (`97:87`), red. */
export type ProductSlideTheme = "cream" | "yellow" | "green" | "red"

export const products = [
  {
    id: "oats",
    theme: "cream" as const,
    eyebrow: "OUR PRODUCTS",
    title: "Pure Ethiopian Oats",
    accent: "Stone-ground, naturally wholesome",
    description:
      "Single-origin oats from Ethiopia’s highlands — milled with care for a clean, nutty flavor and satisfying texture. The foundation of every Ye'taza bowl, honest and uncompromising.",
    ctaLabel: "Order now",
    ctaHref: "#contact" as const,
  },
  {
    id: "banana-cinnamon",
    theme: "yellow" as const,
    eyebrow: "OUR PRODUCTS",
    title: "Banana and Cinnamon",
    accent: "Warm mornings, slow rituals",
    description:
      "Ripe banana meets gentle spice in a blend designed for comfort without compromise. Stone-ground oats, real fruit, and cinnamon in a balance that feels like home — elevated.",
    ctaLabel: "Order now",
    ctaHref: "#contact" as const,
  },
  {
    id: "date-honey",
    theme: "green" as const,
    eyebrow: "OUR PRODUCTS",
    title: "Date and Honey",
    accent: "Silky sweetness, honest ingredients",
    description:
      "Ethiopian dates and golden honey fold into toasted oats for a naturally rich finish. A tribute to the highlands — floral, mellow, and deeply satisfying.",
    ctaLabel: "Order now",
    ctaHref: "#contact" as const,
  },
  {
    id: "coconut-raisin",
    theme: "red" as const,
    eyebrow: "OUR PRODUCTS",
    title: "Coconut and Raisin",
    accent: "Tropical calm, grounded crunch",
    description:
      "Toasted coconut ribbons and plump raisins bring a soft, sun-warmed character to every spoonful. Light, layered, and made to linger.",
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
    image: "https://www.figma.com/api/mcp/asset/c652b0e2-3abd-4be4-8b87-a388d4fffa99",
    href: "#blog",
  },
  {
    title: "Building a breakfast ritual that sticks",
    category: "Breakfast",
    excerpt:
      "How small sensory cues — warmth, aroma, sound — turn habit into ceremony.",
    author: "Elias K.",
    date: "3 Feb 2026",
    image: "https://www.figma.com/api/mcp/asset/22b2a5f0-4142-4af1-a085-490e0a07915a",
    href: "#blog",
  },
  {
    title: "From soil to bowl: traceability at Ye'taza",
    category: "Story",
    excerpt:
      "Partnerships with growers, careful milling, and the patience of slow roasting.",
    author: "Sara A.",
    date: "21 Jan 2026",
    image: "https://www.figma.com/api/mcp/asset/feec7122-bd9c-4e5a-9557-96eff9ccdd79",
    href: "#blog",
  },
] as const
