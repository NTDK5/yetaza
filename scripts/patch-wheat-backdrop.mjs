import fs from "node:fs"

const files = [
  {
    path: "src/components/sections/about-section.tsx",
    importNeedle: 'import { assets } from "@/lib/assets"',
    importAdd:
      'import { WheatBackdrop } from "@/components/decorative/wheat-backdrop"\nimport { assets } from "@/lib/assets"',
    placement: "about-accent",
  },
  {
    path: "src/components/sections/blog-section.tsx",
    importNeedle: 'import { blogPosts } from "@/lib/site"',
    importAdd:
      'import { WheatBackdrop } from "@/components/decorative/wheat-backdrop"\nimport { blogPosts } from "@/lib/site"',
    placement: "blog-accent",
  },
]

for (const { path, importNeedle, importAdd, placement } of files) {
  let s = fs.readFileSync(path, "utf8")
  if (!s.includes("WheatBackdrop")) {
    s = s.replace(importNeedle, importAdd)
  }
  const start = s.indexOf('<motion.div className="pointer-events-none absolute inset-0">')
  const altStart = s.indexOf('<motion.div className="pointer-events-none absolute inset-0">')
  const realStart = s.indexOf('<motion.div className="pointer-events-none absolute inset-0">')
  const divStart = s.indexOf('<motion.div className="pointer-events-none absolute inset-0">')
  const needle = '<motion.div className="pointer-events-none absolute inset-0">'
  const needle2 = '<motion.div className="pointer-events-none absolute inset-0">'
  const n = '<motion.div className="pointer-events-none absolute inset-0">'
  const actualNeedle = '<motion.div className="pointer-events-none absolute inset-0">'
  const correctNeedle = '<motion.div className="pointer-events-none absolute inset-0">'
  // correct:
  const marker = '<motion.div className="pointer-events-none absolute inset-0">'
}
