"use client"

import { useCallback, useEffect, useId, useRef, useState } from "react"
import { RemoteAssetImage } from "@/components/figma-image"
import {
  ScrollReveal,
  StaggerReveal,
  StaggerRevealItem,
} from "@/components/motion/scroll-reveal"
import { motion } from "framer-motion"
import { X } from "lucide-react"

import { WheatDecorLayer } from "@/components/decorative/wheat-decor-layer"
import { cn } from "@/lib/utils"
import { blogPosts, type BlogPost } from "@/lib/site"

const cardMotion = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -6,
    scale: 1.01,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
}

function BlogPostBody({ post }: { post: BlogPost }) {
  return (
    <div className="space-y-6 text-sm leading-relaxed text-soil/85">
      <p>{post.intro}</p>

      <div>
        <h4 className="font-display text-base font-bold tracking-wide text-soil">
          Ingredients
        </h4>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          {post.ingredients.map((item) =>
            typeof item === "string" ? (
              <li key={item}>{item}</li>
            ) : (
              <li key={item.label}>
                {item.label}
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  {item.items.map((sub) => (
                    <li key={sub}>{sub}</li>
                  ))}
                </ul>
              </li>
            )
          )}
        </ul>
      </div>

      <div>
        <h4 className="font-display text-base font-bold tracking-wide text-soil">
          Method
        </h4>
        <ol className="mt-2 list-decimal space-y-2 pl-5">
          {post.method.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      <dl className="grid gap-2 border-y border-soil/10 py-3 text-xs font-medium uppercase tracking-[0.14em] text-terracotta/90 sm:grid-cols-2">
        <div className="flex gap-2">
          <dt className="text-soil/50">Prep time</dt>
          <dd>{post.prepTime}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="text-soil/50">Serves</dt>
          <dd>{post.serves}</dd>
        </div>
      </dl>

      <p className="italic text-muted-foreground">{post.closing}</p>
    </div>
  )
}

export function BlogSection() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const [activePost, setActivePost] = useState<BlogPost | null>(null)

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current
    if (dialog?.open) dialog.close()
    setActivePost(null)
  }, [])

  const openPost = useCallback((post: BlogPost) => {
    setActivePost(post)
    requestAnimationFrame(() => {
      const dialog = dialogRef.current
      if (!dialog) return
      if (!dialog.open) dialog.showModal()
      closeButtonRef.current?.focus()
    })
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const onClose = () => setActivePost(null)
    dialog.addEventListener("close", onClose)
    return () => dialog.removeEventListener("close", onClose)
  }, [])

  useEffect(() => {
    if (!activePost) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        closeDialog()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [activePost, closeDialog])

  return (
    <section
      id="blog"
      className="relative scroll-mt-24 snap-start overflow-x-hidden bg-cream pb-20 pt-16 sm:scroll-mt-28 sm:pb-32 sm:pt-24"
    >
      <WheatDecorLayer zone="blog" className="z-0" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-terracotta">
            Our latest blogs
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,4.6vw,3.65rem)] font-bold tracking-[0.06em] text-soil">
            Latest blogs
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-terracotta/40" />
        </ScrollReveal>

        <StaggerReveal className="grid gap-8 md:grid-cols-3 md:gap-7">
          {blogPosts.map((post) => (
            <StaggerRevealItem key={post.id}>
              <motion.article
                initial="rest"
                whileHover="hover"
                animate="rest"
                variants={cardMotion}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-[0_18px_60px_-40px_rgba(81,37,20,0.35)] ring-1 ring-soil/10"
              >
                <button
                  type="button"
                  onClick={() => openPost(post)}
                  className="group/card flex h-full flex-col text-left outline-none focus-visible:ring-3 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2"
                  aria-haspopup="dialog"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <RemoteAssetImage
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.04] motion-safe:group-hover/card:scale-[1.06]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="relative flex flex-1 flex-col gap-3 px-5 pb-6 pt-5 sm:px-6 sm:pb-7">
                    <span className="inline-flex w-fit rounded-md bg-cream px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                      {post.category}
                    </span>
                    <h3 className="font-display text-lg font-bold leading-snug text-soil group-hover:text-terracotta sm:text-[1.05rem]">
                      {post.title}
                    </h3>
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-terracotta/90">
                      Prep {post.prepTime} · Serves {post.serves}
                    </p>
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                    <span className="mt-auto inline-flex text-sm font-medium text-soil underline-offset-4 group-hover:underline">
                      Read more
                    </span>
                  </div>
                </button>
              </motion.article>
            </StaggerRevealItem>
          ))}
        </StaggerReveal>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault()
          closeDialog()
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog()
        }}
        className={cn(
          "fixed inset-0 z-[70] m-auto hidden h-fit max-h-[min(90dvh,720px)] w-[min(100vw-1.5rem,640px)] flex-col overflow-hidden rounded-2xl border border-soil/15 bg-cream p-0 text-soil shadow-2xl",
          "backdrop:bg-soil/45 backdrop:backdrop-blur-[2px]",
          "open:flex",
          "motion-safe:open:animate-in motion-safe:open:fade-in motion-safe:open:zoom-in-95"
        )}
      >
        {activePost ? (
          <>
            <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-muted sm:aspect-[21/9]">
              <RemoteAssetImage
                src={activePost.image}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 640px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-soil/55 via-transparent to-soil/10" />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeDialog}
                aria-label="Close recipe"
                className="absolute right-3 top-3 rounded-full bg-cream/95 p-2 text-soil shadow-sm transition-colors outline-none hover:bg-cream focus-visible:ring-3 focus-visible:ring-terracotta/50"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>

            <div className="scrollbar-none min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 sm:py-6">
              <span className="inline-flex w-fit rounded-md bg-cream px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta ring-1 ring-terracotta/20">
                {activePost.category}
              </span>
              <h3
                id={titleId}
                className="mt-3 font-display text-xl font-bold leading-snug tracking-wide text-soil sm:text-2xl"
              >
                {activePost.title}
              </h3>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-terracotta/90">
                Prep {activePost.prepTime} · Serves {activePost.serves}
              </p>
              <div className="mt-5">
                <BlogPostBody post={activePost} />
              </div>
            </div>
          </>
        ) : null}
      </dialog>
    </section>
  )
}
