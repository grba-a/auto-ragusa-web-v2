/**
 * Media pipeline za v2 — "Kontrolna ploča".
 *
 * v1 je fotke gradirao za papir: svijetlo, matirano, hladno-neutralno. Ovdje je
 * podloga instrument-crna (#0e1012), pa fotka mora *izroniti* iz nje, ne ležati
 * na njoj. Zato je grade drugi: spuštena ekspozicija, hladne sjene, kontrola
 * svjetala i vinjeta koja rub kadra spoji s pozadinom stranice.
 *
 * Gradiraj UVIJEK iz raw/, nikad iz već izvezenog .webp — inače se grade slaže
 * sam na sebe i set posivi.
 *
 * Dodavanje fotke: baci original u src/assets/raw/, dopiši red u SHOTS, pokreni
 * `npm run media`, pa dodaj slot u src/lib/media.ts.
 */
import sharp from 'sharp'
import { mkdir, writeFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const RAW = join(ROOT, 'src/assets/raw')
const OUT = join(ROOT, 'src/assets/img')

/**
 * Hladna matrica: plavi kanal dobiva, crveni gubi. Radionica je pod
 * fluorescentnim svjetlom, a ploča je hladna — set mora biti jedan.
 */
const COOL = [
  [0.90, 0.05, 0.02],
  [0.03, 0.92, 0.05],
  [0.02, 0.06, 1.02],
]

/** Fasada je snimljena po oblačnom danu i već je hladna; nju grijemo natrag. */
const NEUTRAL = [
  [0.98, 0.02, 0.0],
  [0.01, 0.97, 0.02],
  [0.0, 0.03, 0.99],
]

const SHOTS = [
  // izvor, izlaz, širina, bias, dodatno
  ['autoragusa-dubrovnik.jpg', 'ar-fasada', 1920, NEUTRAL, { sat: 0.62, lin: [0.86, -6], vig: 0.55 }],
  ['auto-ragusa-servis.jpg', 'ar-ulaz', 1680, NEUTRAL, { sat: 0.6, lin: [0.84, -4], vig: 0.5 }],
  ['brzi-servis-dubrovnik-autoragusa.jpg', 'ar-boks', 1920, COOL, { sat: 0.55, lin: [0.82, -4], vig: 0.6 }],
  ['auto-ragusa-servis-auta.jpg', 'ar-plato', 800, NEUTRAL, { sat: 0.6, lin: [0.85, -5], vig: 0.5 }],
  // Pločica je bijeli natpis; bez jakog spuštanja ekspozicije postane
  // najsvjetliji predmet na cijeloj stranici i pojede ledeno plavi trenutak.
  ['Citroen-Peugeot-AutoRagusa.jpg', 'ar-plocica', 700, NEUTRAL, { sat: 0.5, lin: [0.5, -10], vig: 0.5 }],
  ['vulkanizer-auto-ragusa.jpg', 'ar-gume', 700, COOL, { sat: 0.5, lin: [0.8, -4], vig: 0.55 }],
  ['auto-elektrika-dubrovnik.jpg', 'ar-dijagnostika', 700, COOL, { sat: 0.5, lin: [0.8, -4], vig: 0.55 }],
  ['car_repair_shop-07.jpg', 'ar-motor', 800, COOL, { sat: 0.45, lin: [0.78, -3], vig: 0.6 }],
  ['Servis-za-sve-marke-auta-800-x-480-px.jpg', 'ar-marke', 700, COOL, { sat: 0.5, lin: [0.82, -4], vig: 0.5 }],
]

/** Radijalna vinjeta kao SVG maska; multiply preko kadra spoji rub s podlogom. */
function vignette(w, h, strength) {
  const svg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="v" cx="50%" cy="46%" r="78%">
        <stop offset="45%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="rgb(${Math.round(255 * (1 - strength))},${Math.round(255 * (1 - strength))},${Math.round(255 * (1 - strength))})"/>
      </radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#v)"/>
  </svg>`
  return Buffer.from(svg)
}

async function grade(src, out, width, matrix, opt) {
  const inPath = join(RAW, src)
  const base = sharp(inPath)
  const meta = await base.metadata()

  // Grade na punoj veličini, prije resizea — zrno i vinjeta inače postanu grubi.
  let img = base
    .modulate({ saturation: opt.sat, brightness: 1.0 })
    .linear(opt.lin[0], opt.lin[1])
    .recomb(matrix)

  const graded = await img.toBuffer()

  const withVig = await sharp(graded)
    .composite([{ input: vignette(meta.width, meta.height, opt.vig), blend: 'multiply' }])
    .toBuffer()

  // Fino zrno da gradijenti u tamnom ne prave banding na jeftinim panelima.
  const grain = await sharp({
    create: { width: meta.width, height: meta.height, channels: 3, background: '#808080', noise: { type: 'gaussian', mean: 128, sigma: 4 } },
  })
    .png()
    .toBuffer()

  const info = await sharp(withVig)
    .composite([{ input: grain, blend: 'overlay' }])
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82, effort: 6 })
    .toFile(join(OUT, `${out}.webp`))

  console.log(`  ${out}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`)
  return { file: `${out}.webp`, width: info.width, height: info.height, izvor: 'Auto Ragusa (klijentov materijal)' }
}

async function logo() {
  const src = join(RAW, 'autoragusa-dubrovnik-logo.png')
  const trimmed = await sharp(src).trim({ threshold: 1 }).toBuffer()
  const light = await sharp(trimmed).webp({ quality: 92 }).toFile(join(OUT, 'logo-light.webp'))
  console.log(`  logo-light.webp  ${light.width}x${light.height}  ${(light.size / 1024).toFixed(0)} KB`)
}

async function main() {
  await mkdir(OUT, { recursive: true })
  console.log('Grading za instrument-crnu podlogu:')
  const credits = []
  for (const [src, out, w, m, opt] of SHOTS) {
    credits.push(await grade(src, out, w, m, opt))
  }
  await logo()
  await writeFile(join(OUT, 'CREDITS.json'), JSON.stringify(credits, null, 2) + '\n')
  console.log(`\n${credits.length} fotografija + logo.`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
