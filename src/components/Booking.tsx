'use client'

import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { gsap, MQ, revealIn } from '@/lib/gsap'
import { site } from '@/lib/site'
import { Telltale } from './Telltale'
import { Button, ButtonLink } from './ui/Button'
import type { SiteContent } from '@/content/types'

/*
  Treći potpisni trenutak, i jedini koji nešto donosi.

  Prvo polje nije padajući izbornik s nazivima usluga nego pitanje koje
  posjetitelj već ima u glavi: što se događa s autom. Bira simptom, ne uslugu.
  Uspaničenom vozaču je to najkorisnija stvar koju mu možeš ponuditi, a nama
  najbolji podatak koji možemo dobiti prije poziva.
*/

type Status = 'idle' | 'sending' | 'sent' | 'error'

/*
  Polje je ploha, ne podcrta.

  Prije je bila samo tanka linija u `edge` na gotovo crnoj podlozi, pa se nije
  vidjelo da ondje uopće ima gdje pisati — obrazac je izgledao kao popis
  natpisa u praznom prostoru. Sada polje ima vlastitu plohu i obrub, a fokus
  gori jantarom, istim jezikom kojim gori upaljena lampica.
*/
const FIELD =
  'w-full border border-edge-2 bg-[#14171a] px-4 py-3.5 text-[1rem] text-white ' +
  'placeholder:text-[#5a636b] transition-[border-color,box-shadow,background-color] duration-200 ' +
  'hover:border-[#434d57] focus:border-amber focus:bg-[#181c20] focus:shadow-[0_0_0_1px_#f0a020,0_0_18px_-6px_#f0a020] focus:outline-none'

const LABEL = 'readout mb-2 block text-read-2'

export function Booking({ c }: { c: SiteContent }) {
  const root = useRef<HTMLElement>(null)
  const [symptom, setSymptom] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const mm = gsap.matchMedia()
    const build = () => {
      const ctx = gsap.context(() => {
        revealIn('[data-head] > *', { trigger: el, y: 20 })
        revealIn('[data-sym]', { trigger: el, y: 16, stagger: 0.045 })
        revealIn('[data-field]', { trigger: el, y: 14, stagger: 0.05 })
      }, el)
      return () => ctx.revert()
    }
    mm.add(MQ.desktop, build)
    mm.add(MQ.mobile, build)
    return () => mm.revert()
  }, [])

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const data = {
      symptom,
      name: String(fd.get('name') ?? '').trim(),
      phone: String(fd.get('phone') ?? '').trim(),
      email: String(fd.get('email') ?? '').trim(),
      vehicle: String(fd.get('vehicle') ?? '').trim(),
      message: String(fd.get('message') ?? '').trim(),
      pickup: fd.get('pickup') === 'on',
    }

    const next: Record<string, string> = {}
    if (!symptom) next.symptom = c.booking.errors.symptom
    if (data.name.length < 2) next.name = c.booking.errors.name
    if (data.phone.replace(/\D/g, '').length < 6) next.phone = c.booking.errors.phone
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) next.email = c.booking.errors.email
    setErrors(next)
    if (Object.keys(next).length) return

    setStatus('sending')
    try {
      const res = await fetch('/api/termin', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(data),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section ref={root} id="termin" className="scroll-mt-20 border-t border-edge bg-[#0b0d0f] py-20 md:py-32">
      <div className="mx-auto w-full px-5 md:px-10 lg:px-16 xl:px-24">
        {/*
          Dva stupca na desktopu: poruka lijevo, obrazac desno. Polja unutar
          obrasca ostaju jedno ispod drugoga — stupci dijele sekciju, ne unos.
          Lijevi stupac je ljepljiv pa naslov ostaje uz polja dok se ispunjava.
        */}
        <div className="grid gap-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16 lg:gap-24">
          <div data-head className="md:sticky md:top-28 md:self-start">
            <p className="readout">06</p>
            <h2 className="panel-heading mt-3 text-[clamp(2rem,4vw,3.2rem)]">{c.booking.heading}</h2>
            <p className="mt-5 max-w-[42ch] text-[1.0625rem] leading-[1.62] text-read-2">{c.booking.lead}</p>
          </div>

          <div>
        {status === 'sent' ? (
          <div className="bezel flex flex-col items-start gap-4 p-9 md:p-12">
            <span className="text-go">
              <Telltale id="mehanika" size={38} className="lit" />
            </span>
            <h3 className="panel-heading text-[1.8rem]">{c.booking.successHeading}</h3>
            <p className="text-[1.0625rem] text-read-2">{c.booking.successBody}</p>
            <ButtonLink href={site.phone.href} variant="ghost" className="mt-2">
              {site.phone.label}
            </ButtonLink>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            {/* Birač simptoma */}
            <fieldset>
              <legend className="readout mb-4 text-read-2">{c.booking.symptomHeading}</legend>
              <div className="grid grid-cols-2 gap-2.5 md:gap-3">
                {c.booking.symptoms.map((s) => {
                  const on = symptom === s.id
                  return (
                    <button
                      key={s.id}
                      type="button"
                      data-sym
                      aria-pressed={on}
                      onClick={() => {
                        setSymptom(s.id)
                        setErrors((p) => ({ ...p, symptom: '' }))
                      }}
                      className={`flex min-h-[4.75rem] items-center gap-3 border px-4 py-3.5 text-left text-[0.9375rem] leading-[1.3] transition-[border-color,background-color,color] duration-200 ${
                        on
                          ? 'border-amber bg-[#1d1a12] text-white'
                          : 'border-edge bg-[#111417] text-read-2 hover:border-edge-2 hover:text-read'
                      }`}
                    >
                      <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors duration-200 ${
                          on ? 'bg-amber shadow-[0_0_12px_1px_#f0a020]' : 'bg-[#2f363c]'
                        }`}
                        aria-hidden="true"
                      />
                      {s.label}
                    </button>
                  )
                })}
              </div>
              {errors.symptom && <p className="mt-3 text-[0.8125rem] text-[#ff6b74]">{errors.symptom}</p>}
            </fieldset>

            {/*
              Jedan stupac, uži od kontejnera. Dva stupca su oko tjerala
              lijevo-desno kroz obrazac; kratka okomita linija se ispuni brže i
              nigdje ne treba pogoditi koje polje ide sljedeće.
            */}
            <div className="mt-10 space-y-6">
              <div data-field>
                <label htmlFor="name" className={LABEL}>
                  {c.booking.fields.name}
                </label>
                <input id="name" name="name" autoComplete="name" className={FIELD} />
                {errors.name && <p className="mt-2 text-[0.8125rem] text-[#ff6b74]">{errors.name}</p>}
              </div>

              <div data-field>
                <label htmlFor="phone" className={LABEL}>
                  {c.booking.fields.phone}
                </label>
                <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className={FIELD} />
                {errors.phone && <p className="mt-2 text-[0.8125rem] text-[#ff6b74]">{errors.phone}</p>}
              </div>

              <div data-field>
                <label htmlFor="email" className={LABEL}>
                  {c.booking.fields.email} <span className="text-read-3 normal-case">· {c.booking.optional}</span>
                </label>
                <input id="email" name="email" type="email" autoComplete="email" className={FIELD} />
                {errors.email && <p className="mt-2 text-[0.8125rem] text-[#ff6b74]">{errors.email}</p>}
              </div>

              <div data-field>
                <label htmlFor="vehicle" className={LABEL}>
                  {c.booking.fields.vehicle} <span className="text-read-3 normal-case">· {c.booking.optional}</span>
                </label>
                <input
                  id="vehicle"
                  name="vehicle"
                  placeholder={c.booking.fields.vehiclePlaceholder}
                  className={FIELD}
                />
              </div>

              <div data-field>
                <label htmlFor="message" className={LABEL}>
                  {c.booking.fields.message}{' '}
                  <span className="text-read-3 normal-case">· {c.booking.optional}</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder={c.booking.fields.messagePlaceholder}
                  className={`${FIELD} resize-none`}
                />
              </div>
            </div>

            <label data-field className="mt-8 flex cursor-pointer items-center gap-3 text-[0.9375rem] text-read-2">
              {/* Kvačica je SVG u background-image jer appearance:none makne i nju. */}
              <input
                type="checkbox"
                name="pickup"
                defaultChecked
                className="h-[19px] w-[19px] shrink-0 appearance-none border border-edge-2 bg-[#111417] bg-[length:13px] bg-center bg-no-repeat transition-colors checked:border-amber checked:bg-amber checked:bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2016%2016%22%3E%3Cpath%20d%3D%22M2.5%208.4l3.6%203.6L13.6%204.5%22%20fill%3D%22none%22%20stroke%3D%22%230e1012%22%20stroke-width%3D%222.6%22%20stroke-linecap%3D%22square%22%2F%3E%3C%2Fsvg%3E')] focus-visible:outline-2 focus-visible:outline-amber"
              />
              {c.booking.fields.pickup}
            </label>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button type="submit" variant="signal" disabled={status === 'sending'}>
                {status === 'sending' ? c.booking.sending : c.booking.submit}
              </Button>
              <p className="readout max-w-[30ch] normal-case">{c.booking.privacy}</p>
            </div>

            {status === 'error' && (
              <p className="mt-6 flex flex-wrap items-center gap-4 text-[0.9375rem] text-[#ff6b74]">
                {c.booking.errorBody}
                <button type="submit" className="underline underline-offset-4">
                  {c.booking.retry}
                </button>
              </p>
            )}
          </form>
        )}
          </div>
        </div>
      </div>
    </section>
  )
}
