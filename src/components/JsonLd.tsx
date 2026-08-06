import { buildSchema } from '@/lib/schema'
import type { SiteContent } from '@/content/types'

export function JsonLd({ c, locale }: { c: SiteContent; locale: 'hr' | 'en' }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchema(c, locale)) }}
    />
  )
}
