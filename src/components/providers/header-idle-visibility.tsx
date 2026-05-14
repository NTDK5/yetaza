"use client"

import { useReducedMotion } from "framer-motion"
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { flushSync } from "react-dom"

/** Idle window before hiding header while #products is in view (ms). Tunable 1500–2500. */
const HEADER_IDLE_MS = 2000

type HeaderIdleContextValue = {
  idleHidden: boolean
  bumpActivity: () => void
}

const HeaderIdleContext = createContext<HeaderIdleContextValue | null>(null)

export function useHeaderIdleVisibility() {
  return useContext(HeaderIdleContext)
}

export function HeaderIdleVisibilityProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const reduceMotion = useReducedMotion()
  const [inProducts, setInProducts] = useState(false)
  const [idleHidden, setIdleHidden] = useState(false)
  /** Browser timer id; avoid `ReturnType<typeof setTimeout>` (Node vs DOM mismatch). */
  const timerRef = useRef<number | null>(null)

  const clearTimer = useCallback(() => {
    if (timerRef.current != null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const bumpActivity = useCallback(() => {
    clearTimer()
    setIdleHidden(false)
    if (reduceMotion || !inProducts) return
    timerRef.current = window.setTimeout(() => {
      setIdleHidden(true)
    }, HEADER_IDLE_MS)
  }, [clearTimer, inProducts, reduceMotion])

  useEffect(() => {
    if (reduceMotion) {
      clearTimer()
      setIdleHidden(false)
    }
  }, [reduceMotion, clearTimer])

  useEffect(() => {
    const el = document.getElementById("products")
    if (!el) return

    const io = new IntersectionObserver(
      ([e]) => {
        const r = e.boundingClientRect
        const vh = window.innerHeight
        const ratio = e.intersectionRatio
        const inView =
          ratio > 0.28 ||
          (r.top < vh * 0.88 && r.bottom > vh * 0.12)
        setInProducts(inView)
      },
      {
        threshold: [0, 0.1, 0.2, 0.28, 0.4, 0.55, 0.75, 1],
        rootMargin: "-6% 0px -10% 0px",
      }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!inProducts || reduceMotion) {
      clearTimer()
      setIdleHidden(false)
      return
    }
    bumpActivity()
  }, [inProducts, reduceMotion, bumpActivity, clearTimer])

  useEffect(() => {
    if (!inProducts || reduceMotion) return

    const onActivity = () => bumpActivity()
    const opts: AddEventListenerOptions = { passive: true }
    window.addEventListener("mousemove", onActivity)
    window.addEventListener("touchstart", onActivity, opts)
    window.addEventListener("scroll", onActivity, opts)
    window.addEventListener("keydown", onActivity)

    return () => {
      window.removeEventListener("mousemove", onActivity)
      window.removeEventListener("touchstart", onActivity)
      window.removeEventListener("scroll", onActivity)
      window.removeEventListener("keydown", onActivity)
    }
  }, [inProducts, reduceMotion, bumpActivity])

  useEffect(() => {
    if (reduceMotion || !idleHidden) return

    const onTabCapture = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return
      flushSync(() => {
        clearTimer()
        setIdleHidden(false)
      })
    }

    window.addEventListener("keydown", onTabCapture, true)
    return () => window.removeEventListener("keydown", onTabCapture, true)
  }, [idleHidden, reduceMotion, clearTimer])

  const value = useMemo(
    () => ({
      idleHidden: reduceMotion ? false : idleHidden,
      bumpActivity,
    }),
    [reduceMotion, idleHidden, bumpActivity]
  )

  return (
    <HeaderIdleContext.Provider value={value}>
      {children}
    </HeaderIdleContext.Provider>
  )
}
