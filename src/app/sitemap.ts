import type { MetadataRoute } from 'next'
import { baseUrl } from '@/lib/site'
import { languageAlternates } from '@/lib/routes'

export default function sitemap(): MetadataRoute.Sitemap {
  const url = baseUrl()
  const alternates = {
    languages: Object.fromEntries(
      Object.entries(languageAlternates).map(([k, v]) => [k, `${url}${v === '/' ? '' : v}`]),
    ),
  }
  return [
    { url: `${url}/`, changeFrequency: 'monthly', priority: 1, alternates },
    { url: `${url}/en`, changeFrequency: 'monthly', priority: 0.8, alternates },
  ]
}
