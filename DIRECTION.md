# Smjer v2 — "KONTROLNA PLOČA"

Seed key `ba960938` · assigned index 3 · mode persuade · scope direction

## Zašto ovaj svijet

Posjetitelj dolazi na ovu stranicu **jer mu se upalila lampica**. Jedino sučelje koje je
već gledao tisuću sati je vlastita kontrolna ploča. Stranica je izgrađena tim jezikom:
instrument-crna, ISO signalne lampice koje svaki vozač prepoznaje, lukovi brojila,
brojke s brojača kilometara, jantar za pažnju i crveno za stop.

Svaka usluga Auto Raguse ima svoju stvarnu lampicu na ploči — motor, elektrika, gume,
kočnice, ulje, temperatura, tehnički. To nije dekoracija, to je informacijska
arhitektura izvedena iz proizvoda.

Odbija oba defaulta: (a) tamni hero s autom na dizalici + tri ikone + narančasti akcent,
(b) editorial-krem s velikim serifom i mono oznakama.

## Svijet

- **Podloga:** instrument-crna `#0e1012`, vinjeta kao udubljenje instrument ploče.
- **Ploha:** `#16191c` s 1px svijetlim gornjim rubom — brid plastičnog okvira.
- **Osvjetljenje:** crvena `#c10f1b` (stop, kritično, CTA) · jantar `#f0a020` (pažnja) ·
  hladno bijela `#dfe6ea` (normalno očitanje) · ledeno plava `#5fc8ff` **točno jednom**
  (dugo svjetlo → trenutak ovlaštenog partnera).
- **Pravilo:** nikad više od dvije upaljene boje u jednom viewportu. Prave ploče su
  uglavnom tamne i tihe.
- **Tipografija:** Archivo (varijabilna, wdth+wght) nosi sve strukturno i display —
  industrijski grotesk s tabularnim brojkama koji u širokom rezu čita kao brojčanik.
  Spline Sans Mono za tehnička očitanja. Oba `latin-ext`.
- **Materijal:** kazaljke, lukovi s crticama, brojač kilometara koji se otkotrlja,
  SVG lampice u ISO 2575 gramatici, jedan dijagonalni odsjaj stakla ploče.

## Prvi viewport

Cijeli ekran je instrument ploča, ne fotografija s tekstom preko.
Veliki luk lijevo nije okretaj motora nego **radni dan** — skala 08 do 16, kazaljka na
stvarnom trenutnom satu, luk crven iza 16. Uživo. Odgovara na "jesu li sad otvoreni"
onako kako auto odgovara na "jesam li u crvenom" — bez čitanja.
Dolje red signalnih lampica. Primarni CTA je jedina lampica koja ostaje upaljena.

## Tri potpisna trenutka

1. **Provjera žarulja pri paljenju.** Na učitavanju sve se lampice upale odjednom,
   drže ~700 ms, pa se ugase. Točno kao pravi self-test pri kontakt-ključu. Svaki vozač
   je to vidio. Nitko to nije stavio na web.
2. **Kazaljka prati scroll.** Usluge su brojilo: kazaljka putuje kroz popis, lampica
   usluge u viewportu se pali. Kazaljka prebaci pa se smiri — prave kazaljke prebace.
3. **Birač simptoma u formi.** Umjesto padajućeg izbornika s nazivima usluga, posjetitelj
   pritisne lampicu koja mu gori u autu. Najkorisnija stvar koju možeš ponuditi
   uspaničenom vozaču, i koncept i konverzija su isti predmet.

## Osam sekcija, osam različitih struktura

Pad v1 je bio jedan recept devet puta. Ovdje nijedna sekcija ne ponavlja raspored druge.

1. Ploča — puni viewport, radijalno + red lampica
2. Putno računalo — tanka horizontalna traka, tri brojčana očitanja
3. Panel lampica — okomit popis s tračnicom kazaljke lijevo
4. Pločica ovlaštenog partnera — jedna centrirana fotografija, ledeno plavo, malo teksta
5. Radionica — fotografije od ruba do ruba, natpis u margini
6. Forma — mreža simptoma pa polja
7. Kontakt — shematska karta, ogroman broj telefona, mali živi brojčanik
8. Podnožje — tanko, mehaničko

## Iskren rizik

Ikonografija ploče može skliznuti u "gamer HUD" ili u igračku. Čuvar je suzdržanost i
pravilo dvije boje. Fotografije moraju biti stvarne i mirne da drže stranicu u
dubrovačkoj radionici, a ne u videoigri.
