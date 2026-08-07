'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap, MQ, revealIn } from '@/lib/gsap'
import type { SiteContent } from '@/content/types'

/**
 * Poslovi koji nisu kvar, pa nemaju lampicu i ne dobivaju je.
 *
 * Namjerno druga struktura od panela iznad: gusta dvostupčana lista bez ikona
 * i bez okvira. Ako i ovo dobije simbole, lampice prestaju nešto značiti.
 */
export function Errands({ c }: { c: SiteContent }) {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const mm = gsap.matchMedia()
    const build = () => {
      const ctx = gsap.context(() => {
        revealIn('[data-head] > *', { trigger: el, y: 18 })
        revealIn('[data-errand]', { trigger: el, y: 22, stagger: 0.07 })
      }, el)
      return () => ctx.revert()
    }
    mm.add(MQ.desktop, build)
    mm.add(MQ.mobile, build)
    return () => mm.revert()
  }, [])

  return (
    <section ref={root} className="bg-[#0b0d0f] py-20 md:py-28">
      <div className="mx-auto w-full px-5 md:px-10 lg:px-16 xl:px-24">
        <div data-head className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="readout">04</p>
            <h2 className="panel-heading mt-3 text-[clamp(1.7rem,3.8vw,2.6rem)]">{c.errands.heading}</h2>
          </div>
          <p className="max-w-[36ch] text-[0.9375rem] leading-[1.55] text-read-2">{c.errands.lead}</p>
        </div>

        <dl className="mt-12 grid gap-x-16 gap-y-0 md:mt-16 md:grid-cols-2">
          {c.errands.items.map((e, i) => (
            <div
              key={i}
              data-errand
              className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-3 border-t border-edge py-6"
            >
              <dt className="readout self-start pt-1">{String(i + 1).padStart(2, '0')}</dt>
              <div>
                <dt className="text-[1.0625rem] font-semibold text-white">{e.title}</dt>
                <dd className="mt-1.5 text-[0.9375rem] leading-[1.58] text-read-2">{e.body}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
