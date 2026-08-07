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

    /*
      Glađenje ide kroz `lerp`, ne kroz `duration`.

      S `duration` Lenis svaki potez kotačića animira na fiksno trajanje, pa
      brzo uzastopno skrolanje ulazi u red čekanja i osjeti se kao da kolo
      klizi — pokret se nastavlja i kad si stao. `lerp` umjesto toga svaki
      frame primakne stvarnoj poziciji za postotak razlike, pa se nagomilani
      potezi zbrajaju odmah i kotačić ostaje prirodan.

      0.14 je blizu native osjećaja, uz tek toliko glađenja da paralaks i
      otkrivanje slika ne trzaju.
    */
    const lenis = new Lenis({
      lerp: 0.14,
      wheelMultiplier: 1.1,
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
