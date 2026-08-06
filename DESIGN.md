# Dizajn sustav — Auto Ragusa v2

Zapisano iz izgrađene stranice, ne iz namjere. Ako se kod i ovaj dokument
raziđu, kod je istina i dokument se ispravlja.

Smjer i razlozi su u [DIRECTION.md](DIRECTION.md). Ovdje su pravila.

---

## 1. Podloga i plohe

| Token | Vrijednost | Gdje |
|---|---|---|
| `panel` | `#0e1012` | podloga cijele stranice, `html` i `body` |
| `panel-2` | `#121518` | sredina vinjete na `binnacle` |
| `bezel` | `#16191c` | dno podignute plohe |
| `bezel-2` | `#1c2126` | vrh podignute plohe |
| `edge` | `#262c32` | sve tanke linije, obrubi sekcija |
| `edge-2` | `#343c44` | naglašena linija, crtice skale |

Tamne sekcije se izmjenjuju: `#0e1012` (osnovna) i `#0b0d0f` (uvučena, za
Putno računalo, „I ono što nije kvar" i Termin). Razlika je namjerno jedva
vidljiva; sekcije se odvajaju linijom `border-edge`, ne kontrastom.

**`binnacle`** je udubljenje ploče: radijalni gradijent svjetliji prema 34%
visine. Koristi se samo na heroju.

**`bezel`** je podignuta ploha: gradijent odozgo prema dolje, 1px obrub, i
`inset 0 1px 0 rgba(255,255,255,.06)` kao svijetli gornji brid. Bez tog brida
ploha izgleda kao obična kartica.

**`recess`** je utisnuto polje s obrnutim bridom. Koristi se samo za
shematsku kartu.

**Radijus je 0 posvuda.** Jedina zaobljenja na stranici su okrugle točke
koraka, brojčanik i kotači u simbolu auta.

## 2. Osvjetljenje

| Token | Vrijednost | Znači | Gdje |
|---|---|---|---|
| `signal` | `#c10f1b` | primarna radnja | pozadina glavnog gumba |
| `signal-hot` | `#ff2f3d` | stop, položaj | kazaljka, točke „vi" u tijeku, oznaka na karti |
| `amber` | `#f0a020` | pažnja | signalne lampice, odabrani simptom, „zatvoreno" |
| `beam` | `#5fc8ff` | dugo svjetlo | **točno jednom**, na pločici ovlaštenog partnera |
| `go` | `#4ec27a` | potvrda | samo poruka nakon slanja obrasca |

**Tri pravila boje, po važnosti:**

1. **Najviše dvije upaljene boje u jednom viewportu.** Prave kontrolne ploče
   su uglavnom tamne. Ako sve gori, ništa ne znači. Hero ima jantar i crvenu;
   panel usluga jantar i crvenu; obrazac jantar i crvenu. Nigdje tri.
2. **Ledeno plava se pali jednom na cijeloj stranici.** Dugo svjetlo je jedina
   plava lampica u autu i pali se kad vidiš dalje nego inače. Ovdje označava
   jedinu tvrdnju koju konkurencija u gradu ne može ponoviti. Druga plava bilo
   gdje ubija prvu.
3. **Crvena je stop ili radnja, nikad ukras.** Provjera: `npm run shots`
   ispisuje `crvena na` i tamo smiju biti samo `A`, `SPAN`, `BUTTON`.

**Glow** ide kroz `lit` (`drop-shadow` na `currentColor`, dvoslojno). Ne kroz
`box-shadow`, jer simbol nije pravokutnik.

## 3. Tipografija

Dvije obitelji. Kontrolna ploča koristi jedan tisak, pa i stranica.

**Archivo**, varijabilna po širini 62–125%, `latin` + `latin-ext`.

| Klasa | Širina | Rez | Uporaba |
|---|---|---|---|
| `dial-type` | 118% | 700 | brojke na brojčaniku, očitanja putnog računala, broj telefona |
| `panel-heading` | 84% | 700, verzal | svi naslovi sekcija i `h1` |

**Spline Sans Mono**, `latin` + `latin-ext`, kroz klasu `readout`: 11px,
`letter-spacing .14em`, verzal, `tabular-nums`, boja `read-3`. Nosi nadnaslove,
natpise fotografija, satnicu i sve brojeve u kontekstu.

Tekst se čita u Archivu normalne širine, `read-2` (`#99a3ab`), 15–17px,
`line-height` 1.55–1.65.

`latin-ext` je obavezan na oba fonta. Bez njega nema č, ć, š, ž, đ.

**Nadnaslov nikad ne ponavlja naslov.** `02 / TIJEK` iznad `KAKO TO IDE`, ne
`02 / KAKO TO IDE`.

## 4. Struktura

Deset sekcija, deset različitih rasporeda. **Ovo je najvažnije pravilo u
dokumentu.** Stranicu u predložak pretvara ponovljena struktura, ne paleta:
jedan recept izveden devet puta čita se kao generirano i kad su boje dobre.

| # | Sekcija | Raspored |
|---|---|---|
| — | Ploča | puni viewport, brojčanik lijevo, poruka desno, red lampica dolje |
| — | Putno računalo | tanka traka, četiri brojčana očitanja, bez okvira |
| 02 | Tijek | vodoravna ruta s pet točaka, tekst ispod svake |
| 03 | Usluge | ljepljiva tračnica s kazaljkom lijevo, redovi desno |
| 04 | Ono što nije kvar | gusta dvostupčana lista, bez ikona |
| — | Ovlašteni | dva stupca, ledeno plavo, jedna omeđena fotografija |
| 05 | Radionica | fotografija od ruba do ruba, natpis u margini, pa tri manje |
| 06 | Termin | mreža simptoma pa polja s podcrtom |
| 07 | Kontakt | ogroman broj, tablica satnice, shematska karta |
| — | Podnožje | jedan red |

Ako dvije sekcije ikad počnu izgledati isto, jednu treba prepraviti iz temelja,
ne obje malo dotjerati.

**Blok bez ikona ostaje bez ikona.** „I ono što nije kvar" nema simbole zato
što ti poslovi nemaju lampicu. Kad bi ih dobio, lampice iznad prestaju nešto
značiti.

## 5. Gibanje

Sve prolazi kroz `gsap.matchMedia()` s dva upita (`MQ.desktop`, `MQ.mobile`),
oba s `prefers-reduced-motion: no-preference`. Pri smanjenom gibanju se
**nijedan tween ne izgradi**; elementi ostaju u završnom stanju iz CSS-a,
kazaljka stoji na stvarnom satu, sve lampice gore. Lenis se u tom slučaju
nikad ne instancira.

**Tri potpisna trenutka:**

1. **Provjera žarulja** (`bulbCheck`). Sve lampice se upale odjednom u 90 ms,
   drže 620 ms, pa se ugase nasumičnim redom na 50% neprozirnosti. Ne pale se
   u nizu — prava ploča ih pali sve zajedno.
2. **Zamah kazaljke** (`needleSweep`). Do kraja skale pa pad na stvarni sat, s
   prebačajem preko `needle` easinga. **`svgOrigin` je obavezan**; na SVG-u
   GSAP ignorira CSS `transform-origin` i kazaljka odleti izvan brojčanika.
3. **Birač simptoma.** Prvo polje obrasca nije izbornik usluga nego pitanje
   koje posjetitelj već ima u glavi.

**Brojevi se kotrljaju samo ako su mjera.** Godina 2019 se ne kotrlja, jer
brojač usput pokaže 1998, a to je netočna tvrdnja o tvrtki na ekranu. Mjeru
prepoznajemo po tome što ima jedinicu.

Lenis vozi scroll, GSAP-ov ticker vozi Lenisa, `ScrollTrigger.update()` visi
na Lenisovom scroll eventu. Sidra idu kroz `lenis.scrollTo`, ne native skokom.

## 6. Fotografije

Samo klijentov materijal. Grade je u `scripts/media.mjs`: spuštena ekspozicija,
hladne sjene, vinjeta koja rub kadra spaja s podlogom, fino zrno protiv
bandinga u tamnom. **Gradiraj uvijek iz `src/assets/raw/`**, nikad iz već
izvezenog `.webp`, inače se grade slaže sam na sebe i set posivi.

Znakovi Peugeota i Citroëna postoje samo kao fotografija njihove ploče na
ulazu. Ne crtaju se kao vektori, ni pod kojim uvjetima.

Bijeli kadrovi (pločica) traže jaču korekciju od ostalih; bez nje postanu
najsvjetliji predmet na stranici i pojedu ledeno plavi trenutak.

## 7. Provjera

`npm run shots` snima dvanaest visina na 1440 i 390 i ispisuje mjerenja koja
se ne procjenjuju okom. Prihvatljivo stanje:

- `horizontalScroll: false` na oba viewporta
- `stuckHidden: nema` — elementi zaglavljeni na `opacity: 0` su najčešći
  promašaj `gsap.from`
- `emDashes: 0`
- `slomljene slike: nema`
- `crvena na` sadrži samo `A`, `SPAN`, `BUTTON`
- `konzola: čisto`

Varijante: `--reduced`, `--url /en`. Skrola se kroz `window.__lenis`, ne kroz
`window.scrollTo`; native skok otkine Lenisa od ScrollTriggera pa polovica
sekcija ostane u ulaznom stanju i snimka pokaže prazninu koje na ekranu nema.
