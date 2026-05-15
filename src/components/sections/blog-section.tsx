"use client"

import { RemoteAssetImage } from "@/components/figma-image"
import {
  ScrollReveal,
  StaggerReveal,
  StaggerRevealItem,
} from "@/components/motion/scroll-reveal"
import Link from "next/link"
import { motion } from "framer-motion"

import { assets } from "@/lib/assets"
import { blogPosts } from "@/lib/site"

const cardMotion = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -6,
    scale: 1.01,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function BlogSection() {
  return (
    <section
      id="blog"
      className="relative scroll-mt-24 snap-start overflow-hidden bg-cream pb-20 pt-16 sm:scroll-mt-28 sm:pb-32 sm:pt-24"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-32 size-72 rotate-[61deg] opacity-10">
          <RemoteAssetImage
            src={assets.wheat}
            alt=""
            fill
            className="object-contain"
            sizes="280px"
          />
        </div>
        <div className="absolute bottom-24 right-0 size-80 rotate-[30deg] opacity-10">
          <RemoteAssetImage
            src={assets.wheat}
            alt=""
            fill
            className="object-contain"
            sizes="300px"
          />
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-terracotta">
            Our latest blogs
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] tracking-[0.06em] text-soil">
            Latest blogs
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-terracotta/40" />
        </ScrollReveal>

        <StaggerReveal className="grid gap-8 md:grid-cols-3 md:gap-7">
          {blogPosts.map((post) => (
            <StaggerRevealItem key={post.title}>
              <motion.article
                initial="rest"
                whileHover="hover"
                animate="rest"
                variants={cardMotion}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-[0_18px_60px_-40px_rgba(81,37,20,0.35)] ring-1 ring-soil/10"
              >
                <Link
                  href={post.href}
                  className="group/card flex h-full flex-col outline-none"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <RemoteAssetImage
                      src={post.image}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.04] motion-safe:group-hover/card:scale-[1.06]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="relative flex flex-1 flex-col gap-3 px-5 pb-6 pt-5 sm:px-6 sm:pb-7">
                    <span className="inline-flex w-fit rounded-md bg-cream px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                      {post.category}
                    </span>
                    <h3 className="text-lg font-semibold leading-snug text-soil group-hover:text-terracotta sm:text-[1.05rem]">
                      {post.title}
                    </h3>
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-terracotta/90">
                      {post.author} · {post.date}
                    </p>
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                    <span className="mt-auto inline-flex text-sm font-medium text-soil underline-offset-4 group-hover:underline">
                      Read story
                    </span>
                  </div>
                </Link>
              </motion.article>
            </StaggerRevealItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  )
}
