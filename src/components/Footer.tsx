import Image from 'next/image'
import { media } from '@/lib/media'
import { site } from '@/lib/site'
import type { SiteContent } from '@/content/types'

/*
  Podnožje nosi samo ono što posjetitelj traži nakon što je već pročitao
  stranicu: kamo dalje i kako ih dobiti.

  Nema CTA gumba jer je odluka pala prije, nema popisa usluga jer ga panel
  lampica već nosi u punom obliku, i nema radnog vremena jer sekcija Kontakt
  ima cijelu tablicu. Ponovljen podatak ovdje je samo šum.
*/
const SOCIALS = [
  {
    key: 'facebook' as const,
    name: 'Facebook',
    path: 'M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.91h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94z',
  },
  {
    key: 'instagram' as const,
    name: 'Instagram',
    path: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.26.07 1.64.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.26.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zm0 3.18A6.66 6.66 0 1 0 18.66 12 6.66 6.66 0 0 0 12 5.34zm0 10.98A4.32 4.32 0 1 1 16.32 12 4.32 4.32 0 0 1 12 16.32zm8.48-11.24a1.56 1.56 0 1 1-1.56-1.56 1.56 1.56 0 0 1 1.56 1.56z',
  },
]

export function Footer({ c }: { c: SiteContent }) {
  return (
    <footer id="podnozje" className="border-t border-edge bg-[#0b0d0f]">
      {/* Tri jednaka stupca: lijevo, sredina, desno — isto poravnanje kao donja traka. */}
      <div className="mx-auto grid w-full gap-10 px-5 py-14 md:grid-cols-3 md:gap-12 md:px-10 lg:px-16 xl:px-24">
        <div>
          <Image src={media.logo} alt={site.name} width={64} height={24} className="h-6 w-auto opacity-80" />
          <p className="mt-4 max-w-[32ch] text-[0.9375rem] leading-[1.5] text-read-2">{c.footer.tagline}</p>
          {/* Ikone, ne nazivi. Prebacivanje jezika je preseljeno u traku. */}
          <ul className="mt-5 flex items-center gap-3">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a
                  href={site.social[s.key]}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="flex h-10 w-10 items-center justify-center border border-edge bg-[#111417] text-read-2 transition-colors duration-200 hover:border-edge-2 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-labelledby="fn-nav" className="md:text-center">
          <h2 id="fn-nav" className="readout mb-4 text-read-3">
            {c.footer.navHeading}
          </h2>
          <ul className="space-y-2.5">
            {c.nav.items.map((i) => (
              <li key={i.href}>
                <a
                  href={i.href}
                  className="readout text-read-2 transition-colors duration-200 hover:text-white"
                >
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:text-right">
          <h2 className="readout mb-4 text-read-3">{c.footer.contactHeading}</h2>
          <address className="space-y-3 not-italic">
            <a
              href={site.phone.href}
              className="dial-type block text-[1.5rem] leading-none text-white transition-colors hover:text-[#ff2f3d]"
            >
              {site.phone.label}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="block text-[0.9375rem] text-read-2 transition-colors hover:text-white"
            >
              {site.email}
            </a>
            <p className="text-[0.9375rem] leading-[1.5] text-read-2">
              {site.address.street}, {site.address.postal} {site.address.city}
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-edge">
        {/* Dodatni razmak dolje: plutajući gumb inače sjedne na copyright. */}
        <div className="mx-auto w-full px-5 pt-6 pb-24 md:px-10 md:py-5 lg:px-16 xl:px-24">
          {/*
            Tri dijela u istoj mreži, pa srednji stvarno sjedi u sredini
            stranice. S `justify-between` bi se pomaknuo čim se lijevi i desni
            tekst razlikuju po duljini, a na hrvatskom i engleskom se razlikuju.
          */}
          <div className="flex items-baseline justify-between gap-4 md:grid md:grid-cols-3">
            <p className="readout text-read-3">
              {new Date().getFullYear()} {site.name}.
            </p>
            <p className="readout text-right text-read-3 md:text-center">{c.footer.rights}</p>
            {/* Na mobitelu treći podatak izlazi; dva stanu u red, tri se lome. */}
            <p className="readout hidden text-read-3 md:block md:text-right">{c.footer.credits}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
