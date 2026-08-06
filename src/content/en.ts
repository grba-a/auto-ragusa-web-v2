import type { SiteContent } from './types'

export const en: SiteContent = {
  meta: {
    title: 'Auto Ragusa | Authorised Peugeot and Citroën service, Dubrovnik',
    description:
      'Authorised Peugeot and Citroën service in Dubrovnik. All makes serviced, diagnostics, auto electrics, tyres and roadworthiness test preparation. We collect your car and return it to your address.',
  },

  nav: {
    items: [
      { href: '#tijek', label: 'How it works' },
      { href: '#usluge', label: 'Services' },
      { href: '#radionica', label: 'Workshop' },
      { href: '#kontakt', label: 'Contact' },
    ],
    cta: 'Book a slot',
    menu: 'Open menu',
    close: 'Close menu',
    skip: 'Skip to content',
  },

  hero: {
    headline: ['Your car goes in.', 'You go to work.'],
    lead: 'We collect the car from your address, leave you a replacement, start work only once you approve the quote, and bring it back to your door.',
    ctaPrimary: 'Book a slot',
    ctaSecondary: 'Call +385 20 418 509',
    dialLabel: 'Working day',
    dialCaption: 'Gruž, Ćira Carića 1',
    selfTest: 'Bulb check',
    scroll: 'More',
  },

  open: {
    now: 'Open',
    closed: 'Closed',
    until: 'until',
    opensAt: 'opens at',
    opensOn: 'opens',
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    heading: 'Opening hours',
  },

  trip: {
    heading: 'Trip computer',
    readouts: [
      { value: '0', unit: 'km', label: 'How far you drive to the workshop' },
      { value: '1', unit: 'call', label: 'Everything you have to do' },
      { value: '4.7', unit: '★', label: '125 ratings on Google' },
      { value: '2019', label: 'Working in Gruž since' },
    ],
    note: 'A courtesy vehicle is left with you whenever the job takes a full day.',
  },

  steps: {
    heading: 'How it works',
    lead: 'Five steps. You are in two, and both are short.',
    yours: 'You',
    ours: 'Us',
    items: [
      { title: 'Get in touch', body: 'Phone or form. Tell us what the car is doing.', yours: true },
      {
        title: 'We collect the car',
        body: 'From your address. Need the car all day? We leave you a replacement.',
        yours: false,
      },
      {
        title: 'Diagnostics and quote',
        body: 'You see the findings and the price before we touch anything.',
        yours: false,
      },
      {
        title: 'Work in an authorised workshop',
        body: 'Original parts, entry in the service book, warranty kept intact.',
        yours: false,
      },
      { title: 'We return it to your door', body: 'With the invoice and a list of what was done.', yours: true },
    ],
  },

  lamps: {
    heading: 'What is lit',
    lead: 'A car reports a fault the only way it knows how. Here is what sits behind each lamp, and who handles it here.',
    symptomLabel: 'In the car',
    items: [
      {
        id: 'dijagnostika',
        title: 'Diagnostics',
        symptom: 'The engine lamp came on and you do not know why',
        body: 'First we find out why it is lit, then we tell you the price. No guessing, no replacing parts on a hunch.',
        items: ['Fault code reading', 'Testing under load', 'Findings in writing'],
      },
      {
        id: 'mehanika',
        title: 'Mechanics and engine',
        symptom: 'An odd noise, a loss of power, a service is due',
        body: 'From the small annual check to serious engine work, on every make.',
        items: ['Oil and filters', 'Belts and chains', 'Clutches', 'Cylinder heads'],
      },
      {
        id: 'elektrika',
        title: 'Auto electrics',
        symptom: 'The car will not start, lights flicker, the battery drops',
        body: 'Fault finding across the wiring and vehicle electronics, from sensors to lighting.',
        items: ['Sensors', 'Alternators', 'Batteries', 'Lighting'],
      },
      {
        id: 'gume',
        title: 'Tyres',
        symptom: 'A tyre lost pressure, the season is changing',
        body: 'Sourcing, fitting and balancing. Your summer set stays with us while the winter set is on the car.',
        items: ['Fitting and balancing', 'Repairs', 'Seasonal changeover', 'Storage'],
      },
      {
        id: 'brzi',
        title: 'Quick service',
        symptom: 'You need the car today, not in three days',
        body: 'Work that does not need a whole day. Booked in the morning, done by the afternoon.',
        items: ['Oil', 'Filters', 'Pads', 'Bulbs'],
      },
      {
        id: 'limarija',
        title: 'Bodywork',
        symptom: 'A dent, a scratch, damage from the car park',
        body: 'Body repairs and the insurance paperwork prepared under the same roof.',
        items: ['Dents and scratches', 'Insurance preparation', 'Spare parts'],
      },
    ],
  },

  errands: {
    heading: 'And the things that are not faults',
    lead: 'The errands people normally take a day off for.',
    items: [
      {
        title: 'Roadworthiness prep',
        body: 'We collect the vehicle, prepare it, take it to the inspection and return it with the registration completed.',
      },
      {
        title: 'Insurance policy',
        body: 'Vehicle insurance arranged in our office. Adriatic, Euroherc and HOK.',
      },
      {
        title: 'Tyre storage',
        body: 'Your second set stays with us until the season turns. No balcony, no basement.',
      },
      {
        title: 'Vehicle sales',
        body: 'Brokering the purchase and sale of used vehicles with a known service history.',
      },
      {
        title: 'Parts and accessories',
        body: 'Original Peugeot and Citroën parts and accessories, with ordering for every other make.',
      },
    ],
  },

  authorized: {
    heading: 'Authorised service',
    body: 'For Peugeot and Citroën we work to factory protocol, with original parts and an entry in the service book. The vehicle warranty stays intact. Every other make is serviced to the same standard.',
    caption: 'The plaque at the entrance, Ćira Carića 1',
    alt: 'An authorised partner plaque with the official Peugeot and Citroën marks at the entrance to Auto Ragusa',
    allMakes: 'And every other make',
    networkLabel: 'In the official networks',
  },

  workshop: {
    heading: 'The workshop',
    body: 'Gruž, by the roundabout. Four lifts, our own diagnostic equipment and a tyre bay under one roof. Running since 2019, continuing the tradition of M&CO Dubrovnik.',
    shots: [
      {
        id: 'boks',
        caption: 'Bay 1',
        alt: 'The Auto Ragusa workshop, a Citroën C3 on lift number one and another vehicle on a lift behind it',
      },
      {
        id: 'plato',
        caption: 'The forecourt',
        alt: 'An elevated view of the Auto Ragusa forecourt full of vehicles, with Peugeot and Citroën flags and Mehanika bay signs',
      },
      {
        id: 'gume',
        caption: 'Tyre bay',
        alt: 'A tyre being fitted in the Auto Ragusa tyre bay',
      },
      {
        id: 'dijagnostika',
        caption: 'Diagnostics',
        alt: 'Computer diagnostics connected to a vehicle with the bonnet open',
      },
    ],
  },

  booking: {
    heading: 'Book a slot',
    lead: 'We reply the same working day. If it is urgent, call.',
    symptomHeading: 'What is happening with the car',
    symptoms: [
      { id: 'lampica', label: 'A warning lamp is on' },
      { id: 'zvuk', label: 'An odd noise or vibration' },
      { id: 'servis', label: 'Routine service' },
      { id: 'gume', label: 'Tyres' },
      { id: 'tehnicki', label: 'Roadworthiness and registration' },
      { id: 'drugo', label: 'Something else' },
    ],
    fields: {
      name: 'Full name',
      phone: 'Phone',
      email: 'Email',
      vehicle: 'Vehicle',
      vehiclePlaceholder: 'Peugeot 208, 2019',
      message: 'Anything else we should know',
      messagePlaceholder: 'When it started, where you hear it, the mileage.',
      pickup: 'Collect the car from my address',
    },
    optional: 'optional',
    submit: 'Send request',
    sending: 'Sending',
    successHeading: 'Received',
    successBody: 'We will get back to you the same working day.',
    errorBody: 'Not sent. Call +385 20 418 509 or try again.',
    retry: 'Try again',
    errors: {
      name: 'Please enter your name.',
      phone: 'Please enter a number we can reach you on.',
      email: 'Please check the email address.',
      symptom: 'Please choose what is happening.',
    },
    privacy: 'We use these details only to arrange the appointment.',
  },

  contact: {
    heading: 'Where we are',
    addressLabel: 'Address',
    phoneLabel: 'Phone',
    mobileLabel: 'Mobile',
    emailLabel: 'Email',
    hoursLabel: 'Opening hours',
    directions: 'Open in maps',
    approach: 'By the Gruž roundabout, entrance on Ćira Carića.',
    mapAlt: 'A schematic map showing Auto Ragusa by the Gruž roundabout in Dubrovnik',
  },

  footer: {
    tagline: 'Authorised Peugeot and Citroën service, Dubrovnik',
    rights: 'All rights reserved.',
    langSwitch: 'Hrvatski',
    langHref: '/',
    credits: 'Photographs: Auto Ragusa',
  },

  seo: {
    services: [
      {
        name: 'Vehicle computer diagnostics',
        description:
          'Fault code reading, testing under load and written findings before any work begins, in Dubrovnik.',
      },
      {
        name: 'Engine repair and servicing',
        description:
          'Routine servicing, oil and filter changes, belts, clutches and cylinder heads, from the annual check to serious engine work.',
      },
      {
        name: 'Auto electrics',
        description:
          'Fault finding on the electrical system, sensors, alternators, batteries, lighting and vehicle electronics.',
      },
      {
        name: 'Tyres',
        description:
          'Sourcing and fitting, balancing, repairs, seasonal changeover and tyre storage in Dubrovnik.',
      },
      {
        name: 'Quick service',
        description: 'Work that does not need a whole day. A car booked in the morning is ready by the afternoon.',
      },
      {
        name: 'Bodywork',
        description: 'Body repairs and preparation of insurance documentation.',
      },
      {
        name: 'Authorised Peugeot and Citroën service',
        description:
          'Servicing to factory protocol, original parts, entry in the service book and the vehicle warranty kept intact.',
      },
      {
        name: 'Roadworthiness test preparation',
        description:
          'Vehicle collection, preparation, the inspection itself, and return of the vehicle with the registration completed.',
      },
      {
        name: 'Insurance policy',
        description: 'Vehicle insurance arranged in the Auto Ragusa office. Adriatic, Euroherc and HOK.',
      },
      {
        name: 'Seasonal tyre storage',
        description: 'Your summer set stays with us while the winter set is on the car, and the other way round.',
      },
      {
        name: 'Vehicle sales',
        description: 'Brokering the purchase and sale of used vehicles with a known service history.',
      },
    ],
  },
}
