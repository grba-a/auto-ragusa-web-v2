'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap, MQ, odometer } from '@/lib/gsap'
import type { SiteContent } from '@/content/types'

/**
 * Putno računalo: tanka traka s četiri očitanja, bez kartica i bez okvira.
 *
 * Prvo očitanje je cijela prodajna poluga u jednom broju. Koliko kilometara
 * vozite do servisa: nula. Brojke se otkotrljaju kad traka uđe u kadar, kao
 * kad se resetira trip.
 */
export function Trip({ c }: { c: SiteContent }) {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const mm = gsap.matchMedia()

    const build = () => {
      const ctx = gsap.context(() => {
        gsap.from('[data-cell]', {
          y: 16,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        })

        /*
          Kotrljaju se samo mjere, nikad godina. Brojač koji broji do 2019
          usput pokaže 1998, a to je netočna tvrdnja o tvrtki na ekranu,
          koliko god kratko trajala. Mjeru prepoznajemo po jedinici.
        */
        gsap.utils.toArray<HTMLElement>('[data-roll]').forEach((n) => {
          const raw = n.dataset.roll ?? '0'
          const dec = raw.includes(',') || raw.includes('.') ? 1 : 0
          odometer(n, Number(raw.replace(',', '.')), { decimals: dec, trigger: el })
        })
      }, el)
      return () => ctx.revert()
    }

    mm.add(MQ.desktop, build)
    mm.add(MQ.mobile, build)
    return () => mm.revert()
  }, [])

  return (
    <section ref={root} className="border-y border-edge bg-[#0b0d0f]">
      <div className="mx-auto w-full px-5 md:px-10 lg:px-16 xl:px-24">
        <div className="grid grid-cols-2 divide-x divide-edge md:grid-cols-4">
          {c.trip.readouts.map((r, i) => (
            <div
              key={i}
              data-cell
              className={`px-4 py-7 first:pl-0 md:px-7 md:py-9 ${i === 2 ? 'border-t border-edge md:border-t-0' : ''} ${
                i === 3 ? 'border-t border-edge md:border-t-0' : ''
              }`}
            >
              <p className="flex items-baseline gap-1.5">
                <span
                  className="dial-type text-[clamp(2.1rem,5.4vw,3.4rem)] leading-none text-white"
                  data-roll={r.unit ? r.value : undefined}
                >
                  {r.value}
                </span>
                {r.unit && (
                  <span className="dial-type text-[1.05rem] leading-none text-read-3">{r.unit}</span>
                )}
              </p>
              <p className="mt-3 max-w-[22ch] text-[0.8125rem] leading-[1.5] text-read-2 md:text-sm">{r.label}</p>
            </div>
          ))}
        </div>
        <p className="readout border-t border-edge py-4 text-read-3">{c.trip.note}</p>
      </div>
    </section>
  )
}
