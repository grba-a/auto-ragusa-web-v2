import Image from 'next/image'
import Link from 'next/link'
import { media } from '@/lib/media'
import { site } from '@/lib/site'
import type { SiteContent } from '@/content/types'

export function Footer({ c }: { c: SiteContent }) {
  return (
    <footer className="border-t border-edge bg-[#0b0d0f] py-10">
      <div className="mx-auto flex w-full max-w-[86rem] flex-col gap-8 px-5 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <Image src={media.logo} alt={site.name} width={64} height={24} className="h-6 w-auto opacity-80" />
          <p className="mt-4 max-w-[36ch] text-[0.875rem] leading-[1.5] text-read-2">{c.footer.tagline}</p>
        </div>

        <div className="flex flex-col gap-3 md:items-end">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="readout text-read-2 transition-colors hover:text-read"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="readout text-read-2 transition-colors hover:text-read"
              >
                Instagram
              </a>
            </li>
            <li>
              <Link href={c.footer.langHref} className="readout text-read-2 transition-colors hover:text-read">
                {c.footer.langSwitch}
              </Link>
            </li>
          </ul>
          <p className="readout text-read-3">
            {new Date().getFullYear()} {site.name}. {c.footer.rights} {c.footer.credits}
          </p>
        </div>
      </div>
    </footer>
  )
}
