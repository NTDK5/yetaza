"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

const EASE = [0.22, 1, 0.36, 1] as const

type RevealDirection = "up" | "left" | "right" | "none"

function hiddenForDirection(direction: RevealDirection) {
  switch (direction) {
    case "left":
      return { opacity: 0, x: -28 }
    case "right":
      return { opacity: 0, x: 28 }
    case "none":
      return { opacity: 0 }
    default:
      return { opacity: 0, y: 24 }
  }
}

function shownForDirection(direction: RevealDirection) {
  switch (direction) {
    case "left":
    case "right":
      return { opacity: 1, x: 0 }
    case "none":
      return { opacity: 1 }
    default:
      return { opacity: 1, y: 0 }
  }
}

type ScrollRevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  direction?: RevealDirection
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: ScrollRevealProps) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={cn(className)}>{children}</div>
  }

  return (
    <motion.div
      className={cn(className)}
      initial={hiddenForDirection(direction)}
      whileInView={shownForDirection(direction)}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.75,
        delay,
        ease: EASE,
      }}
    >
      {children}
    </motion.div>
  )
}

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
}

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE },
  },
}

type StaggerRevealProps = {
  children: ReactNode
  className?: string
}

export function StaggerReveal({ children, className }: StaggerRevealProps) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={cn(className)}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={staggerContainer}
    >
      {children}
    </motion.div>
  )
}

export function StaggerRevealItem({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={cn(className)}>{children}</div>
  }

  return (
    <motion.div variants={staggerItem} className={cn(className)}>
      {children}
    </motion.div>
  )
}

/** Shared CTA hover — pair with motion-safe: variants in Tailwind v4 */
export const ctaHoverClass =
  "transition-[transform,box-shadow,background-color,border-color] duration-300 motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98]"

/** Pill CTAs — matches hero primary/outline buttons */
export const ctaPillClass =
  "inline-flex min-h-11 items-center justify-center rounded-full px-7 text-sm font-semibold"

export const navLinkHoverClass =
  "relative text-soil/90 transition-colors hover:text-terracotta after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-terracotta after:transition-[width] after:duration-300 motion-safe:hover:after:w-full"
