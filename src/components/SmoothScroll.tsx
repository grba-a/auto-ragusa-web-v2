'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, MQ } from '@/lib/gsap'

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

/**
 * Lenis vozi scroll, GSAP-ov ticker vozi Lenisa, a ScrollTrigger.update() visi
 * na Lenisovom scroll eventu. Bilo koji drugi redoslijed i pozicije trigera
 * kasne za jedan frame.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => 1 - Math.pow(1 - t, 3.2),
      smoothWheel: true,
      // Dodir ima vlastitu inerciju; sinkronizacija je čini gumenom.
      syncTouch: false,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    if (process.env.NODE_ENV !== 'production') window.__lenis = lenis

    // Sidra moraju kroz Lenisa; native skok preskoči ScrollTrigger pozicije.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!a) return
      const id = a.getAttribute('href')
      if (!id || id === '#') return
      const target = document.querySelector(id)
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target as HTMLElement, { offset: -72 })
    }
    document.addEventListener('click', onClick)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)

    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('load', refresh)
      gsap.ticker.remove(raf)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])

  return null
}

export { MQ }
