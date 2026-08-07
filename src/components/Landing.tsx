import { Nav } from './Nav'
import { Hero } from './Hero'
import { Trip } from './Trip'
import { Steps } from './Steps'
import { Lamps } from './Lamps'
import { Errands } from './Errands'
import { Authorized } from './Authorized'
import { Workshop } from './Workshop'
import { Booking } from './Booking'
import { Contact } from './Contact'
import { Footer } from './Footer'
import { CallFab } from './CallFab'
import { JsonLd } from './JsonLd'
import type { SiteContent } from '@/content/types'

/**
 * Osam sekcija, osam različitih rasporeda.
 *
 * Ponovljena struktura je ono što stranicu čini predloškom, prije nego paleta:
 * jedan recept izveden devet puta čita se kao generirano, koliko god boje bile
 * dobre. Zato ovdje nijedna sekcija ne ponavlja strukturu druge: puni
 * brojčanik, tanka traka očitanja,
 * ruta s točkama, panel s kazaljkom, gusta dvostupčana lista, fotografija s
 * tekstom u margini, forma i karta. Ako ikad dvije počnu izgledati isto,
 * jednu treba prepraviti, ne obje malo dotjerati.
 */
export function Landing({ c }: { c: SiteContent }) {
  return (
    <>
      <JsonLd c={c} />
      <Nav c={c} />
      <main>
        <Hero c={c} />
        <Trip c={c} />
        <Steps c={c} />
        <Lamps c={c} />
        <Errands c={c} />
        <Authorized c={c} />
        <Workshop c={c} />
        <Booking c={c} />
        <Contact c={c} />
      </main>
      <Footer c={c} />
      <CallFab c={c} />
    </>
  )
}
