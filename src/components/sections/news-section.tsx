"use client"

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react"
import { RemoteAssetImage } from "@/components/figma-image"
import { ScrollReveal } from "@/components/motion/scroll-reveal"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"
import { getNewsSorted, type NewsItem } from "@/lib/site"

function formatStampDate(iso: string) {
  const d = new Date(iso)
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

function formatListDay(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "2-digit" })
}

function formatListMonth(iso: string) {
  const d = new Date(iso)
  const mon = d.toLocaleDateString("en-GB", { month: "short" })
  const year = String(d.getFullYear()).slice(-2)
  return `${mon} ’${year}`
}

export function NewsSection() {
  const sorted = useMemo(() => getNewsSorted(), [])
  const [activeId, setActiveId] = useState(sorted[0]?.id ?? "")
  const [detailOpen, setDetailOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLElement>(null)
  const featuredRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const detailTitleId = useId()

  const featured = sorted.find((n) => n.id === activeId) ?? sorted[0]
  const listItems = sorted.filter((n) => n.id !== featured?.id)

  const selectNews = useCallback((id: string) => {
    setActiveId(id)
    // Only scroll on stacked (mobile/tablet) layouts where the list sits below the article
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 1023px)").matches
    ) {
      requestAnimationFrame(() => {
        featuredRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      })
    }
  }, [])

  const openDetail = useCallback(() => {
    setDetailOpen(true)
    requestAnimationFrame(() => {
      const dialog = dialogRef.current
      if (!dialog) return
      if (!dialog.open) dialog.showModal()
      closeButtonRef.current?.focus()
    })
  }, [])

  const closeDetail = useCallback(() => {
    const dialog = dialogRef.current
    if (dialog?.open) dialog.close()
    setDetailOpen(false)
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const onClose = () => setDetailOpen(false)
    dialog.addEventListener("close", onClose)
    return () => dialog.removeEventListener("close", onClose)
  }, [])

  useEffect(() => {
    if (!detailOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        closeDetail()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [detailOpen, closeDetail])

  function scrollToList() {
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
  }

  if (!featured) return null

  return (
    <section
      id="news"
      className="relative scroll-mt-24 snap-start overflow-x-hidden bg-cream pb-16 pt-14 sm:scroll-mt-28 sm:pb-28 sm:pt-20"
      aria-labelledby={titleId}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        aria-hidden
      >
        <div className="absolute -left-8 top-8 size-40 rounded-full bg-soil blur-3xl" />
        <div className="absolute -right-10 bottom-10 size-48 rounded-full bg-terracotta/40 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <header className="mb-10 grid gap-5 sm:mb-12 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-10">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-terracotta">
                Company news
              </p>
              <h2
                id={titleId}
                className="mt-3 max-w-[14ch] font-display text-[clamp(1.85rem,4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-soil"
              >
                What&apos;s new at Ye&apos;taza
              </h2>
            </div>
            <div className="flex max-w-xs flex-col gap-3 sm:items-end sm:pb-1">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-right">
                Milestones, partnerships, and press from our highland oat house.
              </p>
              <button
                type="button"
                onClick={scrollToList}
                className="w-fit border-b border-soil/35 pb-0.5 text-sm font-medium text-soil transition-colors hover:border-terracotta hover:text-terracotta"
              >
                View all updates →
              </button>
            </div>
          </header>
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-9 lg:items-stretch">
          <div
            ref={featuredRef}
            className="scroll-mt-24 sm:scroll-mt-28"
          >
            <FeaturedStory item={featured} onRead={openDetail} />
          </div>

          <aside
            ref={listRef}
            className="flex min-h-0 flex-col overflow-hidden rounded-2xl bg-soil/[0.045] ring-1 ring-soil/10"
            aria-label="Recent updates"
          >
            <div className="flex items-center justify-between gap-3 px-5 pb-2 pt-4 sm:px-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Recent updates
              </p>
              <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-soil/45">
                {sorted.length} stories
              </p>
            </div>

            <ul className="scrollbar-none flex max-h-[min(28rem,52dvh)] flex-1 flex-col overflow-y-auto overscroll-contain lg:max-h-[min(36rem,58dvh)]">
              {listItems.map((item) => (
                <li key={item.id} className="border-t border-soil/10 first:border-t-0">
                  <button
                    type="button"
                    onClick={() => selectNews(item.id)}
                    className={cn(
                      "group relative grid w-full grid-cols-[4.25rem_1fr] gap-3 px-5 py-4 text-left outline-none transition-colors sm:grid-cols-[4.5rem_1fr] sm:px-6 sm:py-[1.125rem]",
                      "hover:bg-white/55 focus-visible:bg-white/55 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-terracotta/50"
                    )}
                  >
                    <span
                      className="absolute bottom-2.5 left-0 top-2.5 w-[3px] rounded-r-sm bg-transparent transition-colors group-hover:bg-terracotta group-focus-visible:bg-terracotta"
                      aria-hidden
                    />
                    <span className="flex flex-col gap-0.5 pt-0.5">
                      <span className="font-display text-lg font-bold leading-none tracking-[-0.02em] text-soil sm:text-xl">
                        {formatListDay(item.date)}
                      </span>
                      <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                        {formatListMonth(item.date)}
                      </span>
                    </span>
                    <span className="flex min-w-0 flex-col gap-1.5 pr-1">
                      <span className="font-display text-[0.95rem] font-semibold leading-snug tracking-[-0.01em] text-soil sm:text-base">
                        {item.title}
                      </span>
                      <span className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
                        {item.excerpt}
                      </span>
                      {item.location ? (
                        <span className="text-[10px] font-medium uppercase tracking-[0.08em] text-soil/50">
                          {item.location}
                        </span>
                      ) : null}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            {listItems.length === 0 ? (
              <p className="px-6 py-8 text-sm text-muted-foreground">
                More updates will appear here as we publish them.
              </p>
            ) : null}
          </aside>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={detailTitleId}
        onCancel={(event) => {
          event.preventDefault()
          closeDetail()
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDetail()
        }}
        className={cn(
          "fixed inset-0 z-[70] m-auto hidden h-fit max-h-[min(90dvh,720px)] w-[min(100vw-1.5rem,640px)] flex-col overflow-hidden rounded-2xl border border-soil/15 bg-cream p-0 text-soil shadow-2xl",
          "backdrop:bg-soil/45 backdrop:backdrop-blur-[2px]",
          "open:flex",
          "motion-safe:open:animate-in motion-safe:open:fade-in motion-safe:open:zoom-in-95"
        )}
      >
        {detailOpen && featured ? (
          <>
            <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-muted">
              <RemoteAssetImage
                src={featured.image}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 640px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-soil/50 via-transparent to-soil/10" />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeDetail}
                aria-label="Close update"
                className="absolute right-3 top-3 rounded-full bg-cream/95 p-2 text-soil shadow-sm outline-none transition-colors hover:bg-cream focus-visible:ring-3 focus-visible:ring-terracotta/50"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>
            <div className="scrollbar-none min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-forest">
                {featured.kicker}
              </p>
              <h3
                id={detailTitleId}
                className="mt-2 font-display text-xl font-bold leading-snug tracking-wide text-soil sm:text-2xl"
              >
                {featured.title}
              </h3>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-terracotta/90">
                {formatStampDate(featured.date)}
                {featured.location ? ` · ${featured.location}` : ""}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-soil/85">
                {featured.body}
              </p>
            </div>
          </>
        ) : null}
      </dialog>
    </section>
  )
}

function FeaturedStory({
  item,
  onRead,
}: {
  item: NewsItem
  onRead: () => void
}) {
  return (
    <article className="flex min-w-0 flex-col gap-5">
      <div className="group relative aspect-[16/9] overflow-hidden rounded-2xl bg-muted shadow-[0_12px_32px_rgba(81,37,20,0.09)] ring-1 ring-soil/10">
        <RemoteAssetImage
          src={item.image}
          alt={item.imageAlt}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          sizes="(max-width: 1024px) 100vw, 60vw"
        />
        <div className="absolute bottom-4 left-4 flex flex-col gap-0.5 rounded-[10px] bg-white/94 px-3.5 py-2.5 shadow-[0_8px_20px_rgba(81,37,20,0.12)] ring-1 ring-soil/10">
          <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-forest">
            Update
          </span>
          <time
            dateTime={item.date}
            className="font-display text-[13px] font-semibold tracking-wide text-soil"
          >
            {formatStampDate(item.date)}
          </time>
        </div>
      </div>

      <div className="flex flex-col gap-3 px-1">
        <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.1em] text-forest">
          <span
            className="size-2 shrink-0 rounded-full bg-mustard"
            aria-hidden
          />
          {item.kicker}
        </p>
        <h3 className="max-w-[22ch] font-display text-[clamp(1.35rem,2.4vw,1.75rem)] font-bold leading-snug tracking-[-0.02em] text-soil">
          {item.title}
        </h3>
        <p className="max-w-[52ch] text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          {item.excerpt}
        </p>
        <button
          type="button"
          onClick={onRead}
          className="mt-1 inline-flex min-h-11 w-fit items-center justify-center rounded-full border-[1.5px] border-soil px-5 text-sm font-medium text-soil transition-colors hover:bg-soil hover:text-cream focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-terracotta/50"
        >
          Read update
        </button>
      </div>
    </article>
  )
}
