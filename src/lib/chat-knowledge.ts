import {
  blogPosts,
  navLinks,
  newsItems,
  products,
  siteConfig,
  socialLinks,
} from "@/lib/site"

export type FaqCategory =
  | "products"
  | "ordering"
  | "pricing"
  | "wholesale"
  | "shipping"
  | "general"

export type FaqEntry = {
  id: string
  category: FaqCategory
  question: string
  answer: string
  keywords?: string[]
}

export const orderingPolicy = [
  "Ye'taza does not offer online checkout on this website.",
  "Order now on Quick Cooking Oats, Banana & Cinnamon Granola, Coconut & Raisins Granola, and Oats & Honey Granola opens the Zemengebeya store in a new tab.",
  "Order now on Flavored Oats and Flaxseed & Ginger Granola links to the contact section (#contact) until those products are listed online.",
  "To place an order for unlisted products, use the contact form with: first name, last name, email, phone, subject, and message.",
  "Contact subjects: General inquiry, Wholesale & distribution, Press & media, Something else.",
  "For wholesale or bulk orders, choose subject \"Wholesale & distribution\" and include product names, quantities, and delivery region.",
  "The team responds as soon as possible; exact response times are not published on the site.",
].join(" ")

export const pricingPolicy = [
  "Retail prices are not published on the website.",
  "Quotes depend on product, pack size, quantity, region, and whether the request is wholesale or retail.",
  "The assistant must never invent ETB, USD, or other currency amounts.",
  `Direct shoppers and partners to the contact form or ${siteConfig.contact.email} for pricing.`,
].join(" ")

export const productFacts = products.map((p) => ({
  id: p.id,
  title: p.title,
  accent: p.accent,
  description: p.description,
  orderCta: `${p.ctaLabel} → ${p.ctaHref}`,
}))

export const contactFacts = {
  companyName: siteConfig.contact.companyName,
  email: siteConfig.contact.email,
  phone: siteConfig.contact.phone,
  phones: siteConfig.contact.phones,
  address: siteConfig.contact.address,
  instagram: siteConfig.contact.instagram,
  social: socialLinks,
  contactAnchor: "#contact",
  mailto: `mailto:${siteConfig.contact.email}`,
}

export const faqEntries: FaqEntry[] = [
  {
    id: "how-to-order",
    category: "ordering",
    question: "How do I order Ye'taza products?",
    answer:
      "Quick Cooking Oats, Banana & Cinnamon Granola, Coconut & Raisins Granola, and Oats & Honey Granola open the Zemengebeya store when you tap Order now. Flavored Oats and Flaxseed & Ginger Granola still route to Contact until they are listed online. There is no cart checkout on yetaza.com itself.",
    keywords: ["order", "buy", "purchase", "checkout"],
  },
  {
    id: "wholesale-path",
    category: "wholesale",
    question: "How do I request wholesale or distribution?",
    answer:
      `Use the contact form and select subject \"Wholesale & distribution\". Include business name, products, estimated monthly volume, pack sizes, and delivery city or country. Email ${siteConfig.contact.email} if you prefer.`,
    keywords: ["wholesale", "bulk", "distributor", "retail"],
  },
  {
    id: "response-time",
    category: "ordering",
    question: "How fast will you reply to my order?",
    answer:
      "The Ye'taza team aims to respond as soon as possible. Exact SLAs are not listed on the website; for urgent wholesale requests, mention your timeline in the message.",
    keywords: ["response", "reply", "wait"],
  },
  {
    id: "no-public-prices",
    category: "pricing",
    question: "Why are there no prices on the website?",
    answer: pricingPolicy,
    keywords: ["price", "cost", "how much", "etb", "usd"],
  },
  {
    id: "bulk-pricing",
    category: "pricing",
    question: "How is bulk or wholesale pricing handled?",
    answer:
      "Bulk and wholesale quotes are prepared individually based on product mix, pack size, quantity, and region. Contact the team with those details; do not expect a fixed price list online.",
    keywords: ["bulk", "wholesale pricing", "discount"],
  },
  {
    id: "product-list",
    category: "products",
    question: "What products do you sell?",
    answer: `Ye'taza offers ${products.length} blends: ${products.map((p) => p.title).join("; ")}. Each is premium Ethiopian oats and granola crafted for breakfast rituals.`,
    keywords: ["products", "flavors", "range", "catalog"],
  },
  ...products.map((p) => ({
    id: `product-${p.id}`,
    category: "products" as const,
    question: `What is ${p.title}?`,
    answer: `${p.accent}. ${p.description}`,
    keywords: [p.id, p.title],
  })),
  {
    id: "brand-story",
    category: "general",
    question: "What is Ye'taza?",
    answer: siteConfig.description,
    keywords: ["about", "brand", "who are you"],
  },
  {
    id: "allergens",
    category: "general",
    question: "Do you have allergen or ingredient lists?",
    answer:
      `Detailed allergen and nutrition documentation is not published on this marketing site. For ingredient, allergen, or dietary questions, contact ${siteConfig.contact.email} with the product name.`,
    keywords: ["allergen", "gluten", "vegan", "ingredients", "nutrition"],
  },
  {
    id: "shipping-general",
    category: "shipping",
    question: "Do you ship internationally?",
    answer:
      "Shipping regions and carriers are arranged per order. Share your delivery country and quantity in the contact form; the team will confirm availability and logistics.",
    keywords: ["ship", "delivery", "international", "export"],
  },
  {
    id: "addis-availability",
    category: "shipping",
    question: "Can I buy Ye'taza in Addis Ababa shops?",
    answer:
      "Retail store listings are not published on the website. Contact the team with your neighborhood in Addis Ababa for current availability guidance.",
    keywords: ["addis", "store", "shop", "where to buy"],
  },
]

export const QUICK_PROMPTS = [
  "How do I order?",
  "Product list",
  "Wholesale pricing",
  "Contact",
] as const

export const siteFactsBlock = [
  `Brand: ${siteConfig.name}`,
  `Company: ${siteConfig.contact.companyName}`,
  `Tagline: ${siteConfig.description}`,
  `Site URL: ${siteConfig.url}`,
  `Email: ${siteConfig.contact.email}`,
  `Phone: ${siteConfig.contact.phones.join(", ")}`,
  `Address: ${siteConfig.contact.address}`,
  `Social: ${socialLinks.map((s) => `${s.label} ${s.handle} — ${s.href}`).join("; ")}`,
  `Navigation: ${navLinks.map((l) => `${l.label} (${l.href})`).join(", ")}`,
  `Recipe topics (titles only): ${blogPosts.map((b) => b.title).join("; ")}`,
  `News topics (titles only): ${newsItems.map((n) => n.title).join("; ")}`,
  `Products:\n${productFacts
    .map(
      (p) =>
        `- ${p.title} (${p.id}): ${p.accent} ${p.description} [${p.orderCta}]`
    )
    .join("\n")}`,
  `Ordering policy: ${orderingPolicy}`,
  `Pricing policy: ${pricingPolicy}`,
].join("\n")
