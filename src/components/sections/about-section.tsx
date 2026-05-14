"use client"

import { RemoteAssetImage } from "@/components/figma-image"
import Link from "next/link"
import { motion } from "framer-motion"

import { assets } from "@/lib/assets"

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 snap-start overflow-hidden bg-cream py-20 sm:scroll-mt-28 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[8%] top-16 size-72 rotate-[-33deg] opacity-20 lg:size-96">
          <RemoteAssetImage
            src={assets.wheat}
            alt=""
            fill
            className="object-contain"
            sizes="320px"
          />
        </div>
        <div className="absolute bottom-10 left-[5%] size-64 rotate-[40deg] opacity-15 lg:size-80">
          <RemoteAssetImage
            src={assets.wheat}
            alt=""
            fill
            className="object-contain"
            sizes="280px"
          />
        </div>
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] lg:items-center lg:gap-14 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as const }}
          className="relative flex w-full justify-center lg:justify-start"
        >
          <div className="relative aspect-[3/4] w-full max-w-[min(100%,28rem)] sm:max-w-[min(100%,32rem)] lg:aspect-[4/5] lg:max-w-none lg:min-h-[min(72vh,680px)] lg:w-full">
            <RemoteAssetImage
              src={assets.aboutIllustration}
              alt="Illustration of someone enjoying a warm bowl of oats"
              fill
              className="object-contain object-center mix-blend-multiply contrast-[1.02] saturate-[1.02]"
              sizes="(max-width: 1024px) 92vw, 45vw"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1] as const,
            delay: 0.05,
          }}
          className="flex flex-col justify-center gap-6 text-left lg:py-4"
        >
          <p className="text-xs font-light uppercase tracking-[0.45em] text-soil/80">
            About us
          </p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] tracking-[0.04em] text-soil">
            Rooted in Ethiopia, crafted with care
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-soil/85 sm:text-xl">
            Ye&apos;taza was born from a desire to bring wholesome, nourishing food
            to every home. Sourced from the fertile highlands of Ethiopia, our oats
            are crafted with care to deliver warmth, quality, and natural goodness in
            every bowl.
          </p>
          <div>
            <Link
              href="#products"
              className="inline-flex h-11 items-center justify-center rounded-full bg-terracotta px-8 text-sm font-semibold uppercase tracking-[0.18em] text-cream transition hover:-translate-y-0.5 hover:bg-terracotta/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              Explore more
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
