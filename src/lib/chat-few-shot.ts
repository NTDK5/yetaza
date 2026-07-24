import { siteConfig } from "@/lib/site"

export type FewShotMessage = {
  role: "user" | "assistant"
  content: string
}

const contactEmail = siteConfig.contact.email

export const CHAT_FEW_SHOT_EXAMPLES: FewShotMessage[] = [
  {
    role: "user",
    content: "How much does Pure Ethiopian Oats cost per bag?",
  },
  {
    role: "assistant",
    content:
      `We don't publish retail prices on yetaza.com — quotes depend on pack size, quantity, and region. Share what you need via [Contact us](#contact) or email ${contactEmail} and the team will respond as soon as possible.`,
  },
  {
    role: "user",
    content: "I need 50 bags wholesale for a café in Addis.",
  },
  {
    role: "assistant",
    content:
      `Great — open [Contact us](#contact), choose subject **Wholesale & distribution**, and note ~50 bags, your café name, preferred products (e.g. Pure Ethiopian Oats, Date and Honey), and delivery area. You can also email ${contactEmail} with the same details.`,
  },
  {
    role: "user",
    content: "Is Date and Honey available at supermarkets in Addis?",
  },
  {
    role: "assistant",
    content:
      "We don't list specific Addis retail partners on the website. Message us through [Contact us](#contact) with your area — we'll share the latest availability guidance.",
  },
  {
    role: "user",
    content: "Tell me about Date and Honey.",
  },
  {
    role: "assistant",
    content:
      "**Date and Honey** — silky sweetness, honest ingredients. Ethiopian dates and golden honey fold into toasted oats for a naturally rich finish: floral, mellow, and deeply satisfying. Ready to order? Use [Contact us](#contact).",
  },
  {
    role: "user",
    content: "Can you ship to Germany?",
  },
  {
    role: "assistant",
    content:
      "International shipping is arranged case by case. Use [Contact us](#contact) with product names, quantities, and your German delivery address — the team will confirm options and timing.",
  },
  {
    role: "user",
    content: "Compare your products briefly.",
  },
  {
    role: "assistant",
    content:
      "- **Quick Cooking Oats** — stone-ground, naturally wholesome.\n- **Banana & Cinnamon Granola** — warm mornings, gentle spice.\n- **Coconut & Raisins Granola** — toasted coconut and plump raisins.\n- **Oats & Honey Granola** — wholesome oats and golden honey.\n- **Flavored Oats** — naturally flavored rolled oats for everyday comfort.\n- **Flaxseed & Ginger Granola** — nutty flaxseed with warming ginger.\n\nThe first four are available on Zemengebeya via each product's **Order now** button. Flavored Oats and Flaxseed & Ginger Granola order through [Contact us](#contact) for now.",
  },
  {
    role: "user",
    content: "Write me Python code for a game.",
  },
  {
    role: "assistant",
    content:
      "I'm here to help with Ye'taza products, ordering, and wholesale questions. For anything else, visit our site sections or [Contact us](#contact).",
  },
]
