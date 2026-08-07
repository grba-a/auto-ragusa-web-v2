'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap, MQ, revealIn } from '@/lib/gsap'
import type { SiteContent } from '@/content/types'

/*
  Tijek posla u jeziku navigacije: jedna ruta s pet točaka.

  Puna crvena točka je korak u kojem ste vi, prazna je naš. Dvije pune na
  krajevima i tri prazne u sredini su cijeli argument, vidljiv prije čitanja.
  Linija se iscrtava dok se skrola, kao ruta koja se računa.
*/
export function Steps({ c }: { c: SiteContent }) {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const mm = gsap.matchMedia()

    const build = (axis: 'x' | 'y') => () => {
      const ctx = gsap.context(() => {
        revealIn('[data-head] > *', { trigger: el, y: 20 })

        const line = el.querySelector<HTMLElement>('[data-route]')
        if (line) {
          gsap.fromTo(
            line,
            { [axis === 'x' ? 'scaleX' : 'scaleY']: 0 },
            {
              [axis === 'x' ? 'scaleX' : 'scaleY']: 1,
              duration: 1.5,
              ease: 'power2.inOut',
              scrollTrigger: { trigger: el, start: 'top 72%', once: true },
            },
          )
        }

        gsap.from('[data-stop]', {
          opacity: 0,
          y: 14,
          duration: 0.6,
          stagger: 0.14,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 70%', once: true },
        })
        gsap.from('[data-node]', {
          scale: 0,
          duration: 0.5,
          stagger: 0.14,
          ease: 'back.out(2.4)',
          scrollTrigger: { trigger: el, start: 'top 70%', once: true },
        })
      }, el)
      return () => ctx.revert()
    }

    mm.add(MQ.desktop, build('x'))
    mm.add(MQ.mobile, build('y'))
    return () => mm.revert()
  }, [])

  return (
    <section ref={root} id="tijek" className="scroll-mt-20 py-20 md:py-32">
      <div className="mx-auto w-full px-5 md:px-10 lg:px-16 xl:px-24">
        <div data-head className="max-w-[52ch]">
          {/* Nadnaslov nosi broj i naziv iz navigacije, ne ponovljeni naslov. */}
          <p className="readout">02 / {c.nav.items[0].label}</p>
          <h2 className="panel-heading mt-4 text-[clamp(2rem,5vw,3.6rem)]">{c.steps.heading}</h2>
          <p className="mt-5 text-[1.0625rem] leading-[1.62] text-read-2">{c.steps.lead}</p>
        </div>

        <div className="relative mt-14 md:mt-20">
          {/* Ruta */}
          <div
            data-route
            className="absolute top-[7px] left-[7px] hidden h-px w-[calc(100%-14px)] origin-left bg-edge-2 md:block"
            aria-hidden="true"
          />
          <div
            data-route
            className="absolute top-[7px] left-[7px] h-[calc(100%-14px)] w-px origin-top bg-edge-2 md:hidden"
            aria-hidden="true"
          />

          <ol className="grid gap-9 md:grid-cols-5 md:gap-6">
            {c.steps.items.map((s, i) => (
              <li key={i} data-stop className="relative pl-9 md:pl-0">
                <span
                  data-node
                  className={`absolute top-0 left-0 block h-[15px] w-[15px] rounded-full md:relative ${
                    s.yours
                      ? 'bg-[#c10f1b] shadow-[0_0_16px_-2px_#ff2f3d]'
                      : 'border-2 border-edge-2 bg-[#0e1012]'
                  }`}
                  aria-hidden="true"
                />
                <p className="readout mt-0 md:mt-5">
                  {String(i + 1).padStart(2, '0')}
                  <span className={s.yours ? 'ml-2 text-[#e0202d]' : 'ml-2 text-read-3'}>
                    {s.yours ? c.steps.yours : c.steps.ours}
                  </span>
                </p>
                <h3 className="mt-2.5 text-[1.0625rem] leading-[1.3] font-semibold text-white md:text-[1.125rem]">
                  {s.title}
                </h3>
                {s.body && <p className="mt-2 text-[0.9375rem] leading-[1.55] text-read-2">{s.body}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
