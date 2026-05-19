import fs from "node:fs"

function norm(s) {
  return s.replace(/\r\n/g, "\n")
}

function writeNorm(path, content) {
  fs.writeFileSync(path, content.replace(/\n/g, "\r\n"))
}

const heroPath = "src/components/sections/hero-section.tsx"
let hero = norm(fs.readFileSync(heroPath, "utf8"))

if (!hero.includes('WheatDecorLayer zone="hero-cream"')) {
  const start = hero.indexOf(
    '        <div className="pointer-events-none absolute inset-0 overflow-hidden">\n          <motion.div className="absolute -left-16'
  )
  const start2 = hero.indexOf(
    '        <div className="pointer-events-none absolute inset-0 overflow-hidden">\n          <div className="absolute -left-16'
  )
  const s = start2 !== -1 ? start2 : hero.indexOf(
    '        <div className="pointer-events-none absolute inset-0 overflow-hidden">'
  )
  const end = hero.indexOf(
    '        <div className="relative z-[1] mx-auto flex w-full max-w-6xl'
  )
  if (s === -1 || end === -1) throw new Error("hero cream " + s + " " + end)
  hero =
    hero.slice(0, s) +
    '        <WheatDecorLayer zone="hero-cream" />\n\n' +
    hero.slice(end)
}

if (!hero.includes('WheatDecorLayer zone="hero-soil"')) {
  const start = hero.indexOf(
    '          <div className="pointer-events-none absolute inset-0 overflow-hidden">\n            <div className="absolute -right-12 bottom-0'
  )
  const end = hero.indexOf('          <motion.div\n            initial={{ opacity: 0, y: 12 }}')
  if (start === -1 || end === -1) throw new Error("hero soil " + start + " " + end)
  hero =
    hero.slice(0, start) +
    '          <WheatDecorLayer zone="hero-soil" />\n\n' +
    hero.slice(end)
}

writeNorm(heroPath, hero)
console.log("hero ok")

let about = norm(fs.readFileSync("src/components/sections/about-section.tsx", "utf8"))
if (!about.includes('WheatDecorLayer zone="about"')) {
  const start = about.indexOf('        <div className="absolute left-[68%] top-16')
  const end = about.indexOf("        {/* Bottom-right:")
  if (start === -1 || end === -1) throw new Error("about")
  about =
    about.slice(0, start) +
    '        <WheatDecorLayer zone="about" />\n\n' +
    about.slice(end)
  writeNorm("src/components/sections/about-section.tsx", about)
}
console.log("about ok")

let blog = norm(fs.readFileSync("src/components/sections/blog-section.tsx", "utf8"))
if (!blog.includes("WheatDecorLayer")) {
  blog = blog.replace(
    'import { RemoteAssetImage } from "@/components/figma-image"',
    'import { RemoteAssetImage } from "@/components/figma-image"\nimport { WheatDecorLayer } from "@/components/decorative/wheat-decor-layer"'
  )
}
if (!blog.includes('WheatDecorLayer zone="blog"')) {
  const start = blog.indexOf('      <div className="pointer-events-none absolute inset-0">')
  const end = blog.indexOf('      <div className="relative mx-auto max-w-6xl')
  if (start === -1 || end === -1) throw new Error("blog")
  blog =
    blog.slice(0, start) +
    '      <WheatDecorLayer zone="blog" />\n\n' +
    blog.slice(end)
  writeNorm("src/components/sections/blog-section.tsx", blog)
}
console.log("blog ok")
