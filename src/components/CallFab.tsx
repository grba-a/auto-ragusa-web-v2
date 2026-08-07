'use client'

import { useEffect, useState } from 'react'
import { site } from '@/lib/site'
import type { SiteContent } from '@/content/types'

/*
  Telefon je za servis glavni kanal, pa mora biti na dohvat s bilo kojeg
  mjesta na stranici.

  Ne pojavljuje se odmah: dok je heroj u kadru, ondje već stoji veliki
  „Nazovi 020 418 509" i drugi gumb bi bio isti poziv dvaput. Povlači se u
  sekciji Termin, gdje bi prekrio „Pošalji zahtjev", i nad podnožjem, gdje bi
  sjeo na copyright i na broj koji ondje ionako piše.

  Oba stanja mjeri IntersectionObserver, ne scroll listener — isti razlog kao
  u Nav.tsx: listener bi mjerio layout na svaki frame.
*/

export function CallFab({ c }: { c: SiteContent }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('vrh')
    const zones = ['termin', 'podnozje']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (!hero) return

    let heroOut = false
    const covered = new Set<string>()
    const sync = () => setShow(heroOut && covered.size === 0)

    const ioHero = new IntersectionObserver(
      ([e]) => {
        heroOut = !e.isIntersecting
        sync()
      },
      { rootMargin: '-25% 0px 0px 0px' },
    )
    ioHero.observe(hero)

    const ioZones = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) covered.add(e.target.id)
        else covered.delete(e.target.id)
      }
      sync()
    })
    zones.forEach((z) => ioZones.observe(z))

    return () => {
      ioHero.disconnect()
      ioZones.disconnect()
    }
  }, [])

  return (
    <a
      href={site.phone.href}
      aria-label={`${c.nav.call}, ${site.phone.label}`}
      // `pb-[env(safe-area-inset-bottom)]` bi pomaknuo sadržaj unutar gumba;
      // razmak od ruba zato ide kroz bottom, da Safarijeva traka ne poklopi.
      className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[45] flex h-14 items-center gap-3 rounded-full border border-[#e0202d] bg-[#c10f1b] pr-5 pl-4 text-white shadow-[0_8px_28px_-6px_rgba(0,0,0,0.7),0_0_26px_-10px_#ff2f3d] transition-[opacity,transform,background-color] duration-300 ease-out hover:bg-[#d4121f] active:bg-[#a80d17] md:right-8 md:bottom-8 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      tabIndex={show ? 0 : -1}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" className="shrink-0">
        <path d="M7.6 3.2a1.5 1.5 0 0 1 2.1.5l1.7 2.9a1.5 1.5 0 0 1-.3 1.9l-1.4 1.2a11.4 11.4 0 0 0 4.6 4.6l1.2-1.4a1.5 1.5 0 0 1 1.9-.3l2.9 1.7a1.5 1.5 0 0 1 .5 2.1l-1.3 2a2.3 2.3 0 0 1-2.6 1C12.2 18.2 5.8 11.8 4.5 6.1a2.3 2.3 0 0 1 1-2.6z" />
      </svg>
      {/* Broj samo na širem ekranu; na mobitelu ikona nosi značenje sama. */}
      <span className="hidden font-mono text-[0.9375rem] font-medium tracking-[0.04em] sm:block">
        {site.phone.label}
      </span>
    </a>
  )
}
