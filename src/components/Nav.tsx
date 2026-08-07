'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { gsap, MQ } from '@/lib/gsap'
import { media } from '@/lib/media'
import { site } from '@/lib/site'
import { ButtonLink } from './ui/Button'
import type { SiteContent } from '@/content/types'

/**
 * Traka je prozirna dok se stoji na ploči, pa se stopi u plohu čim se krene.
 * Stanje se čita IntersectionObserverom na sentinelu, ne scroll listenerom —
 * listener bi mjerio layout na svaki frame.
 *
 * Broj telefona ovdje više ne stoji; nosi ga plutajući gumb, koji je uvijek
 * na istom mjestu i ne natječe se s navigacijom za prostor u traci.
 */
export function Nav({ c }: { c: SiteContent }) {
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState(false)
  const sentinel = useRef<HTMLDivElement>(null)
  const drawer = useRef<HTMLDivElement>(null)

  // Kontakt živi u mobilnom izborniku i u podnožju, ne u traci na desktopu.
  // Filtriramo po hrefu, ne po indeksu: sadržaj se mijenja, indeksi lažu.
  const barItems = c.nav.items.filter((i) => i.href !== '#kontakt')

  useEffect(() => {
    const el = sentinel.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting), { threshold: 1 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('lenis-stopped', open)
    return () => document.documentElement.classList.remove('lenis-stopped')
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  /*
    Ladica se spušta preko ekrana, pa linkovi ulaze u nizu.

    Plohu vozi CSS iz Reactova stanja, ne GSAP. Kad je clip-path animirao GSAP
    a React ga držao u inline stilu, svaki sljedeći render (dovoljna je
    promjena `stuck` iz observera) prepisao bi ga natrag na zatvoreno i
    izbornik se ne bi otvorio. Uz to, vidljivost ne smije visiti o animaciji:
    pri `prefers-reduced-motion` GSAP ne izgradi nijedan tween, pa bi ladica
    ostala zaklopljena i izbornik bi na mobitelu bio neupotrebljiv.

    GSAP ovdje samo dodaje stagger linkovima. Ako se ne pokrene, linkovi su
    ionako vidljivi.
  */
  useLayoutEffect(() => {
    const el = drawer.current
    if (!el || !open) return
    const mm = gsap.matchMedia()

    mm.add(MQ.mobile, () => {
      const ctx = gsap.context(() => {
        gsap.from('[data-drawer-link]', {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.055,
          ease: 'expo.out',
          delay: 0.12,
        })
      }, el)
      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [open])

  return (
    <>
      <div ref={sentinel} className="absolute top-0 h-px w-full" aria-hidden="true" />

      <a
        href="#tijek"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#14171a] focus:px-4 focus:py-2 focus:text-sm"
      >
        {c.nav.skip}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          stuck ? 'border-b border-edge bg-[#0e1012]/92 backdrop-blur-[6px]' : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] w-full items-center justify-between gap-6 px-5 md:px-10 lg:px-16 xl:px-24">
          <a href="#vrh" className="shrink-0" aria-label={site.name}>
            <Image src={media.logo} alt={site.name} width={70} height={26} className="h-[1.6rem] w-auto" priority />
          </a>

          {/* Sve desno: linkovi pa radnja. Logo lijevo, ništa u sredini. */}
          <div className="flex items-center gap-8 lg:gap-10">
            <nav className="hidden items-center gap-8 md:flex lg:gap-10" aria-label={site.name}>
              {barItems.map((i) => (
                <a
                  key={i.href}
                  href={i.href}
                  className="readout text-read-2 transition-colors duration-200 hover:text-read"
                >
                  {i.label}
                </a>
              ))}
            </nav>

            {/*
              Sakriva omotač, ne sam gumb. Bazna klasa gumba nosi `inline-flex`,
              pa bi `hidden` na njemu bio sukob u istom sloju i pobijedio bi
              redoslijed u CSS-u, ne u atributu.
            */}
            <span className="hidden md:block">
              <ButtonLink href="#termin" variant="signal" className="h-10 px-5 text-sm">
                {c.nav.cta}
              </ButtonLink>
            </span>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobilni-izbornik"
              aria-label={open ? c.nav.close : c.nav.menu}
              className="flex h-10 w-10 items-center justify-center border border-edge bg-[#14171a] md:hidden"
            >
              <span className="relative block h-[10px] w-[18px]">
                <span
                  className={`absolute left-0 block h-[1.5px] w-full bg-read transition-transform duration-300 ${
                    open ? 'top-1/2 rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[1.5px] w-full bg-read transition-transform duration-300 ${
                    open ? 'top-1/2 -rotate-45' : 'top-full'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/*
        Ladica na mobitelu. Bez CTA i bez broja: radnju nosi plutajući gumb,
        koji ostaje dohvatljiv i dok je izbornik otvoren.
      */}
      {/* Zastor: zatamni stranicu ispod panela i zatvara ga na dodir. */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-30 bg-black/55 transition-opacity duration-300 md:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <div
        ref={drawer}
        id="mobilni-izbornik"
        className={`fixed inset-x-0 top-[4.5rem] z-40 border-b border-edge bg-[#0e1012] transition-[clip-path] md:hidden ${
          open
            ? 'pointer-events-auto duration-[380ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
            : 'pointer-events-none duration-[240ms] ease-in'
        }`}
        style={{ clipPath: open ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)' }}
        aria-hidden={!open}
      >
        <div className="px-5 pt-2 pb-6">
          {/*
            Panel je visok koliko i sadržaj. Preko cijelog ekrana su tri linka
            plivala u praznini; ovako izbornik pokrije samo ono što treba i
            stranica ostaje vidljiva ispod.
          */}
          <nav className="flex flex-col" aria-label={site.name}>
            {barItems.map((i, n) => (
              <a
                key={i.href}
                href={i.href}
                data-drawer-link
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="group flex items-center justify-between border-b border-edge py-4"
              >
                <span className="panel-heading text-[1.375rem] transition-colors duration-200 group-active:text-amber">
                  {i.label}
                </span>
                <span className="readout">{String(n + 1).padStart(2, '0')}</span>
              </a>
            ))}
          </nav>

          <div data-drawer-link className="mt-5">
            <ButtonLink href="#termin" variant="signal" className="w-full" onClick={() => setOpen(false)}>
              {c.nav.cta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </>
  )
}
