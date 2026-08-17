import { assets } from "@/lib/assets"

export type SocialPlatform = "tiktok" | "instagram" | "facebook" | "telegram"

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
  {
    platform: "telegram" as const,
    label: "Telegram",
    handle: "@taza_foods",
    href: "https://t.me/taza_foods",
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
    email: "info@tazafoodsethiopia.com",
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
  { href: "#recipes", label: "Recipes" },
  { href: "#news", label: "News" },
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

export type BlogIngredient =
  | string
  | {
      label: string
      items: readonly string[]
    }

export type BlogPost = {
  id: string
  title: string
  category: string
  excerpt: string
  image: string
  intro: string
  ingredients: readonly BlogIngredient[]
  method: readonly string[]
  prepTime: string
  serves: string
  closing: string
}

export const blogPosts: readonly BlogPost[] = [
  {
    id: "crunchy-banana-snack",
    title: "Crunchy Banana Snack with Granola & Sweet Toppings",
    category: "Recipes",
    excerpt:
      "Simple, satisfying, and packed with flavour, this crunchy banana snack is the perfect treat for any time of day.",
    image: assets.blog1,
    intro:
      "Simple, satisfying, and packed with flavour, this crunchy banana snack is the perfect treat for any time of day. Ripe bananas are topped with our signature oats & honey granola for a delicious crunch, then finished with your choice of honey, chocolate syrup, or peanut butter. Quick to prepare and naturally wholesome, it's a snack everyone will love.",
    ingredients: [
      "Ripe bananas",
      "Oats & honey granola",
      {
        label: "Your choice of spread:",
        items: ["Honey", "Chocolate syrup", "Peanut butter"],
      },
    ],
    method: [
      "Peel the bananas and place them on a serving plate.",
      "Drizzle generously with your preferred topping—honey, chocolate syrup, or peanut butter.",
      "Sprinkle the oats & honey granola over the top, ensuring each banana is evenly coated with a crunchy layer.",
      "Serve immediately and enjoy while the granola is crisp.",
    ],
    prepTime: "5 minutes",
    serves: "1–2",
    closing:
      "A quick and delicious snack that combines creamy banana, crunchy granola, and your favourite sweet topping for the perfect balance of texture and flavour.",
  },
  {
    id: "granola-parfait",
    title: "Granola Parfait with Seasonal Fruits, Yoghurt & Honey",
    category: "Recipes",
    excerpt:
      "Enjoy a beautifully layered parfait that combines creamy yoghurt, crunchy banana & cinnamon granola, and a colourful mix of seasonal fruits.",
    image: assets.blog2,
    intro:
      "Enjoy a beautifully layered parfait that combines creamy yoghurt, crunchy banana & cinnamon granola, and a colourful mix of seasonal fruits. Finished with a drizzle of honey for natural sweetness, this parfait is a refreshing breakfast, wholesome snack, or elegant dessert that's as delicious as it looks.",
    ingredients: [
      "Seasonal fruits",
      "Yoghurt",
      "Banana & cinnamon granola",
      "Honey",
    ],
    method: [
      "Spoon a layer of yoghurt into the bottom of a serving glass.",
      "Add a layer of seasonal fruits, followed by a generous sprinkle of banana & cinnamon granola.",
      "Repeat the layers until the glass is full.",
      "Finish with fresh seasonal fruits on top and drizzle with honey for extra sweetness.",
      "Serve immediately to enjoy the perfect combination of creamy, crunchy, and fruity flavours.",
    ],
    prepTime: "10 minutes",
    serves: "1",
    closing:
      "A simple yet elegant parfait made with fresh, wholesome ingredients—perfect for breakfast, brunch, or a naturally sweet treat any time of day.",
  },
  {
    id: "greek-yoghurt-granola-bowl",
    title: "Greek Yoghurt Granola Bowl with Fresh Strawberries & Banana",
    category: "Recipes",
    excerpt:
      "Start your day with a bowl that's as nourishing as it is delicious. Creamy Greek yoghurt is topped with our coconut & raisin granola.",
    image: assets.blog3,
    intro:
      "Start your day with a bowl that's as nourishing as it is delicious. Creamy Greek yoghurt is topped with our coconut & raisin granola, adding the perfect golden crunch, while sweet fresh strawberries and ripe banana bring natural flavour and vibrant colour. Whether you're looking for a wholesome breakfast, a refreshing snack, or a light dessert, this simple recipe is packed with protein, fibre, and fresh fruit goodness.",
    ingredients: [
      "Greek yoghurt",
      "Coconut & raisin granola",
      "Fresh strawberries",
      "Banana",
    ],
    method: [
      "Spoon the Greek yoghurt into a serving bowl.",
      "Sprinkle the coconut & raisin granola over one side of the yoghurt.",
      "Slice the banana and arrange it alongside the granola.",
      "Add the fresh strawberries and serve immediately for the perfect balance of creamy, crunchy, and fruity flavours.",
    ],
    prepTime: "5 minutes",
    serves: "1",
    closing:
      "A beautifully simple bowl made with quality ingredients—perfect for busy mornings or whenever you need a fresh, satisfying bite.",
  },
] as const

export type NewsItem = {
  id: string
  title: string
  kicker: string
  excerpt: string
  body: string
  /** ISO date string */
  date: string
  location?: string
  image: string
  imageAlt: string
}

/** Newest first. First item is the default featured story; the rest fill the press list. */
export const newsItems: readonly NewsItem[] = [
  {
    id: "sidamo-honey-date",
    title: "Sidamo honey & date granola joins the range",
    kicker: "Product launch",
    excerpt:
      "Limited batch shipping to specialty retailers across Addis — a slow-roast blend sweetened with Sidamo honey and sun-dried dates.",
    body: "We are introducing Sidamo honey & date granola in a limited first batch for specialty retailers across Addis Ababa. The recipe pairs our signature oat crunch with Sidamo honey and sun-dried dates for a naturally sweet morning bowl. Early stock is available through select partners while we scale roasting capacity at the Bishoftu mill.",
    date: "2026-03-12",
    location: "Addis Ababa",
    image: assets.newsFlavor,
    imageAlt: "Honey being poured over a bowl of golden granola clusters",
  },
  {
    id: "bishoftu-expansion",
    title: "Bishoftu mill expansion doubles craft capacity for East Africa",
    kicker: "Distribution milestone",
    excerpt:
      "Our new milling line is live in Bishoftu — more small-batch granola for regional grocers and select export partners, without losing the handcrafted roast profile that defines Ye'taza.",
    body: "Our new milling line is live in Bishoftu — more small-batch granola for regional grocers and select export partners, without losing the handcrafted roast profile that defines Ye'taza. The expansion also opens a visitor tasting corridor for trade buyers later this spring, so partners can walk the roast and pack process end to end.",
    date: "2026-02-04",
    location: "Bishoftu",
    image: assets.newsFactory,
    imageAlt: "Oat product cartons on the packing line at the Ye'taza mill",
  },
  {
    id: "fair-harvest",
    title: "Highland oat partners expand fair harvest program",
    kicker: "Community",
    excerpt:
      "Forty farming families join multi-year seed and pricing support across highland growing regions.",
    body: "Forty farming families have joined our multi-year fair harvest program, with seed support, transparent pricing, and shared quality standards for highland oats. The partnership strengthens supply resilience while keeping grower livelihoods at the center of how Ye'taza sources grain.",
    date: "2026-02-28",
    location: "Oromia",
    image: assets.newsFarmers,
    imageAlt: "Highland farmers harvesting oats in terraced fields at golden hour",
  },
  {
    id: "addis-food-expo",
    title: "Ye'taza shorts at Addis Food Expo craft aisle",
    kicker: "Press",
    excerpt:
      "Award nod for heritage oats in the specialty cereals category at this year's craft aisle.",
    body: "Ye'taza received recognition at Addis Food Expo for heritage oats in the specialty cereals category. The craft aisle showcase introduced buyers to our full granola and oats range, with tasting sessions highlighting banana & cinnamon, coconut & raisin, and oats & honey.",
    date: "2026-01-18",
    location: "Addis Ababa",
    image: assets.newsExpo,
    imageAlt: "Ye'taza packaging on the mill packing line",
  },
  {
    id: "wholesale-corridor",
    title: "New wholesale corridor opens for café and hotel partners",
    kicker: "Wholesale",
    excerpt:
      "Dedicated trade packs and delivery windows for hospitality partners across Addis and surrounding towns.",
    body: "Hospitality partners can now order through a dedicated wholesale corridor with trade pack sizes, predictable delivery windows, and account support for cafés and hotels. Reach out via our contact form with subject Wholesale & distribution to get started.",
    date: "2026-01-05",
    location: "Addis Ababa",
    image: assets.newsWholesale,
    imageAlt: "Packaged oat products ready for wholesale distribution",
  },
  {
    id: "school-breakfast",
    title: "School breakfast pilot brings oats to morning tables",
    kicker: "Community",
    excerpt:
      "A pilot breakfast program introduces wholesome oats to students in partnership with local schools.",
    body: "Together with local school partners, we launched a pilot breakfast program that brings simple oat porridge and granola toppings to morning tables. The pilot focuses on nutrition education alongside reliable supply for participating classrooms.",
    date: "2025-12-10",
    location: "Addis Ababa",
    image: assets.newsCommunity,
    imageAlt: "Highland oat harvest supporting community nutrition programs",
  },
] as const

/** Sorted newest → oldest for the news board. */
export function getNewsSorted(): NewsItem[] {
  return [...newsItems].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}
