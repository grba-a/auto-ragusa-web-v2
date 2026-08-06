import type { MetadataRoute } from 'next'
import { baseUrl } from '@/lib/site'

/**
 * Indeksiranje se pušta samo kad je produkcija na vlastitoj domeni. Tako
 * `*.vercel.app` pregled nikad ne konkurira pravoj stranici, a kad se
 * auto-ragusa.hr spoji, ništa se ne mijenja u kodu.
 */
export default function robots(): MetadataRoute.Robots {
  const url = baseUrl()
  const isProd = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production'
  const ownDomain = !url.includes('.vercel.app')
  const allowed = isProd && ownDomain

  return {
    rules: allowed ? { userAgent: '*', allow: '/' } : { userAgent: '*', disallow: '/' },
    sitemap: allowed ? `${url}/sitemap.xml` : undefined,
    host: allowed ? url : undefined,
  }
}
