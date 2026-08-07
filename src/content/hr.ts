import type { SiteContent } from './types'

export const hr: SiteContent = {
  meta: {
    title: 'Auto Ragusa | Ovlašteni servis Peugeot i Citroën, Dubrovnik',
    description:
      'Ovlašteni serviser Peugeot i Citroën u Dubrovniku. Servis svih marki, dijagnostika, auto elektrika, vulkanizacija i priprema za tehnički. Dolazimo po vozilo i vraćamo ga na vašu adresu.',
  },

  nav: {
    items: [
      { href: '#tijek', label: 'Tijek' },
      { href: '#usluge', label: 'Usluge' },
      { href: '#radionica', label: 'Radionica' },
      { href: '#kontakt', label: 'Kontakt' },
    ],
    cta: 'Zatraži termin',
    menu: 'Otvori izbornik',
    close: 'Zatvori izbornik',
    skip: 'Na sadržaj',
    call: 'Nazovi Auto Ragusu',
  },

  hero: {
    headline: ['Auto ide na servis.', 'Vi idete na posao.'],
    lead: 'Dođemo po vozilo na vašu adresu, ostavimo zamjensko, radimo tek kad odobrite ponudu i vratimo ga pred vrata.',
    ctaPrimary: 'Zatraži termin',
    ctaSecondary: 'Nazovi 020 418 509',
    dialLabel: 'Radni dan',
    dialCaption: 'Gruž, Ćira Carića 1',
    selfTest: 'Provjera žarulja',
    scroll: 'Dalje',
  },

  open: {
    now: 'Otvoreno',
    closed: 'Zatvoreno',
    until: 'do',
    opensAt: 'otvaramo u',
    opensOn: 'otvaramo',
    days: ['Nedjelja', 'Ponedjeljak', 'Utorak', 'Srijeda', 'Četvrtak', 'Petak', 'Subota'],
    daysShort: ['Ned', 'Pon', 'Uto', 'Sri', 'Čet', 'Pet', 'Sub'],
    heading: 'Radno vrijeme',
  },

  trip: {
    heading: 'Putno računalo',
    readouts: [
      { value: '0', unit: 'km', label: 'Koliko vi vozite do servisa' },
      { value: '1', unit: 'poziv', label: 'Sve što trebate napraviti' },
      { value: '4,7', unit: '★', label: '125 ocjena na Googleu' },
      { value: '2019', label: 'Od kada radimo u Gružu' },
    ],
    note: 'Zamjensko vozilo ostavljamo kad posao traje cijeli dan.',
  },

  steps: {
    heading: 'Kako to ide',
    lead: 'Pet koraka. Vi ste u dva, i oba su kratka.',
    yours: 'Vi',
    ours: 'Mi',
    items: [
      { title: 'Javite se', body: 'Telefon ili obrazac. Recite što auto radi.', yours: true },
      {
        title: 'Dolazimo po vozilo',
        body: 'Na vašu adresu. Ako auto trebate cijeli dan, ostavljamo zamjensko.',
        yours: false,
      },
      {
        title: 'Dijagnostika i ponuda',
        body: 'Nalaz i cijenu vidite prije nego što išta diramo.',
        yours: false,
      },
      {
        title: 'Radovi u ovlaštenom servisu',
        body: 'Originalni dijelovi, upis u servisnu knjigu, garancija ostaje netaknuta.',
        yours: false,
      },
      { title: 'Vraćamo vozilo pred vrata', body: 'S računom i popisom onoga što je napravljeno.', yours: true },
    ],
  },

  lamps: {
    heading: 'Što vam gori',
    lead: 'Auto javlja kvar na jedini način koji zna. Evo što stoji iza svake lampice i tko je kod nas rješava.',
    symptomLabel: 'U autu',
    items: [
      {
        id: 'dijagnostika',
        title: 'Dijagnostika',
        symptom: 'Upalila se lampica motora i ne znate zašto',
        body: 'Prvo saznamo zašto gori, pa vam javimo cijenu. Bez pogađanja i bez zamjene dijelova na sreću.',
        items: ['Čitanje grešaka', 'Ispitivanje pod opterećenjem', 'Nalaz u pisanom obliku'],
      },
      {
        id: 'mehanika',
        title: 'Mehanika i motor',
        symptom: 'Čudan zvuk, gubitak snage, servis je dospio',
        body: 'Od male godišnje kontrole do ozbiljnih motorskih radova, na svim markama.',
        items: ['Ulje i filteri', 'Remenje i lančanici', 'Kvačila', 'Glave motora'],
      },
      {
        id: 'elektrika',
        title: 'Auto elektrika',
        symptom: 'Auto ne pali, svjetla trepere, akumulator pada',
        body: 'Traženje kvarova na instalaciji i elektronici vozila, od senzora do rasvjete.',
        items: ['Senzori', 'Alternatori', 'Akumulatori', 'Rasvjeta'],
      },
      {
        id: 'gume',
        title: 'Vulkanizacija',
        symptom: 'Pao tlak u gumi, sezona se mijenja',
        body: 'Nabava, montaža i balansiranje. Ljetni set ostaje kod nas dok su zimske na autu.',
        items: ['Montaža i balansiranje', 'Popravci', 'Sezonska zamjena', 'Skladištenje'],
      },
      {
        id: 'brzi',
        title: 'Brzi servis',
        symptom: 'Treba vam auto danas, ne za tri dana',
        body: 'Radovi koji ne traže cijeli dan. Dogovoren ujutro, gotov do popodne.',
        items: ['Ulje', 'Filteri', 'Pločice', 'Žarulje'],
      },
      {
        id: 'limarija',
        title: 'Limarija',
        symptom: 'Udubljenje, ogrebotina, šteta s parkinga',
        body: 'Limarski radovi i priprema dokumentacije za osiguranje, u istoj kući.',
        items: ['Udubljenja', 'Priprema za osiguranje', 'Rezervni dijelovi'],
      },
    ],
  },

  errands: {
    heading: 'I ono što nije kvar',
    lead: 'Poslovi zbog kojih se inače uzima slobodan dan.',
    items: [
      {
        title: 'Priprema za tehnički',
        body: 'Preuzmemo vozilo, pripremimo ga, odvezemo na pregled i vratimo s obavljenom registracijom.',
      },
      {
        title: 'Polica osiguranja',
        body: 'Ugovaranje police u našem uredu. Adriatic, Euroherc i HOK.',
      },
      {
        title: 'Skladištenje guma',
        body: 'Vaš drugi set stoji kod nas do sezone. Bez balkona i bez podruma.',
      },
      {
        title: 'Prodaja vozila',
        body: 'Posredovanje pri kupnji i prodaji rabljenih vozila s poznatom servisnom poviješću.',
      },
      {
        title: 'Dijelovi i oprema',
        body: 'Originalni rezervni dijelovi i dodatna oprema za Peugeot i Citroën, s narudžbom za ostale marke.',
      },
    ],
  },

  authorized: {
    heading: 'Ovlašteni serviser',
    body: 'Za Peugeot i Citroën radimo po tvorničkom protokolu, s originalnim dijelovima i upisom u servisnu knjigu. Garancija na vozilo ostaje netaknuta. Sve ostale marke servisiramo jednako.',
    caption: 'Ploča na ulazu, Ćira Carića 1',
    alt: 'Ploča ovlaštenog partnera sa službenim znakovima Peugeota i Citroëna na ulazu u Auto Ragusu',
    allMakes: 'I sve ostale marke',
    networkLabel: 'U službenim mrežama',
  },

  workshop: {
    heading: 'Radionica',
    body: 'Gruž, kod rotora. Četiri dizalice, vlastita dijagnostika i vulkanizerska radionica pod istim krovom. Radimo od 2019., na tradiciji M&CO Dubrovnika.',
    shots: [
      {
        id: 'boks',
        caption: 'Boks 1',
        alt: 'Radionica Auto Raguse, Citroën C3 na dizalici broj jedan i drugo vozilo na dizalici u pozadini',
      },
      {
        id: 'plato',
        caption: 'Plato ispred servisa',
        alt: 'Pogled odozgo na plato Auto Raguse pun vozila, sa zastavama Peugeota i Citroëna i natpisima Mehanika',
      },
      {
        id: 'gume',
        caption: 'Vulkanizacija',
        alt: 'Montaža gume u vulkanizerskoj radionici Auto Raguse',
      },
      {
        id: 'dijagnostika',
        caption: 'Dijagnostika',
        alt: 'Računalna dijagnostika priključena na vozilo otvorenog poklopca motora',
      },
    ],
  },

  booking: {
    heading: 'Zatražite termin',
    lead: 'Javljamo se isti radni dan. Ako je hitno, nazovite.',
    symptomHeading: 'Što se događa s autom',
    symptoms: [
      { id: 'lampica', label: 'Upalila se lampica' },
      { id: 'zvuk', label: 'Čudan zvuk ili vibracija' },
      { id: 'servis', label: 'Redovni servis' },
      { id: 'gume', label: 'Gume' },
      { id: 'tehnicki', label: 'Tehnički i registracija' },
      { id: 'drugo', label: 'Nešto drugo' },
    ],
    fields: {
      name: 'Ime i prezime',
      phone: 'Telefon',
      email: 'Email',
      vehicle: 'Vozilo',
      vehiclePlaceholder: 'Peugeot 208, 2019.',
      message: 'Recite nam još nešto',
      messagePlaceholder: 'Kad je počelo, gdje se čuje, koliko ste prešli.',
      pickup: 'Dođite po vozilo na moju adresu',
    },
    optional: 'nije obavezno',
    submit: 'Pošalji zahtjev',
    sending: 'Šaljem',
    successHeading: 'Zaprimljeno',
    successBody: 'Javljamo se isti radni dan.',
    errorBody: 'Nije poslano. Nazovite 020 418 509 ili pokušajte ponovno.',
    retry: 'Pokušaj ponovno',
    errors: {
      name: 'Upišite ime.',
      phone: 'Upišite broj na koji vas možemo dobiti.',
      email: 'Provjerite email adresu.',
      symptom: 'Odaberite što se događa.',
    },
    privacy: 'Podatke koristimo samo za dogovor termina.',
  },

  contact: {
    heading: 'Gdje smo',
    addressLabel: 'Adresa',
    phoneLabel: 'Telefon',
    mobileLabel: 'Mobitel',
    emailLabel: 'Email',
    hoursLabel: 'Radno vrijeme',
    directions: 'Otvori u kartama',
    approach: 'Kod gruškog rotora, ulaz s Ćira Carića.',
    mapAlt: 'Shematska karta s položajem Auto Raguse kod gruškog rotora u Dubrovniku',
  },

  footer: {
    tagline: 'Ovlašteni serviser Peugeot i Citroën, Dubrovnik',
    rights: 'Sva prava zadržana.',
    credits: 'Fotografije: Auto Ragusa',
    navHeading: 'Stranica',
    contactHeading: 'Kontakt',
  },

  seo: {
    services: [
      {
        name: 'Računalna dijagnostika vozila',
        description:
          'Čitanje grešaka, ispitivanje pod opterećenjem i pisani nalaz prije bilo kakvog zahvata, u Dubrovniku.',
      },
      {
        name: 'Popravci i servis motora',
        description:
          'Redovni servisi, zamjena ulja i filtera, remenje, kvačila i glave motora, od male godišnje kontrole do ozbiljnih motorskih radova.',
      },
      {
        name: 'Auto elektrika',
        description:
          'Traženje kvarova na električnoj instalaciji, senzori, alternatori, akumulatori, rasvjeta i elektronika vozila.',
      },
      {
        name: 'Vulkanizacija',
        description:
          'Nabava i montaža guma, balansiranje, popravci, sezonska zamjena i skladištenje guma u Dubrovniku.',
      },
      {
        name: 'Brzi servis',
        description: 'Radovi koji ne traže cijeli dan. Vozilo dogovoreno ujutro gotovo je do popodneva.',
      },
      {
        name: 'Limarija',
        description: 'Limarski radovi i priprema dokumentacije za osiguranje.',
      },
      {
        name: 'Ovlašteni servis Peugeot i Citroën',
        description:
          'Servis po tvorničkom protokolu, originalni dijelovi, upis u servisnu knjigu i priznata garancija na vozilo.',
      },
      {
        name: 'Priprema za tehnički pregled',
        description:
          'Preuzimanje vozila, priprema, odvoz na tehnički pregled i povrat vozila s uredno obavljenom registracijom.',
      },
      {
        name: 'Polica osiguranja',
        description: 'Ugovaranje police osiguranja vozila u uredu Auto Raguse. Adriatic, Euroherc i HOK.',
      },
      {
        name: 'Sezonsko skladištenje guma',
        description: 'Ljetni set guma ostaje kod nas dok su zimske na vozilu, i obratno.',
      },
      {
        name: 'Prodaja vozila',
        description: 'Posredovanje pri kupnji i prodaji rabljenih vozila, uz poznatu servisnu povijest.',
      },
    ],
  },
}
