import { Archivo, Spline_Sans_Mono } from 'next/font/google'

/**
 * Dvije obitelji, kao na pravoj kontrolnoj ploči — jedna nosi sve.
 *
 * Archivo je varijabilan po širini (62–125%). Uski rez nosi natpise sekcija,
 * široki rez nosi brojke na brojčaniku; to je isti font koji se rasteže kao
 * što se rasteže tisak na instrument ploči. Tabularne znamenke su ozbiljne,
 * što ovdje nije kozmetika nego uvjet: satnica i brojevi ne smiju poskakivati.
 *
 * latin-ext je obavezan na oba (č ć š ž đ leže u U+0100-02BA). Provjereno.
 */
export const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  display: 'swap',
})

/** Tehnička očitanja: satnica, brojevi, kratke oznake u sučelju. */
export const mono = Spline_Sans_Mono({
  variable: '--font-mono',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
})

export const fontClass = `${archivo.variable} ${mono.variable}`
