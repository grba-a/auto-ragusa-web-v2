'use client'

import { useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap, MQ, imageReveal, revealIn } from '@/lib/gsap'
import { media } from '@/lib/media'
import type { SiteContent } from '@/content/types'

/*
  Radionica. Jedini dio stranice na kojem fotografija vodi, a tipografija se
  makne u marginu.

  Sve su fotografije njihove, iz Gruža. Nijedan kadar ne tvrdi ništa što se na
  njemu ne vidi.
*/
export function Workshop({ c }: { c: SiteContent }) {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const mm = gsap.matchMedia()

    const build = (parallax: number) => () => {
      const ctx = gsap.context(() => {
        revealIn('[data-head] > *', { trigger: el, y: 18 })
        gsap.utils.toArray<HTMLElement>('[data-shot]').forEach((fig) => {
          imageReveal(fig.querySelector('[data-frame]') as Element, fig, parallax)
        })
      }, el)
      return () => ctx.revert()
    }

    mm.add(MQ.desktop, build(7))
    mm.add(MQ.mobile, build(3))
    return () => mm.revert()
  }, [])

  const [lead, ...rest] = c.workshop.shots

  return (
    <section ref={root} id="radionica" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto w-full px-5 md:px-10 lg:px-16 xl:px-24">
        <div data-head className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end md:gap-20">
          <div>
            <p className="readout">05</p>
            <h2 className="panel-heading mt-3 text-[clamp(2rem,5vw,3.4rem)]">{c.workshop.heading}</h2>
          </div>
          <p className="max-w-[48ch] text-[1.0625rem] leading-[1.65] text-read-2">{c.workshop.body}</p>
        </div>
      </div>

      {/* Vodeći kadar ide od ruba do ruba. */}
      <figure data-shot className="mt-12 md:mt-16">
        <div data-frame className="relative aspect-[16/10] w-full overflow-hidden md:aspect-[21/9]">
          <Image
            src={media.boks}
            alt={lead.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(14,16,18,0.5)_0%,transparent_28%,transparent_72%,rgba(14,16,18,0.6)_100%)]" />
        </div>
        <figcaption className="mx-auto w-full px-5 md:px-10 lg:px-16 xl:px-24">
          <span className="readout mt-3 block">{lead.caption}</span>
        </figcaption>
      </figure>

      <div className="mx-auto mt-4 w-full px-5 md:mt-6 md:px-10 lg:px-16 xl:px-24">
        <div className="grid gap-4 sm:grid-cols-3 md:gap-6">
          {rest.map((s) => (
            <figure key={s.id} data-shot>
              <div data-frame className="relative aspect-[4/3] overflow-hidden border border-edge">
                <Image
                  src={media[s.id as keyof typeof media]}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 640px) 30vw, 92vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="readout mt-2.5">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
