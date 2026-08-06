'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap, needleSweep, needleAt, MQ } from '@/lib/gsap'
import { site, openState, clockPosition, type OpenState } from '@/lib/site'
import type { SiteContent } from '@/content/types'

/*
  Brojčanik radnog dana.

  Skala nije okretaj motora nego sat: 7 do 19, raspoređeno preko 270 stupnjeva,
  isto kao okretomjer. Kazaljka stoji na stvarnom trenutnom vremenu u
  Europe/Zagreb, a osjenčani luk je današnje radno vrijeme. Posjetitelj odgovor
  na "jesu li sad otvoreni" dobiva položajem kazaljke, prije nego što pročita
  ijednu riječ, isto kao što u autu vidi da je u crvenom.
*/

const H0 = 7
const H1 = 19
const A0 = -135
const A1 = 135
const R = 148
const ORIGIN = '200 200'

const angleFor = (h: number) => A0 + ((h - H0) / (H1 - H0)) * (A1 - A0)

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)] as const
}

function arcPath(cx: number, cy: number, r: number, from: number, to: number) {
  const [x0, y0] = polar(cx, cy, r, from)
  const [x1, y1] = polar(cx, cy, r, to)
  const large = to - from > 180 ? 1 : 0
  return `M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1}`
}

const toHour = (s: string) => Number(s.slice(0, 2)) + Number(s.slice(3, 5)) / 60

export function Dial({ c }: { c: SiteContent }) {
  const root = useRef<HTMLDivElement>(null)
  const needleRef = useRef<SVGGElement>(null)
  const [state, setState] = useState<OpenState | null>(null)
  const [pos, setPos] = useState<{ day: number; hour: number } | null>(null)

  useEffect(() => {
    const tick = () => {
      setState(openState())
      setPos(clockPosition())
    }
    tick()
    const id = window.setInterval(tick, 60_000)
    return () => window.clearInterval(id)
  }, [])

  // Sweep pri paljenju: kazaljka ode do kraja skale pa padne na stvarni sat.
  useEffect(() => {
    if (!pos || !needleRef.current) return
    const el = needleRef.current
    const target = angleFor(Math.min(Math.max(pos.hour, H0), H1))

    const mm = gsap.matchMedia()
    const build = () => {
      needleSweep(el, A0, A1, target, ORIGIN, 0.25)
      return () => needleAt(el, target, ORIGIN)
    }
    mm.add(MQ.desktop, build)
    mm.add(MQ.mobile, build)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      needleAt(el, target, ORIGIN)
    }
    return () => mm.revert()
  }, [pos])

  const today = pos ? site.hours[pos.day] : null
  const bandFrom = today?.open ? angleFor(toHour(today.open)) : null
  const bandTo = today?.close ? angleFor(toHour(today.close)) : null

  const hours: number[] = []
  for (let h = H0; h <= H1; h++) hours.push(h)

  const stateLabel = !state
    ? ''
    : state.open
      ? `${c.open.now} ${c.open.until} ${state.closesAt}`
      : state.opensAt
        ? `${c.open.closed} · ${c.open.opensAt} ${state.opensAt}`
        : c.open.closed

  return (
    <div ref={root} className="relative w-full max-w-[26rem]">
      <svg viewBox="0 0 400 400" className="w-full" role="img" aria-label={`${c.hero.dialLabel}. ${stateLabel}`}>
        {/* Udubljenje brojčanika */}
        <defs>
          <radialGradient id="face" cx="50%" cy="42%" r="66%">
            <stop offset="0%" stopColor="#191d21" />
            <stop offset="72%" stopColor="#111417" />
            <stop offset="100%" stopColor="#0a0c0e" />
          </radialGradient>
          <linearGradient id="ring" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#59636d" />
            <stop offset="48%" stopColor="#1a1e22" />
            <stop offset="100%" stopColor="#3a434b" />
          </linearGradient>
          {/* Kazaljka gori; glow ide kroz filter da ne košta layout. */}
          <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="200" cy="200" r="192" fill="url(#ring)" />
        <circle cx="200" cy="200" r="183" fill="url(#face)" />
        <circle cx="200" cy="200" r="183" fill="none" stroke="#080a0b" strokeWidth="2" />

        {/* Današnje radno vrijeme kao osjenčani luk. Tiskano, ne upaljeno. */}
        {bandFrom !== null && bandTo !== null && (
          <path
            d={arcPath(200, 200, R, bandFrom, bandTo)}
            fill="none"
            stroke="#39424a"
            strokeWidth="14"
            strokeLinecap="butt"
          />
        )}

        {/* Skala */}
        {hours.map((h) => {
          const a = angleFor(h)
          const major = h % 2 === 0
          const [x0, y0] = polar(200, 200, major ? 128 : 136, a)
          const [x1, y1] = polar(200, 200, 158, a)
          return (
            <line
              key={h}
              x1={x0}
              y1={y0}
              x2={x1}
              y2={y1}
              stroke={major ? '#79848d' : '#3d454c'}
              strokeWidth={major ? 3 : 2}
            />
          )
        })}
        {/* Polusatne crtice */}
        {hours.slice(0, -1).map((h) => {
          const a = angleFor(h + 0.5)
          const [x0, y0] = polar(200, 200, 146, a)
          const [x1, y1] = polar(200, 200, 158, a)
          return <line key={`m${h}`} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#2c343a" strokeWidth="1.5" />
        })}

        {/* Brojke */}
        {hours
          .filter((h) => h % 2 === 0)
          .map((h) => {
            const [x, y] = polar(200, 200, 104, angleFor(h))
            return (
              <text
                key={`t${h}`}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                className="dial-type"
                fontSize="26"
                fill="#aab4bc"
              >
                {h}
              </text>
            )
          })}

        {/* Kazaljka. Ishodište rotacije postavlja GSAP kroz svgOrigin. */}
        <g ref={needleRef} filter="url(#glow)">
          <path d="M196.6 78 L200 60 L203.4 78 L201.4 200 L198.6 200 Z" fill="#ff2f3d" />
        </g>
        <circle cx="200" cy="200" r="18" fill="#232930" stroke="#454f58" strokeWidth="1.5" />
        <circle cx="200" cy="200" r="6" fill="#0c0e10" />

        {/* Natpis skale */}
        <text
          x="200"
          y="252"
          textAnchor="middle"
          className="readout"
          fontSize="11"
          letterSpacing="2"
          fill="#5f6970"
        >
          {c.hero.dialLabel.toUpperCase()}
        </text>
      </svg>

      {/* Stanje se ispisuje tek nakon montiranja; prazan span drži visinu. */}
      <p
        className="mt-1 text-center font-mono text-[0.8125rem] tracking-[0.16em] uppercase min-h-[1.25rem]"
        style={{ color: state ? (state.open ? '#e2e8ec' : '#f0a020') : 'transparent' }}
        aria-live="polite"
      >
        {stateLabel || ' '}
      </p>
    </div>
  )
}
