import { NextResponse } from 'next/server'

/**
 * Zaprimanje zahtjeva za termin.
 *
 * Validacija je namjerno labava na svemu osim imena i telefona: ako netko
 * pogriješi email, ne želimo ga zaustaviti, nego ga nazvati.
 *
 * TODO: proslijediti na info@auto-ragusa.hr kad dobijemo mail pristup
 * (RESEND_API_KEY). Do tada zahtjev završava u logu funkcije na Vercelu i
 * forma se ponaša ispravno prema posjetitelju.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_json' }, { status: 400 })
  }

  const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

  const zahtjev = {
    symptom: str(body.symptom),
    name: str(body.name),
    phone: str(body.phone),
    email: str(body.email),
    vehicle: str(body.vehicle),
    message: str(body.message).slice(0, 2000),
    pickup: body.pickup === true,
    receivedAt: new Date().toISOString(),
  }

  if (zahtjev.name.length < 2 || zahtjev.phone.replace(/\D/g, '').length < 6) {
    return NextResponse.json({ ok: false, error: 'validation' }, { status: 422 })
  }

  console.log('[termin]', zahtjev)

  return NextResponse.json({ ok: true })
}
