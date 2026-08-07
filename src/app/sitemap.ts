import type { MetadataRoute } from 'next'
import { baseUrl } from '@/lib/site'

/** Jedna stranica, jedan jezik. Bez hreflang alternativa. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = baseUrl()
  return [{ url: `${url}/`, changeFrequency: 'monthly', priority: 1 }]
}
