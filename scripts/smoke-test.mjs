#!/usr/bin/env node
/**
 * Local smoke tests for Ye'taza.
 *
 * SAFETY: This script never contacts production (yetaza.com / live Vercel).
 * It only reads the local workspace and optionally hits localhost when
 * SMOKE_BASE_URL is set to a local URL.
 *
 * Usage:
 *   npm test
 *   npm run test:local   # also probes a running local next server (localhost only)
 */

import { existsSync, readFileSync, statSync } from "node:fs"
import { join, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, "..")

const PRODUCTION_HOST_BLOCKLIST = [
  "yetaza.com",
  "www.yetaza.com",
]

/** Fail closed if someone tries to point tests at production. */
function assertSafeBaseUrl(raw) {
  if (!raw) return null
  let url
  try {
    url = new URL(raw)
  } catch {
    throw new Error(`Invalid SMOKE_BASE_URL: ${raw}`)
  }

  const host = url.hostname.toLowerCase()
  if (PRODUCTION_HOST_BLOCKLIST.includes(host)) {
    throw new Error(
      `Refusing to run against production host "${host}". Use localhost only.`
    )
  }
  if (host.endsWith(".vercel.app")) {
    throw new Error(
      `Refusing to run against Vercel deployment "${host}". Localhost only — production must not be hit.`
    )
  }
  if (host !== "localhost" && host !== "127.0.0.1" && host !== "::1") {
    throw new Error(
      `Refusing non-local host "${host}". Set SMOKE_BASE_URL=http://127.0.0.1:3000`
    )
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error(`Unsupported protocol in SMOKE_BASE_URL: ${url.protocol}`)
  }
  return url.origin
}

const failures = []
const passes = []

function pass(label) {
  passes.push(label)
  console.log(`  ✓ ${label}`)
}

function fail(label, detail) {
  failures.push(`${label}${detail ? ` — ${detail}` : ""}`)
  console.error(`  ✗ ${label}${detail ? ` — ${detail}` : ""}`)
}

function read(rel) {
  return readFileSync(join(root, rel), "utf8")
}

function assertFile(rel, label = rel) {
  if (existsSync(join(root, rel))) pass(`exists: ${label}`)
  else fail(`missing: ${label}`)
}

function assertContains(rel, needle, label) {
  const text = read(rel)
  if (text.includes(needle)) pass(label)
  else fail(label, `expected "${needle}" in ${rel}`)
}

function assertAssetFromLine(line) {
  const match = line.match(/assetFile\("([^"]+)"\)/)
  if (!match) return
  const filename = match[1]
  const path = join(root, "public/assets", filename)
  if (existsSync(path) && statSync(path).size > 0) {
    pass(`asset: ${filename}`)
  } else {
    fail(`asset missing or empty: ${filename}`)
  }
}

console.log("\nYe'taza smoke tests (local only — production blocked)\n")

// --- Guardrails -------------------------------------------------------------
console.log("Safety")
let safeLocalOrigin = null
try {
  safeLocalOrigin = assertSafeBaseUrl(process.env.SMOKE_BASE_URL)
  if (safeLocalOrigin) pass(`SMOKE_BASE_URL allowed: ${safeLocalOrigin}`)
  else pass("no SMOKE_BASE_URL (filesystem checks only)")
} catch (error) {
  fail("production guard", error instanceof Error ? error.message : String(error))
  console.error(
    "\nAborted: refusing to continue because a non-local/production target was configured.\n"
  )
  process.exit(1)
}

if (process.env.VERCEL_ENV === "production" && process.env.ALLOW_PROD_SMOKE !== "1") {
  fail(
    "production guard",
    "VERCEL_ENV=production detected. This script must not run against live production."
  )
  console.error("\nAborted: Vercel production environment detected.\n")
  process.exit(1)
} else {
  pass("not running as Vercel production smoke")
}

// --- Critical project files -------------------------------------------------
console.log("\nProject files")
;[
  "package.json",
  "src/app/page.tsx",
  "src/lib/site.ts",
  "src/lib/assets.ts",
  "src/components/sections/news-section.tsx",
  "src/components/sections/blog-section.tsx",
  "src/components/sections/hero-section.tsx",
  "src/app/api/contact/route.ts",
  "src/app/api/newsletter/route.ts",
  "src/lib/validations/contact.ts",
  "src/lib/validations/newsletter.ts",
].forEach((f) => assertFile(f))

// --- Page composition / anchors --------------------------------------------
console.log("\nPage & navigation")
assertContains("src/app/page.tsx", "<NewsSection", "page mounts NewsSection")
assertContains("src/app/page.tsx", "<BlogSection", "page mounts BlogSection (Recipes)")
assertContains('src/lib/site.ts', 'href: "#recipes"', 'nav includes #recipes')
assertContains('src/lib/site.ts', 'href: "#news"', 'nav includes #news')
assertContains('src/lib/site.ts', 'label: "Recipes"', 'nav label Recipes')
assertContains(
  "src/components/sections/blog-section.tsx",
  'id="recipes"',
  "recipes section id"
)
assertContains(
  "src/components/sections/news-section.tsx",
  'id="news"',
  "news section id"
)
assertContains(
  "src/components/layout/site-footer.tsx",
  'href="#recipes"',
  "footer recipes link"
)
assertContains(
  "src/lib/site.ts",
  "info@tazafoodsethiopia.com",
  "contact email configured"
)

// --- Content collections ----------------------------------------------------
console.log("\nContent")
const site = read("src/lib/site.ts")
for (const id of [
  "crunchy-banana-snack",
  "granola-parfait",
  "greek-yoghurt-granola-bowl",
  "bishoftu-expansion",
  "sidamo-honey-date",
  "fair-harvest",
]) {
  if (site.includes(`id: "${id}"`)) pass(`content id: ${id}`)
  else fail(`missing content id: ${id}`)
}

// --- Public assets referenced by assets.ts ---------------------------------
console.log("\nPublic assets")
const assetsSrc = read("src/lib/assets.ts")
for (const line of assetsSrc.split("\n")) {
  if (line.includes("assetFile(")) assertAssetFromLine(line)
}

const newsAssets = [
  "news-factory-expansion.png",
  "news-granola-launch.png",
  "news-farmers-community.png",
  "hero-products-all-together.png",
]
for (const name of newsAssets) {
  const path = join(root, "public/assets", name)
  if (existsSync(path)) pass(`news/hero asset: ${name}`)
  else fail(`news/hero asset missing: ${name}`)
}

// --- Validation source sanity ----------------------------------------------
console.log("\nValidations")
assertContains(
  "src/lib/validations/contact.ts",
  "contactSchema",
  "contactSchema exported"
)
assertContains(
  "src/lib/validations/newsletter.ts",
  "newsletterSchema",
  "newsletterSchema exported"
)
assertContains(
  "src/app/api/contact/route.ts",
  "contactSchema",
  "contact API uses contactSchema"
)
assertContains(
  "src/app/api/newsletter/route.ts",
  "newsletterSchema",
  "newsletter API uses newsletterSchema"
)

// --- Optional localhost probe (never production) ---------------------------
if (process.argv.includes("--local") || process.env.SMOKE_LOCAL === "1") {
  console.log("\nLocal HTTP probe")
  if (!safeLocalOrigin) {
    fail(
      "local probe",
      "Pass SMOKE_BASE_URL=http://127.0.0.1:3000 (dev server must be running)"
    )
  } else {
    try {
      const res = await fetch(`${safeLocalOrigin}/`, {
        redirect: "manual",
        signal: AbortSignal.timeout(8000),
      })
      if (res.status >= 200 && res.status < 400) {
        pass(`GET ${safeLocalOrigin}/ → ${res.status}`)
      } else {
        fail(`GET ${safeLocalOrigin}/`, `unexpected status ${res.status}`)
      }
    } catch (error) {
      fail(
        `GET ${safeLocalOrigin}/`,
        error instanceof Error ? error.message : String(error)
      )
    }
  }
} else {
  console.log("\nLocal HTTP probe skipped (pass --local or SMOKE_LOCAL=1)")
}

// --- Summary ---------------------------------------------------------------
console.log("\n────────────────────────────────────")
console.log(`Passed: ${passes.length}`)
console.log(`Failed: ${failures.length}`)
if (failures.length) {
  console.error("\nFailures:")
  for (const f of failures) console.error(`  • ${f}`)
  console.error(
    "\nNo production systems were contacted. Fix local issues and re-run.\n"
  )
  process.exit(1)
}
console.log("\nAll local smoke checks passed.\n")
