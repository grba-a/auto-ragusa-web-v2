'use client'

import { useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap, MQ, bulbCheck } from '@/lib/gsap'
import { media } from '@/lib/media'
import { site } from '@/lib/site'
import { Dial } from './Dial'
import { Telltale } from './Telltale'
import { ButtonLink } from './ui/Button'
import type { SiteContent } from '@/content/types'

/*
  Prvi viewport JE ploča, ne fotografija s tekstom preko.

  Potpisni trenutak: provjera žarulja. Na učitavanju se svih šest lampica upali
  odjednom, drže trenutak, pa se ugase — točno kao kad okreneš ključ. Svaki
  vozač je to vidio tisuću puta i nitko to nije stavio na web. Lampice nisu
  ukras: svaka je sidro na svoju uslugu.
*/

export function Hero({ c }: { c: SiteContent }) {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const mm = gsap.matchMedia()

    const build = (mobile: boolean) => () => {
      const ctx = gsap.context(() => {
        const lamps = gsap.utils.toArray<HTMLElement>('[data-lamp]')
        gsap.set(lamps, { opacity: 0.5 })

        const tl = gsap.timeline({ delay: 0.12 })

        // Naslov: redak po redak, ispod maske.
        tl.from('[data-line] > span', {
          yPercent: 108,
          duration: 1.0,
          ease: 'expo.out',
          stagger: 0.09,
        })
          .from('[data-lead]', { y: 14, opacity: 0, duration: 0.75, ease: 'expo.out' }, '-=0.6')
          .from('[data-cta] > *', { y: 12, opacity: 0, duration: 0.6, stagger: 0.07, ease: 'expo.out' }, '-=0.45')
          .from('[data-corner]', { opacity: 0, duration: 0.6 }, '-=0.5')

        // Provjera žarulja kreće kad je naslov gotov, ne prije.
        if (lamps.length) tl.add(bulbCheck(lamps, [], 0), mobile ? '-=0.2' : '-=0.35')
      }, el)
      return () => ctx.revert()
    }

    mm.add(MQ.desktop, build(false))
    mm.add(MQ.mobile, build(true))
    return () => mm.revert()
  }, [])

  return (
    <section
      ref={root}
      id="vrh"
      className="binnacle relative flex min-h-[100svh] flex-col overflow-hidden pt-24 pb-9 md:pt-28 md:pb-12"
    >
      {/* Fasada kao vrlo tiha podloga: dokaz mjesta, ne slika preko koje se piše. */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src={media.fasada}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-[0.11]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(115%_85%_at_50%_38%,transparent_0%,#0e1012_72%)]" />
      </div>

      <div className="mx-auto flex w-full max-w-[86rem] flex-1 flex-col justify-between px-5 md:px-10">
        <div className="grid flex-1 items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.28fr)] md:gap-14">
          {/* Brojčanik */}
          <div className="order-2 flex justify-center md:order-1 md:justify-start">
            <Dial c={c} />
          </div>

          {/* Poruka */}
          <div className="order-1 md:order-2">
            {/*
              Prvi redak je prigušen, drugi bijel. Rečenica time nosi težinu
              na "vi", što je i cijela ponuda: auto radi svoje, vi svoje.
            */}
            <h1 className="panel-heading text-[clamp(2.05rem,4.5vw,3.9rem)] text-balance">
              {c.hero.headline.map((line, i) => (
                <span key={i} data-line className="block overflow-hidden pb-[0.08em]">
                  <span className={`block ${i === 0 ? 'text-read-2' : 'text-white'}`}>{line}</span>
                </span>
              ))}
            </h1>

            <p
              data-lead
              className="mt-6 max-w-[46ch] text-[1.0625rem] leading-[1.62] text-read-2 md:mt-7 md:text-[1.125rem]"
            >
              {c.hero.lead}
            </p>

            <div data-cta className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
              <ButtonLink href="#termin" variant="signal">
                {c.hero.ctaPrimary}
              </ButtonLink>
              <ButtonLink href={site.phone.href} variant="ghost">
                {c.hero.ctaSecondary}
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Red lampica. Svaka je sidro na svoju uslugu. */}
        <div className="mt-10 md:mt-12">
          <div className="rule-h mb-4" />
          <div className="flex items-center justify-between gap-3">
            <span className="readout hidden shrink-0 sm:block">{c.hero.selfTest}</span>
            <ul className="flex flex-1 items-center justify-between gap-1 sm:justify-end sm:gap-6 md:gap-9">
              {c.lamps.items.map((l) => (
                <li key={l.id}>
                  <a
                    href="#usluge"
                    data-lamp
                    className="group flex flex-col items-center gap-2 text-amber transition-colors duration-200 hover:text-amber-hot"
                    title={l.title}
                  >
                    <Telltale id={l.id} size={28} className="lit" />
                    <span className="readout hidden text-[0.625rem] text-read-3 transition-colors group-hover:text-read-2 lg:block">
                      {l.title}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Očitanje u kutu: gdje smo, bez da traži pažnju. */}
      <p data-corner className="readout absolute top-24 right-5 hidden md:right-10 md:block">
        {c.hero.dialCaption}
      </p>
    </section>
  )
}
