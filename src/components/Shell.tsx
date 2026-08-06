import type { ReactNode } from 'react'
import { fontClass } from '@/lib/fonts'
import { SmoothScroll } from './SmoothScroll'

/**
 * Ugovor smjera mora preživjeti produkcijski build, pa ide kroz
 * dangerouslySetInnerHTML. JSX komentar `{/* … *\/}` React nikad ne emitira u
 * HTML, pa bi ugovor postojao samo u izvoru i nitko ga ne bi mogao provjeriti
 * na gotovoj stranici.
 */
const CONTRACT = `<!--
THESIS: Posjetitelj dolazi jer mu gori lampica; stranica je izgrađena jezikom
kontrolne ploče koju već zna napamet. Odbija tamni hero s autom na dizalici i
tri ikone, i odbija editorial-krem inverziju.
OWN-WORLD: instrument-crna #0e1012 s udubljenom vinjetom, podignute plohe s
jednim svijetlim bridom, ISO signalne lampice kao pune plohe, crvena samo za
stop i primarnu radnju, ledeno plava točno jednom. Archivo varijabilne širine
nosi brojčanik i natpise, Spline Sans Mono tehnička očitanja.
STORY: auto mu javlja kvar, ovdje vidi tko ga rješava i da ga ne mora nikamo
voziti; javi se i ostane na poslu.
FIRST VIEWPORT: puni ekran je ploča. Lijevo brojčanik radnog dana s kazaljkom
na stvarnom satu, desno naslov u dva retka i vodeći tekst, ispod red od šest
lampica koje odrade provjeru žarulja, primarna radnja crvena.
FORM: kontrolna ploča, kandidat 3 vlastite liste, seed ba960938.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`

export function Shell({ lang, children }: { lang: 'hr' | 'en'; children: ReactNode }) {
  return (
    <html lang={lang} className={fontClass}>
      <body>
        <div hidden dangerouslySetInnerHTML={{ __html: CONTRACT }} />
        <SmoothScroll />
        {children}
      </body>
    </html>
  )
}
