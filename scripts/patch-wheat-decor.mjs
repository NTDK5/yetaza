import fs from "node:fs"

const heroPath = "src/components/sections/hero-section.tsx"
let hero = fs.readFileSync(heroPath, "utf8")

if (!hero.includes("WheatDecorLayer")) {
  hero = hero.replace(
    'import { assets } from "@/lib/assets"',
    'import { WheatDecorLayer } from "@/components/decorative/wheat-decor-layer"\nimport { assets } from "@/lib/assets"'
  )
}

const creamBlock =
  /        <div className="pointer-events-none absolute inset-0 overflow-hidden">\s*<motion.div className="absolute -left-16[\s\S]*?          <\/div>\s*        <\/div>/

const creamReplacement = `        <WheatDecorLayer zone="hero-cream" />`

if (creamBlock.test(hero)) {
  hero = hero.replace(creamBlock, creamReplacement)
} else {
  const creamBlock2 =
    /        <div className="pointer-events-none absolute inset-0 overflow-hidden">[\s\S]*?src=\{assets\.wheat\}[\s\S]*?sizes="240px"\s*\/>\s*<\/div>\s*<\/motion.div>\s*<\/div>\s*\n\n        <div className="relative z-\[1\]/
  if (!creamBlock2.test(hero)) {
    console.error("hero cream block not found")
    process.exit(1)
  }
  hero = hero.replace(
    /        <motion.div className="pointer-events-none absolute inset-0 overflow-hidden">[\s\S]*?          <\/div>\n        <\/div>\n\n        <div className="relative z-\[1\]"/,
    `        <WheatDecorLayer zone="hero-cream" />\n\n        <div className="relative z-[1]"`
  )
}

const soilBlock =
  /          <div className="pointer-events-none absolute inset-0 overflow-hidden">[\s\S]*?sizes="200px"\s*\/>\s*<\/div>\s*<\/div>\s*<\/motion.div>\s*\n\n          <motion.div\n            initial=\{\{ opacity: 0, y: 12 \}\}/

if (soilBlock.test(hero)) {
  hero = hero.replace(
    soilBlock,
    `          <WheatDecorLayer zone="hero-soil" />\n\n          <motion.div\n            initial={{ opacity: 0, y: 12 }}`
  )
} else {
  const soilBlock2 =
    /          <div className="pointer-events-none absolute inset-0 overflow-hidden">[\s\S]*?sizes="200px"\s*\/>\s*<\/div>\s*<\/div>\s*\n\n          <motion.div\n            initial=\{\{ opacity: 0, y: 12 \}\}/
  if (!soilBlock2.test(hero)) {
    console.error("hero soil block not found")
    process.exit(1)
  }
  hero = hero.replace(
    soilBlock2,
    `          <WheatDecorLayer zone="hero-soil" />\n\n          <motion.div\n            initial={{ opacity: 0, y: 12 }}`
  )
}

fs.writeFileSync(heroPath, hero)
console.log("patched hero")

const aboutPath = "src/components/sections/about-section.tsx"
let about = fs.readFileSync(aboutPath, "utf8")
if (!about.includes("WheatDecorLayer zone")) {
  if (!about.includes('from "@/components/decorative/wheat-decor-layer"')) {
    about = about.replace(
      'import { assets } from "@/lib/assets"',
      'import { WheatDecorLayer } from "@/components/decorative/wheat-decor-layer"\nimport { assets } from "@/lib/assets"'
    )
  }
  about = about.replace(
    /        <div className="absolute left-\[68%\][\s\S]*?sizes="220px"\s*\/>\s*<\/div>\s*<\/motion.div>\s*\n\n        \{\/\* Bottom-right:/,
    `        <WheatDecorLayer zone="about" />\n\n        {/* Bottom-right:`
  )
  about = about.replace(
    /        <div className="absolute left-\[68%\][\s\S]*?sizes="220px"\s*\/>\s*<\/div>\s*<\/div>\s*\n\n        \{\/\* Bottom-right:/,
    `        <WheatDecorLayer zone="about" />\n\n        {/* Bottom-right:`
  )
}
fs.writeFileSync(aboutPath, about)
console.log("patched about")

const blogPath = "src/components/sections/blog-section.tsx"
let blog = fs.readFileSync(blogPath, "utf8")
if (!blog.includes("WheatDecorLayer zone")) {
  if (!blog.includes("WheatDecorLayer")) {
    blog = blog.replace(
      'import { assets } from "@/lib/assets"',
      'import { WheatDecorLayer } from "@/components/decorative/wheat-decor-layer"\nimport { assets } from "@/lib/assets"'
    )
    blog = blog.replace(
      'import { WheatDecorLayer } from "@/components/decorative/wheat-decor-layer"\nimport { assets } from "@/lib/assets"\nimport { blogPosts }',
      'import { WheatDecorLayer } from "@/components/decorative/wheat-decor-layer"\nimport { blogPosts }'
    )
  }
  blog = blog.replace(
    /      <div className="pointer-events-none absolute inset-0">[\s\S]*?sizes="300px"\s*\/>\s*<\/motion.div>\s*<\/div>\s*\n\n      <div className="relative mx-auto/,
    `      <WheatDecorLayer zone="blog" />\n\n      <motion.div className="relative mx-auto`
  )
  blog = blog.replace(
    /      <div className="pointer-events-none absolute inset-0">[\s\S]*?sizes="300px"\s*\/>\s*<\/div>\s*<\/div>\s*\n\n      <div className="relative mx-auto/,
    `      <WheatDecorLayer zone="blog" />\n\n      <div className="relative mx-auto`
  )
}
fs.writeFileSync(blogPath, blog)
console.log("patched blog")
