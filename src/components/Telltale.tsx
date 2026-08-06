import type { LampId } from '@/content/types'

/**
 * Signalne lampice u gramatici ISO 2575, iscrtane kao pune plohe.
 *
 * Prave lampice su osvijetljene plohe iza maske, ne linijski crtež — puna
 * ploha bolje čita na 20px i podnosi glow bez da se raspadne. Sve rade s
 * currentColor pa `lit` klasa jednom definicijom pali bilo koju boju.
 *
 * Mjera za svaki simbol je ista: prepozna li ga vozač u pola sekunde, bez
 * natpisa. Sve što se mora objasniti ovdje ne radi svoj posao.
 */

export type TelltaleId = LampId | 'beam'

function Motor() {
  // Blok motora u profilu: stepenasti obris, zaobljeni poklopac desno,
  // munja unutra. Jedan zatvoreni potez, bez preklapanja — svako dodatno
  // stepenište pretvori simbol u mrlju.
  return (
    <>
      <path d="M7 6H14V9H17.5V6.8H19.5V10.4H20.6A2.6 2.6 0 0 1 20.6 15.6H19.5V18H14V20H8V17.6H4.5V14H2V10H4.5V6Z" />
      {/* Munja: kvar javlja elektronika, ne zvuk. */}
      <path d="M12.4 8.6h3.4l-2.4 3.4h2.4l-5.0 5.2 1.3-3.9h-2.0z" fill="#0e1012" />
    </>
  )
}

function Servis() {
  // Ključ pod kutom, s otvorenom čeljusti.
  return (
    <path d="M16.1 2.4a5.8 5.8 0 0 0-5.2 8.4l-8.0 8.0a1.9 1.9 0 0 0 0 2.7 1.9 1.9 0 0 0 2.7 0l8.0-8.0a5.8 5.8 0 0 0 7.2-7.6l-3.0 3.0-2.7-.7-.7-2.7 3.0-3.0a5.8 5.8 0 0 0-1.3-.1z" />
  )
}

function Akumulator() {
  // Kućište s dvije istaknute stezaljke i znakovima polova.
  return (
    <>
      <path d="M5.4 4.9h3.2v2.6H5.4zM15.4 4.9h3.2v2.6h-3.2z" />
      <path d="M2.4 7.9h19.2v11.6H2.4z" />
      <path d="M5.4 12.7h4.4v1.7H5.4z" fill="#0e1012" />
      <path d="M14.2 12.7h4.4v1.7h-4.4zM15.5 11.4h1.7v4.4h-1.7z" fill="#0e1012" />
    </>
  )
}

function Guma() {
  // Presjek gume: debeli bokovi, ravan vrh, ispuhan valovit donji rub.
  return (
    <>
      <path d="M2.8 5.6h18.4v2.6h-3.3v7.0h3.3l1.9 4.4c-2.2-1.1-4.0-1.7-5.9-1.7H6.8c-1.9 0-3.7.6-5.9 1.7l1.9-4.4h3.3v-7.0H2.8z" />
      <path d="M11.1 8.4h1.8v5.0h-1.8zM11.1 14.8h1.8v1.9h-1.8z" fill="#0e1012" />
    </>
  )
}

function Ulje() {
  // Kanta za ulje: tijelo dolje lijevo, izljev gore desno, kapljica pada
  // slobodno desno od izljeva da se plohe nigdje ne dodiruju.
  return (
    <>
      <path d="M1.8 12.4h9.6v4.0a2.3 2.3 0 0 1-2.3 2.3H4.1a2.3 2.3 0 0 1-2.3-2.3z" />
      <path d="M11.4 12.4L19.4 6.6L21.0 8.7L13.0 14.0Z" />
      <path d="M21.4 16.4a2.4 2.4 0 0 1-4.8 0c0-1.6 2.4-4.3 2.4-4.3s2.4 2.7 2.4 4.3z" />
    </>
  )
}

function Limarija() {
  // Vozilo u bočnom profilu. Otvorena vrata odozgo su prvo bila logičniji
  // izbor, ali se na 24px raspadnu u zvjezdicu; silueta auta se prepozna
  // odmah, a limarija i jest posao na karoseriji.
  return (
    <>
      <path d="M1.8 13.4L5.3 8.5a2.4 2.4 0 0 1 1.9-1.0h9.6a2.4 2.4 0 0 1 1.9 1.0l3.5 4.9v3.9h-2.4a2.8 2.8 0 0 0-5.6 0h-2.4a2.8 2.8 0 0 0-5.6 0H1.8z" />
      <circle cx="6.4" cy="17.3" r="2.5" />
      <circle cx="17.6" cy="17.3" r="2.5" />
    </>
  )
}

function Dugo() {
  // Dugo svjetlo: reflektor s ravnim zrakama.
  return (
    <>
      <path d="M2.8 4.4a7.6 7.6 0 0 1 0 15.2z" />
      <path d="M12.2 5.4h9.0v1.8h-9.0zM12.2 9.2h9.0v1.8h-9.0zM12.2 13.0h9.0v1.8h-9.0zM12.2 16.8h9.0v1.8h-9.0z" />
    </>
  )
}

const SHAPES: Record<TelltaleId, () => React.JSX.Element> = {
  dijagnostika: Motor,
  mehanika: Servis,
  elektrika: Akumulator,
  gume: Guma,
  brzi: Ulje,
  limarija: Limarija,
  beam: Dugo,
}

export function Telltale({
  id,
  className = '',
  size = 24,
}: {
  id: TelltaleId
  className?: string
  size?: number
}) {
  const Shape = SHAPES[id]
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <Shape />
    </svg>
  )
}
