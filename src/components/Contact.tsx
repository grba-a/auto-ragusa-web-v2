'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap, MQ, revealIn } from '@/lib/gsap'
import { site, openState } from '@/lib/site'
import type { SiteContent } from '@/content/types'

/*
  Kontakt.

  Umjesto Google Maps iframea ide shematska karta: gruški rotor, prilazi i
  jedna oznaka. Pravi iframe bi u ovaj mrak ubacio najzasićeniji element na
  stranici, sa stotinu tuđih pinova. Ovdje je karta dio ploče, a gumb vodi u
  prave karte onome tko doista vozi.

  Broj telefona je najveći tekst u ovoj sekciji jer je to radnja koju većina
  posjetitelja zapravo poduzme.
*/
export function Contact({ c }: { c: SiteContent }) {
  const root = useRef<HTMLElement>(null)
  const today = new Date().getDay()

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const mm = gsap.matchMedia()
    const build = () => {
      const ctx = gsap.context(() => {
        revealIn('[data-bit]', { trigger: el, y: 18, stagger: 0.06 })
        gsap.from('[data-pin]', {
          scale: 0,
          opacity: 0,
          duration: 0.7,
          ease: 'back.out(2.6)',
          delay: 0.3,
          scrollTrigger: { trigger: el, start: 'top 74%', once: true },
        })
      }, el)
      return () => ctx.revert()
    }
    mm.add(MQ.desktop, build)
    mm.add(MQ.mobile, build)
    return () => mm.revert()
  }, [])

  const state = openState()

  return (
    <section ref={root} id="kontakt" className="scroll-mt-20 border-t border-edge py-20 md:py-28">
      <div className="mx-auto w-full px-5 md:px-10 lg:px-16 xl:px-24">
        <p data-bit className="readout">
          07
        </p>
        <h2 data-bit className="panel-heading mt-3 text-[clamp(2rem,5vw,3.4rem)]">
          {c.contact.heading}
        </h2>

        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-20">
          <div>
            {/* Poziv je najveća stvar ovdje. */}
            <a
              data-bit
              href={site.phone.href}
              className="dial-type block text-[clamp(2.2rem,6.4vw,4rem)] leading-none text-white transition-colors duration-200 hover:text-[#ff2f3d]"
            >
              {site.phone.label}
            </a>
            <p data-bit className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href={site.mobile.href}
                className="font-mono text-[0.9375rem] tracking-[0.05em] text-read-2 transition-colors hover:text-read"
              >
                {site.mobile.label}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="font-mono text-[0.9375rem] tracking-[0.05em] text-read-2 transition-colors hover:text-read"
              >
                {site.email}
              </a>
            </p>

            <dl data-bit className="mt-10 grid grid-cols-[7rem_minmax(0,1fr)] gap-y-3 border-t border-edge pt-6">
              <dt className="readout pt-1">{c.contact.addressLabel}</dt>
              <dd className="text-[1rem] leading-[1.5] text-read">
                {site.address.street}
                <br />
                {site.address.postal} {site.address.city}
                <br />
                <span className="text-read-3">{c.contact.approach}</span>
              </dd>
            </dl>

            <div data-bit className="mt-8 border-t border-edge pt-6">
              <p className="readout mb-3">{c.contact.hoursLabel}</p>
              <table className="w-full max-w-[22rem] text-[0.9375rem]">
                <tbody>
                  {[1, 2, 3, 4, 5, 6, 0].map((d) => {
                    const h = site.hours[d]
                    const isToday = d === today
                    return (
                      <tr key={d} className={isToday ? 'text-white' : 'text-read-2'}>
                        <th scope="row" className="py-1 text-left font-normal">
                          {c.open.days[d]}
                        </th>
                        <td className="tnum py-1 text-right font-mono text-[0.875rem]">
                          {h.open && h.close ? `${h.open} – ${h.close}` : c.open.closed}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              <p
                className="mt-4 font-mono text-[0.8125rem] tracking-[0.14em] uppercase"
                style={{ color: state.open ? '#e2e8ec' : '#f0a020' }}
              >
                {state.open
                  ? `${c.open.now} ${c.open.until} ${state.closesAt}`
                  : state.opensAt
                    ? `${c.open.closed} · ${c.open.opensAt} ${state.opensAt}`
                    : c.open.closed}
              </p>
            </div>
          </div>

          {/* Shematska karta */}
          <div data-bit>
            <div className="recess relative overflow-hidden">
              <svg viewBox="0 0 640 460" className="w-full" role="img" aria-label={c.contact.mapAlt}>
                {/* More */}
                <rect x="0" y="330" width="640" height="130" fill="#0d1418" />
                <path
                  d="M0 336 Q 80 330 160 338 T 320 336 T 480 340 T 640 334 V460 H0 Z"
                  fill="#101a20"
                />
                {/* Ceste */}
                <path d="M-10 176 H250" stroke="#2b3238" strokeWidth="16" fill="none" />
                <path d="M390 176 H650" stroke="#2b3238" strokeWidth="16" fill="none" />
                <path d="M320 -10 V106" stroke="#2b3238" strokeWidth="16" fill="none" />
                <path d="M320 246 V330" stroke="#2b3238" strokeWidth="12" fill="none" />
                <path d="M250 176 A70 70 0 1 1 390 176 A70 70 0 1 1 250 176" stroke="#2b3238" strokeWidth="16" fill="none" />
                {/* Sredina rotora */}
                <circle cx="320" cy="176" r="46" fill="#12171b" stroke="#222a30" strokeWidth="1" />

                {/* Zgrada */}
                <rect x="404" y="212" width="126" height="62" fill="#1c2126" stroke="#39424a" strokeWidth="1.5" />
                <path d="M404 212 h126" stroke="#4b555e" strokeWidth="2" />

                {/* Oznaka */}
                <g data-pin style={{ transformOrigin: '467px 212px' }}>
                  <line x1="467" y1="212" x2="467" y2="150" stroke="#ff2f3d" strokeWidth="2" />
                  <circle cx="467" cy="212" r="4.5" fill="#ff2f3d" />
                  <circle cx="467" cy="212" r="11" fill="none" stroke="#ff2f3d" strokeWidth="1" opacity="0.45" />
                  <rect x="399" y="118" width="136" height="28" fill="#c10f1b" />
                  <text
                    x="467"
                    y="133"
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="readout"
                    fontSize="11"
                    letterSpacing="1.6"
                    fill="#ffffff"
                  >
                    AUTO RAGUSA
                  </text>
                </g>

                {/* Natpisi */}
                <text x="320" y="180" textAnchor="middle" className="readout" fontSize="10.5" letterSpacing="1.4" fill="#5f6970">
                  ROTOR
                </text>
                <text x="24" y="164" className="readout" fontSize="10.5" letterSpacing="1.4" fill="#4d565d">
                  STARI GRAD
                </text>
                <text x="616" y="164" textAnchor="end" className="readout" fontSize="10.5" letterSpacing="1.4" fill="#4d565d">
                  MOST
                </text>
                <text x="332" y="40" className="readout" fontSize="10.5" letterSpacing="1.4" fill="#4d565d">
                  LAPAD
                </text>
                <text x="24" y="420" className="readout" fontSize="10.5" letterSpacing="1.4" fill="#3f484f">
                  GRUŠKA LUKA
                </text>
              </svg>
            </div>
            <a
              href={site.address.maps}
              target="_blank"
              rel="noreferrer"
              className="readout mt-3 inline-block text-read-2 underline-offset-4 transition-colors hover:text-read hover:underline"
            >
              {c.contact.directions}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
