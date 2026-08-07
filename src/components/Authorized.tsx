'use client'

import { useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap, MQ, imageReveal } from '@/lib/gsap'
import { media } from '@/lib/media'
import { site } from '@/lib/site'
import { Telltale } from './Telltale'
import type { SiteContent } from '@/content/types'

/*
  Jedini trenutak na stranici na kojem gori ledeno plavo.

  Dugo svjetlo je jedina plava lampica na pravoj ploči i pali se kad vidiš
  dalje nego inače. Ovdje označava jedinu tvrdnju koju konkurencija u gradu ne
  može ponoviti: ovlašteni serviser za Peugeot i Citroën. Znakovi marki dolaze
  isključivo s fotografije njihove ploče na ulazu, jer je to jedini način na
  koji ti logotipi smiju biti na ovoj stranici.
*/
export function Authorized({ c }: { c: SiteContent }) {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const mm = gsap.matchMedia()

    const build = () => {
      const ctx = gsap.context(() => {
        const fig = el.querySelector<HTMLElement>('[data-plaque]')
        if (fig) imageReveal(fig, el, 4)

        gsap.from('[data-bit]', {
          y: 18,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 76%', once: true },
        })

        // Dugo svjetlo se pali jednom, s malim kašnjenjem, i ostaje.
        gsap.fromTo(
          '[data-beam]',
          { opacity: 0.1 },
          {
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            delay: 0.35,
            scrollTrigger: { trigger: el, start: 'top 68%', once: true },
          },
        )
      }, el)
      return () => ctx.revert()
    }

    mm.add(MQ.desktop, build)
    mm.add(MQ.mobile, build)
    return () => mm.revert()
  }, [])

  return (
    <section ref={root} className="border-y border-edge py-20 md:py-32">
      <div className="mx-auto grid w-full items-center gap-12 px-5 md:grid-cols-2 md:gap-20 md:px-10 lg:px-16 xl:px-24">
        <div>
          <p data-beam className="mb-6 inline-flex items-center gap-3 text-beam">
            <Telltale id="beam" size={30} className="lit" />
            <span className="readout text-beam">{c.authorized.networkLabel}</span>
          </p>
          <h2 data-bit className="panel-heading text-[clamp(2rem,5vw,3.4rem)]">{c.authorized.heading}</h2>
          <p data-bit className="mt-6 max-w-[48ch] text-[1.0625rem] leading-[1.65] text-read-2">
            {c.authorized.body}
          </p>

          <ul data-bit className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <li>
              <a
                href={site.social.peugeot}
                className="readout text-read-2 underline-offset-4 transition-colors hover:text-read hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                Peugeot
              </a>
            </li>
            <li>
              <a
                href={site.social.citroen}
                className="readout text-read-2 underline-offset-4 transition-colors hover:text-read hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                Citroën
              </a>
            </li>
            <li className="readout text-read-3">{c.authorized.allMakes}</li>
          </ul>
        </div>

        {/*
          Pločica je predmet na ploči, ne pozadina. Ograničena širina je drži
          na mjeri natpisa kakav i jest; puna širina bi od bijele table
          napravila treći izvor svjetla u kadru.
        */}
        <figure data-plaque className="relative mx-auto w-full max-w-[26rem] md:mx-0 md:justify-self-end">
          <div className="relative aspect-[5/3] overflow-hidden border border-edge-2">
            <Image
              src={media.plocica}
              alt={c.authorized.alt}
              fill
              sizes="(min-width: 768px) 26rem, 92vw"
              className="object-cover"
            />
          </div>
          <figcaption className="readout mt-3">{c.authorized.caption}</figcaption>
        </figure>
      </div>
    </section>
  )
}
