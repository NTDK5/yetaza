"use client"

import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ReactLenis, useLenis } from "lenis/react"

function GsapScrollBridge() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
  }, [])

  useLenis(() => {
    ScrollTrigger.update()
  })

  return null
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 0.85,
        touchMultiplier: 1.05,
        syncTouch: false,
        allowNestedScroll: true,
        anchors: true,
      }}
    >
      <GsapScrollBridge />
      {children}
    </ReactLenis>
  )
}
