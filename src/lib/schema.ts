import { site, baseUrl } from './site'
import type { SiteContent } from '@/content/types'

/**
 * AutoRepair JSON-LD. Ocjena je stvarna i provjerljiva na Googleu, pa smije
 * u aggregateRating; da nije, ne bi je bilo.
 */
export function buildSchema(c: SiteContent, locale: 'hr' | 'en') {
  const url = baseUrl()
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    '@id': `${url}/#organizacija`,
    name: site.name,
    description: c.meta.description,
    url: locale === 'hr' ? url : `${url}/en`,
    telephone: '+385 20 418 509',
    email: site.email,
    foundingDate: String(site.founded),
    priceRange: '$$',
    currenciesAccepted: 'EUR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      postalCode: site.address.postal,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.address.lat,
      longitude: site.address.lon,
    },
    areaServed: [
      { '@type': 'City', name: 'Dubrovnik' },
      { '@type': 'AdministrativeArea', name: site.address.region },
    ],
    openingHoursSpecification: site.hours
      .filter((h) => h.open && h.close)
      .map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${days[h.day]}`,
        opens: h.open,
        closes: h.close,
      })),
    brand: site.authorized.map((b) => ({ '@type': 'Brand', name: b })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: site.rating.score,
      reviewCount: site.rating.count,
      bestRating: 5,
    },
    sameAs: [site.social.facebook, site.social.instagram, site.social.peugeot, site.social.citroen],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: locale === 'hr' ? 'Usluge' : 'Services',
      itemListElement: c.seo.services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, description: s.description, serviceType: s.name },
      })),
    },
  }
}
