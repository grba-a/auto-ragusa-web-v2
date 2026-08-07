'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, MQ, revealIn } from '@/lib/gsap'
import { Telltale } from './Telltale'
import type { SiteContent } from '@/content/types'

/*
  Panel lampica. Središnja sekcija stranice i drugi potpisni trenutak.

  Lijevo stoji jedna velika lampica i okomita skala s kazaljkom; kazaljka
  putuje kroz popis dok skrolate, a lampica se mijenja u onu čiji je red u
  kadru. Desno je popis usluga, ali napisan naopako od uobičajenog: prvo ono
  što posjetitelj vidi ili čuje u autu, pa tek onda kako se to zove i što
  radimo. Nitko ne traži "auto elektriku"; traži se "auto ne pali".
*/
export function Lamps({ c }: { c: SiteContent }) {
  const root = useRef<HTMLElement>(null)
  const needle = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const mm = gsap.matchMedia()

    const build = (desktop: boolean) => () => {
      const ctx = gsap.context(() => {
        revealIn('[data-head] > *', { trigger: el, y: 20 })

        const rows = gsap.utils.toArray<HTMLElement>('[data-row]')

        rows.forEach((row, i) => {
          ScrollTrigger.create({
            trigger: row,
            start: 'top 62%',
            end: 'bottom 42%',
            onEnter: () => setActive(i),
            onEnterBack: () => setActive(i),
          })

          const lamp = row.querySelector('[data-rowlamp]')
          if (lamp) {
            gsap.fromTo(
              lamp,
              { opacity: 0.14 },
              {
                opacity: 1,
                duration: 0.45,
                ease: 'power1.out',
                scrollTrigger: { trigger: row, start: 'top 78%', once: true },
              },
            )
          }

          gsap.from(row.querySelectorAll('[data-rowbit]'), {
            y: 16,
            opacity: 0,
            duration: 0.65,
            stagger: 0.05,
            ease: 'expo.out',
            scrollTrigger: { trigger: row, start: 'top 82%', once: true },
          })
        })

        void desktop
      }, el)
      return () => ctx.revert()
    }

    mm.add(MQ.desktop, build(true))
    mm.add(MQ.mobile, build(false))
    return () => mm.revert()
  }, [])

  const current = c.lamps.items[active]

  return (
    <section ref={root} id="usluge" className="scroll-mt-20 border-t border-edge py-20 md:py-32">
      <div className="mx-auto w-full px-5 md:px-10 lg:px-16 xl:px-24">
        <div data-head className="max-w-[56ch]">
          <p className="readout">03 / {c.nav.items[1].label}</p>
          <h2 className="panel-heading mt-4 text-[clamp(2rem,5vw,3.6rem)]">{c.lamps.heading}</h2>
          <p className="mt-5 text-[1.0625rem] leading-[1.62] text-read-2">{c.lamps.lead}</p>
        </div>

        <div className="mt-14 grid gap-0 md:mt-20 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-16">
          {/* Skala s kazaljkom. Samo desktop; na mobitelu bi bila ukras. */}
          <div className="hidden md:block">
            <div className="sticky top-28">
              <div className="bezel flex h-[15rem] w-[15rem] flex-col items-center justify-center gap-5">
                <span className="text-amber transition-colors duration-300">
                  <Telltale id={current.id} size={68} className="lit" />
                </span>
                <span className="readout">
                  {String(active + 1).padStart(2, '0')} / {String(c.lamps.items.length).padStart(2, '0')}
                </span>
              </div>

              {/*
                Kazaljka i naziv vise o istom stanju kao i velika lampica, pa
                se ne mogu razići. Prije je kazaljku vozio scrub, a lampicu
                trigger reda, i pokazivale su dvije različite usluge.
              */}
              <div ref={needle} className="relative mt-7 ml-1 h-40">
                <div className="absolute inset-y-0 left-0 w-px bg-edge-2" />
                {c.lamps.items.map((_, i) => (
                  <div
                    key={i}
                    className={`absolute left-0 h-px transition-all duration-300 ${
                      i === active ? 'w-5 bg-read' : 'w-2.5 bg-edge-2'
                    }`}
                    style={{ top: `${(i / (c.lamps.items.length - 1)) * 100}%` }}
                  />
                ))}
                <div
                  className="absolute -left-1.5 flex items-center gap-3 transition-[top] duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
                  style={{ top: `${(active / (c.lamps.items.length - 1)) * 100}%`, transform: 'translateY(-50%)' }}
                >
                  <div className="h-0 w-0 border-y-[5px] border-l-[9px] border-y-transparent border-l-[#ff2f3d]" />
                  <p className="readout whitespace-nowrap text-read-2">{current.title}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Redovi */}
          <ul data-rows className="border-t border-edge">
            {c.lamps.items.map((l) => (
              <li key={l.id} data-row className="border-b border-edge py-9 md:py-11">
                <div className="flex items-start gap-5 md:gap-7">
                  <span data-rowlamp className="mt-0.5 shrink-0 text-amber md:hidden">
                    <Telltale id={l.id} size={30} className="lit" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p data-rowbit className="readout">
                      {c.lamps.symptomLabel}
                    </p>
                    <p
                      data-rowbit
                      className="mt-2 text-[1.0625rem] leading-[1.4] text-white md:text-[1.35rem] md:leading-[1.32]"
                    >
                      {l.symptom}
                    </p>

                    <div data-rowbit className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                      <h3 className="panel-heading text-[1.35rem] text-read md:text-[1.6rem]">{l.title}</h3>
                      <p className="readout text-read-3">
                        {l.items.join(' · ')}
                      </p>
                    </div>
                    <p data-rowbit className="mt-3 max-w-[58ch] text-[0.9375rem] leading-[1.6] text-read-2">
                      {l.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
