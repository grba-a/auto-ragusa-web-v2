/**
 * Jedini izvor istine za činjenice. Ništa u komponentama ne smije nositi
 * telefon, adresu ili satnicu kao literal — sve dolazi odavde.
 */
export const site = {
  name: 'Auto Ragusa',
  founded: 2019,
  predecessor: 'M&CO Dubrovnik',

  phone: { label: '020 418 509', href: 'tel:+38520418509' },
  mobile: { label: '099 4418 509', href: 'tel:+385994418509' },
  email: 'info@auto-ragusa.hr',

  address: {
    street: 'Ćira Carića 1',
    postal: '20000',
    city: 'Dubrovnik',
    country: 'HR',
    region: 'Dubrovačko-neretvanska županija',
    // Približna točka na Ćira Carića iz OpenStreetMapa. Klijent treba potvrditi ulaz.
    lat: 42.6592,
    lon: 18.0768,
    maps: 'https://maps.google.com/?q=Auto+Ragusa,+%C4%86ira+Cari%C4%87a+1,+20000+Dubrovnik',
  },

  /** Europe/Zagreb. 0 = nedjelja. */
  hours: [
    { day: 0, open: null, close: null },
    { day: 1, open: '08:00', close: '16:00' },
    { day: 2, open: '08:00', close: '16:00' },
    { day: 3, open: '08:00', close: '16:00' },
    { day: 4, open: '08:00', close: '16:00' },
    { day: 5, open: '08:00', close: '16:00' },
    { day: 6, open: '08:00', close: '13:00' },
  ] as const,

  social: {
    facebook: 'https://www.facebook.com/autoragusa/',
    instagram: 'https://www.instagram.com/auto_ragusa/',
    peugeot: 'https://auto-ragusa.peugeot.hr/',
    citroen: 'https://www.citroenmreza.hr/auto-ragusa/',
  },

  authorized: ['Peugeot', 'Citroën'],
  insurers: ['Adriatic', 'Euroherc', 'HOK'],

  /** Doslovno s natpisa na zgradi u Gružu. */
  signage: [
    'Mehanika',
    'Dijagnostika',
    'Auto elektrika',
    'Vulkanizacija',
    'Limarija',
    'Rezervni dijelovi',
    'Dodatna oprema',
    'Postprodaja',
  ],

  /**
   * Google Business, očitano 06.08.2026. Jedini broj na stranici koji tvrdi
   * kvalitetu, i jedini koji je netko izvan tvrtke potvrdio.
   */
  rating: { score: 4.7, count: 125, href: 'https://maps.app.goo.gl/' },
} as const

export type OpenState =
  | { open: true; closesAt: string }
  | { open: false; opensAt: string | null; opensDay: number | null }

/** Radi u Europe/Zagreb bez obzira gdje je posjetitelj ili build server. */
export function openState(now: Date = new Date()): OpenState {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Zagreb',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
  const parts = fmt.formatToParts(now)
  const wd = parts.find((p) => p.type === 'weekday')?.value ?? 'Sun'
  const hh = Number(parts.find((p) => p.type === 'hour')?.value ?? '0')
  const mm = Number(parts.find((p) => p.type === 'minute')?.value ?? '0')
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(wd)
  const mins = hh * 60 + mm

  const toMin = (s: string) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3, 5))
  const today = site.hours[day]

  if (today?.open && today.close) {
    const o = toMin(today.open)
    const c = toMin(today.close)
    if (mins >= o && mins < c) return { open: true, closesAt: today.close }
    if (mins < o) return { open: false, opensAt: today.open, opensDay: day }
  }

  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7
    const h = site.hours[d]
    if (h?.open) return { open: false, opensAt: h.open, opensDay: d }
  }
  return { open: false, opensAt: null, opensDay: null }
}

/**
 * Trenutni sat kao decimala, za kazaljku na brojčaniku radnog dana.
 * Vraća null nedjeljom — kazaljka tada leži na nuli.
 */
export function clockPosition(now: Date = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Zagreb',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
  const parts = fmt.formatToParts(now)
  const wd = parts.find((p) => p.type === 'weekday')?.value ?? 'Sun'
  const hh = Number(parts.find((p) => p.type === 'hour')?.value ?? '0')
  const mm = Number(parts.find((p) => p.type === 'minute')?.value ?? '0')
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(wd)
  return { day, hour: hh + mm / 60 }
}

export function baseUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  if (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return 'https://auto-ragusa.hr'
}
