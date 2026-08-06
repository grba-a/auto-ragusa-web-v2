# Auto Ragusa — v2

Redizajn `auto-ragusa.hr`. Ovlašteni serviser Peugeot i Citroën, Gruž, Dubrovnik.

```bash
npm install
npm run dev      # http://localhost:3600
```

Next.js 16 (App Router) · Tailwind v4 · GSAP + ScrollTrigger · Lenis.

## Što je ovo i zašto

Druga verzija koncepta. Raniji smjer je stranicu gradio kao servisni dokument;
**metafora papira je napuštena i ne vraća se ni u kojem obliku.**

U fokusu su auto i radionica. Koncept je **kontrolna ploča**. Posjetitelj
dolazi na ovu stranicu jer mu je upalila lampica, a kontrolna ploča je jedino
sučelje koje je već gledao tisuću sati.

Cijelo obrazloženje, potpisni trenuci i iskren rizik: [DIRECTION.md](DIRECTION.md).
Pravila sustava: [DESIGN.md](DESIGN.md). Činjenice o klijentu: [PRODUCT.md](PRODUCT.md).

## Struktura

```
src/
├── app/(hr)/          /      hrvatski
├── app/(en)/en/       /en    engleski
├── app/api/termin/    obrazac
├── components/        jedna komponenta po sekciji + Telltale, Dial, ui/Button
├── content/           hr.ts i en.ts, u paru kroz types.ts
├── lib/               site.ts (činjenice) · gsap.ts · media.ts · schema.ts
└── assets/raw|img/    originali i gradirani .webp
```

Dvije rute, jedna po jeziku. Bez podstranica — sve stane na jednu stranicu i
svaka bi podstranica bila razrjeđivanje.

`src/lib/site.ts` je jedini izvor istine za telefon, adresu i satnicu. Ništa u
komponentama ne smije nositi te podatke kao literal.

## Naredbe

| Naredba | Što radi |
|---|---|
| `npm run dev` | razvojni server na 3600 |
| `npm run build` | produkcijski build |
| `npm run media` | gradira fotografije iz `raw/` u `img/` |
| `npm run shots` | vizualna provjera, `--reduced`, `--url /en` |

## Dodavanje fotografije

1. Original (netaknut) u `src/assets/raw/`
2. Red u `SHOTS` u `scripts/media.mjs` — naziv, širina, `NEUTRAL` ili `COOL`
3. `npm run media`
4. Slot u `src/lib/media.ts`
5. Natpis i `alt` u `hr.ts` i `en.ts`

Gradiraj uvijek iz `raw/`. Grade iz već izvezenog `.webp` se slaže sam na sebe
i cijeli set posivi.

## Deploy

Vercel, bez `vercel.json`. Next se prepoznaje sam.

`robots.ts` pušta indeksiranje tek kad je `VERCEL_ENV=production` **i** domena
nije `*.vercel.app`. Kad se `auto-ragusa.hr` spoji, ništa se ne mijenja u kodu.

## Materijal i odluke koje nedostaju

1. **Vektorski logo** (`.svg`, `.ai` ili `.eps`). Sada je PNG od 600 px.
2. **Pločica ovlaštenog partnera u boljoj rezoluciji.** Postojeća je 700 px, na
   granici. Znakovi marki se ne smiju precrtavati kao vektori.
3. **Mail pristup za obrazac.** `RESEND_API_KEY` i `TODO` u
   `src/app/api/termin/route.ts`. Do tada zahtjev ide u log funkcije, a forma
   se prema posjetitelju ponaša ispravno.
4. **Potvrda koordinata ulaza.** `site.address.lat/lon` su približna točka s
   OpenStreetMapa.
5. **Odluka o cijenama.** Nigdje nema cjenika jer nema potvrđenih cijena i
   nisu izmišljene.
6. **Odluka o recenzijama.** Na stranici je samo skupna ocjena 4,7 iz 125
   ocjena, provjerljiva na Googleu. Pojedinačne recenzije nisu citirane.
7. **Nove fotografije.** Najviše nedostaju: zaposlenik koji ulazi u klijentov
   auto na ulici (to je glavna prodajna poluga i nema kadar), zamjensko vozilo
   s njihovim oznakama, ruke na motoru s otvorenim poklopcem, i tim ispred
   zgrade. Vodoravno, po danu, bez blica i bez portretnog načina.

## Zamke

- **`svgOrigin`, ne `transform-origin`.** Na SVG elementu GSAP računa vlastito
  ishodište; s CSS-om kazaljka odleti izvan brojčanika.
- **`hidden` se ne slaže na gumb.** Bazna klasa gumba nosi `inline-flex`, oba
  su u display sloju i pobjeđuje redoslijed u CSS-u, ne u atributu. Sakrivaj
  omotačem.
- **Provjera se radi lokalnim Playwrightom** (`npm run shots`), ne screenshotom
  iz preglednika u panelu. Panel pod scrollom snimi praznu podlogu iako je DOM
  ispravan.
- **Ako `npm install` padne s `Invalid Version:`**, obriši `package-lock.json`
  **pa** instaliraj s `--cache` u drugi direktorij, tim redoslijedom.
