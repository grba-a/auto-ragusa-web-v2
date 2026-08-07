/**
 * Jedno sučelje drži hrvatski i engleski u paru. Ako string postoji u jednom
 * jeziku a nedostaje u drugom, TypeScript to sruši prije nego što itko vidi
 * praznu sekciju.
 */

export type LampId = 'dijagnostika' | 'mehanika' | 'elektrika' | 'gume' | 'brzi' | 'limarija'

export interface Lamp {
  id: LampId
  /** Naziv usluge. */
  title: string
  /** Što posjetitelj vidi ili čuje u autu prije nego što nas nazove. */
  symptom: string
  /** Što radimo. Jedna rečenica. */
  body: string
  /** Kratki popis, u tehničkom rezu. */
  items: string[]
}

export interface Step {
  title: string
  body?: string
  /** true = posjetitelj nešto radi; false = mi radimo. */
  yours: boolean
}

export interface Readout {
  value: string
  unit?: string
  label: string
}

export interface Errand {
  title: string
  body: string
}

export interface SiteContent {
  meta: { title: string; description: string }

  nav: {
    items: { href: string; label: string }[]
    cta: string
    menu: string
    close: string
    skip: string
    /** Pristupačan naziv plutajućeg gumba za poziv. */
    call: string
  }

  hero: {
    /** Dvije linije, svaka svoj redak. */
    headline: [string, string]
    lead: string
    ctaPrimary: string
    ctaSecondary: string
    dialLabel: string
    dialCaption: string
    /** Traka lampica ispod naslova. */
    selfTest: string
    scroll: string
  }

  open: {
    now: string
    closed: string
    until: string
    opensAt: string
    opensOn: string
    days: string[]
    daysShort: string[]
    heading: string
  }

  trip: {
    heading: string
    readouts: Readout[]
    note: string
  }

  steps: {
    heading: string
    lead: string
    yours: string
    ours: string
    items: Step[]
  }

  lamps: {
    heading: string
    lead: string
    symptomLabel: string
    items: Lamp[]
  }

  errands: {
    heading: string
    lead: string
    items: Errand[]
  }

  authorized: {
    heading: string
    body: string
    caption: string
    alt: string
    allMakes: string
    networkLabel: string
  }

  workshop: {
    heading: string
    body: string
    shots: { id: string; caption: string; alt: string }[]
  }

  booking: {
    heading: string
    lead: string
    symptomHeading: string
    symptoms: { id: string; label: string }[]
    fields: {
      name: string
      phone: string
      email: string
      vehicle: string
      vehiclePlaceholder: string
      message: string
      messagePlaceholder: string
      pickup: string
    }
    optional: string
    submit: string
    sending: string
    successHeading: string
    successBody: string
    errorBody: string
    retry: string
    errors: { name: string; phone: string; email: string; symptom: string }
    privacy: string
  }

  contact: {
    heading: string
    addressLabel: string
    phoneLabel: string
    mobileLabel: string
    emailLabel: string
    hoursLabel: string
    directions: string
    approach: string
    mapAlt: string
  }

  footer: {
    tagline: string
    rights: string
    credits: string
    navHeading: string
    contactHeading: string
  }

  /** Nikad na ekranu. Ide samo u JSON-LD. */
  seo: { services: { name: string; description: string }[] }
}
