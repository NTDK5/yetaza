import fs from "node:fs"

const path = "src/components/sections/hero-section.tsx"
let s = fs.readFileSync(path, "utf8")

const pattern =
  /          <div className="absolute -left-16 top-0 size-\[min\(55vw,18rem\)\] rotate-12 opacity-\[0\.12\] sm:size-\[min\(42vw,22rem\)\]">[\s\S]*?          <\/motion.div>\n        <\/motion.div>/

const replacement = `          <DecorativeBackdrop placement="hero-wheat-large" />
          <DecorativeBackdrop placement="hero-wheat-small" />
          <DecorativeBackdrop placement="hero-group2" />
        </motion.div>`

if (!pattern.test(s)) {
  const pattern2 =
    /          <div className="absolute -left-16[\s\S]*?sizes="240px"\s*\/>\s*<\/motion.div>\s*<\/motion.div>/
  if (!pattern2.test(s)) {
    console.error("hero cream block not found")
    process.exit(1)
  }
  s = s.replace(pattern2, replacement)
} else {
  s = s.replace(pattern, replacement)
}

fs.writeFileSync(path, s)
console.log("patched hero cream decor")
