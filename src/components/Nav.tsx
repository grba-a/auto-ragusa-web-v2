'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { media } from '@/lib/media'
import { site } from '@/lib/site'
import { ButtonLink } from './ui/Button'
import type { SiteContent } from '@/content/types'

/**
 * Traka je prozirna dok se stoji na ploči, pa se stopi u plohu čim se krene.
 * Stanje se čita IntersectionObserverom na sentinelu, ne scroll listenerom —
 * listener bi mjerio layout na svaki frame.
 */
export function Nav({ c }: { c: SiteContent }) {
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState(false)
  const sentinel = useRef<HTMLDivElement>(null)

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
        <div className="mx-auto flex h-[4.5rem] w-full max-w-[86rem] items-center justify-between gap-6 px-5 md:px-10">
          <a href="#vrh" className="shrink-0" aria-label={site.name}>
            <Image src={media.logo} alt={site.name} width={70} height={26} className="h-[1.6rem] w-auto" priority />
          </a>

          <nav className="hidden items-center gap-9 md:flex" aria-label={site.name}>
            {c.nav.items.map((i) => (
              <a
                key={i.href}
                href={i.href}
                className="readout text-read-2 transition-colors duration-200 hover:text-read"
              >
                {i.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.phone.href}
              className="hidden font-mono text-[0.8125rem] tracking-[0.06em] text-read transition-colors hover:text-white lg:block"
            >
              {site.phone.label}
            </a>
            {/*
              Gumb je namjerno vidljiv i na mobitelu; to je radnja zbog koje
              stranica postoji. `hidden` se ne smije slagati na `inline-flex`
              iz baze gumba jer su oba u display sloju i pobjeđuje redoslijed
              u CSS-u, ne u atributu.
            */}
            <ButtonLink href="#termin" variant="signal" className="h-10 px-4 text-sm md:px-5">
              {c.nav.cta}
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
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

      {/* Ladica na mobitelu */}
      <div
        className={`fixed inset-0 z-40 bg-[#0b0d0f] transition-opacity duration-300 md:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex h-full flex-col justify-between px-5 pt-28 pb-10">
          <nav className="flex flex-col gap-1" aria-label={site.name}>
            {c.nav.items.map((i, n) => (
              <a
                key={i.href}
                href={i.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-edge py-4"
              >
                <span className="panel-heading text-[1.6rem]">{i.label}</span>
                <span className="readout">{String(n + 1).padStart(2, '0')}</span>
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-3">
            <ButtonLink href={site.phone.href} variant="ghost" className="w-full">
              {site.phone.label}
            </ButtonLink>
            <ButtonLink href="#termin" variant="signal" className="w-full" onClick={() => setOpen(false)}>
              {c.nav.cta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </>
  )
}
