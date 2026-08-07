import { buildSchema } from '@/lib/schema'
import type { SiteContent } from '@/content/types'

export function JsonLd({ c }: { c: SiteContent }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchema(c)) }}
    />
  )
}
