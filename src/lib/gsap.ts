import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * Sve animacije prolaze kroz gsap.matchMedia() s ova tri upita. Ništa se ne
 * pokreće izvan njih, pa `prefers-reduced-motion: reduce` znači da se doslovno
 * nijedan tween ne izgradi — elementi ostaju u završnom stanju iz CSS-a.
 */
export const MQ = {
  desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
} as const

/** Kazaljka koja prebaci pa se smiri. Prave kazaljke prebace. */
gsap.registerEase('needle', (p) => {
  const c = 1.7
  return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2)
})

export { gsap, ScrollTrigger }

/* ── Ulazak u kadar ───────────────────────────────────────────────── */

export function revealIn(
  targets: gsap.TweenTarget,
  opts: { trigger: Element; stagger?: number; y?: number; delay?: number } = {} as never,
) {
  const { trigger, stagger = 0.055, y = 18, delay = 0 } = opts
  return gsap.from(targets, {
    y,
    opacity: 0,
    duration: 0.8,
    delay,
    stagger,
    ease: 'expo.out',
    scrollTrigger: { trigger, start: 'top 84%', once: true },
  })
}

/**
 * Fotografija se otvara odozdo, kao da svjetlo pređe preko nje, i pritom se
 * blago pomiče u dubinu. Dvije stvari, jedan tween po svojstvu.
 */
export function imageReveal(el: Element, trigger: Element, parallax = 6) {
  const tl = gsap.timeline({ scrollTrigger: { trigger, start: 'top 80%', once: true } })
  tl.from(el, {
    clipPath: 'inset(0% 0% 100% 0%)',
    duration: 1.15,
    ease: 'expo.out',
  }).from(el.querySelector('img'), { scale: 1.12, duration: 1.4, ease: 'expo.out' }, 0)

  gsap.fromTo(
    el.querySelector('img'),
    { yPercent: -parallax },
    {
      yPercent: parallax,
      ease: 'none',
      scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
    },
  )
}

/* ── Provjera žarulja ─────────────────────────────────────────────── */

/**
 * Potpisni trenutak. Okreneš ključ i sve lampice se upale odjednom, drže
 * trenutak, pa se ugase — osim onih koje stvarno nešto znače.
 *
 * `keep` je popis indeksa koji ostaju upaljeni nakon testa.
 */
export function bulbCheck(lamps: Element[], keep: number[] = [], delay = 0.35) {
  const tl = gsap.timeline({ delay })

  tl.set(lamps, { opacity: 0 })
    // Sve odjednom. Prava ploča ih ne pali u nizu.
    .to(lamps, { opacity: 1, duration: 0.09, ease: 'none' })
    .to(lamps, { opacity: 1, duration: 0.62 })
    // Gase se s malim razmakom, kao da svaka ima svoj relej.
    .to(
      lamps.filter((_, i) => !keep.includes(i)),
      { opacity: 0.5, duration: 0.3, stagger: { each: 0.035, from: 'random' }, ease: 'power2.in' },
    )

  return tl
}

/* ── Brojčanik ────────────────────────────────────────────────────── */

/**
 * Sweep pri paljenju: kazaljka ode do kraja skale pa padne na stvarnu
 * vrijednost.
 *
 * `svgOrigin` je ovdje obavezan. Na SVG elementu GSAP ignorira CSS
 * transform-origin i računa vlastito ishodište; bez ovoga se kazaljka zavrti
 * oko točke 0,0 i odleti izvan brojčanika.
 */
export function needleSweep(
  el: Element,
  min: number,
  max: number,
  target: number,
  origin: string,
  delay = 0.2,
) {
  return gsap
    .timeline({ delay })
    .set(el, { rotate: min, svgOrigin: origin })
    .to(el, { rotate: max, duration: 0.85, ease: 'power2.inOut' })
    .to(el, { rotate: target, duration: 1.1, ease: 'needle' }, '+=0.1')
}

/** Kazaljka odmah na kut, bez animacije (smanjeno gibanje). */
export function needleAt(el: Element, angle: number, origin: string) {
  gsap.set(el, { rotate: angle, svgOrigin: origin })
}

/* ── Brojač kilometara ────────────────────────────────────────────── */

/**
 * Brojka se otkotrlja do vrijednosti. `decimals` drži zarez na mjestu jer
 * 4,7 ne smije skakati na 4,70 pa natrag.
 */
export function odometer(el: Element, to: number, opts: { decimals?: number; trigger: Element }) {
  const { decimals = 0, trigger } = opts
  const state = { v: 0 }
  const locale = decimals > 0 ? 'hr-HR' : 'en-US'
  return gsap.to(state, {
    v: to,
    duration: 1.6,
    ease: 'expo.out',
    scrollTrigger: { trigger, start: 'top 88%', once: true },
    onUpdate() {
      el.textContent = state.v.toLocaleString(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: false,
      })
    },
  })
}

/* ── Crtanje SVG poteza bez DrawSVG ───────────────────────────────── */

export function drawPaths(paths: SVGPathElement[], opts: { trigger: Element; stagger?: number }) {
  paths.forEach((p) => {
    const len = p.getTotalLength()
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
  })
  return gsap.to(paths, {
    strokeDashoffset: 0,
    duration: 0.9,
    ease: 'power2.out',
    stagger: opts.stagger ?? 0.12,
    scrollTrigger: { trigger: opts.trigger, start: 'top 82%', once: true },
  })
}
