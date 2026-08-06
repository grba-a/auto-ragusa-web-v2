import fasada from '@/assets/img/ar-fasada.webp'
import ulaz from '@/assets/img/ar-ulaz.webp'
import boks from '@/assets/img/ar-boks.webp'
import plato from '@/assets/img/ar-plato.webp'
import plocica from '@/assets/img/ar-plocica.webp'
import gume from '@/assets/img/ar-gume.webp'
import dijagnostika from '@/assets/img/ar-dijagnostika.webp'
import motor from '@/assets/img/ar-motor.webp'
import marke from '@/assets/img/ar-marke.webp'
import logo from '@/assets/img/logo-light.webp'

/**
 * Slotovi za fotografije. Uvoze se kao moduli, ne iz public/, pa next/image
 * dobiva stvarne dimenzije i generira blur placeholder sam.
 */
export const media = {
  fasada,
  ulaz,
  boks,
  plato,
  plocica,
  gume,
  dijagnostika,
  motor,
  marke,
  logo,
} as const

export type MediaId = keyof typeof media
