/**
 * Vizualna provjera. Snima stranicu na dvanaest visina, na desktopu i na
 * mobitelu, i uz slike ispisuje mjerenja koja se ne procjenjuju okom.
 *
 * Skrola se kroz `window.__lenis`, ne kroz window.scrollTo — native skok
 * otkine Lenisa od ScrollTriggera pa polovica sekcija ostane u ulaznom
 * stanju i screenshot pokaže prazninu koje na ekranu nema.
 *
 *   node scripts/shots.mjs [--reduced] [--url /en]
 */
import { chromium } from 'playwright'
import { mkdir, writeFile, rm } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, '.shots')
const BASE = 'http://localhost:3600'

const args = process.argv.slice(2)
const reduced = args.includes('--reduced')
const urlIdx = args.indexOf('--url')
const path = urlIdx > -1 ? args[urlIdx + 1] : '/'

const STOPS = [0, 0.07, 0.15, 0.23, 0.31, 0.4, 0.49, 0.58, 0.67, 0.77, 0.88, 1]

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]

async function run(browser, vp) {
  const suffix = `${vp.name}${path === '/' ? '' : '-en'}${reduced ? '-reduced' : ''}`
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    reducedMotion: reduced ? 'reduce' : 'no-preference',
  })
  const page = await ctx.newPage()

  const problems = []
  page.on('console', (m) => {
    if (m.type() === 'error') problems.push(`console: ${m.text()}`)
  })
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`))

  await page.goto(BASE + path, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1400)

  const dir = join(OUT, suffix)
  await mkdir(dir, { recursive: true })

  const height = await page.evaluate(() => document.body.scrollHeight)

  for (let i = 0; i < STOPS.length; i++) {
    const y = Math.round((height - vp.height) * STOPS[i])
    await page.evaluate((to) => {
      const l = window.__lenis
      if (l) l.scrollTo(to, { immediate: false, duration: 0.35 })
      else window.scrollTo(0, to)
    }, y)
    await page.waitForTimeout(950)
    await page.screenshot({ path: join(dir, `${String(i).padStart(2, '0')}.png`) })
  }

  // Mjerenja
  const report = await page.evaluate(() => {
    const vis = (el) => {
      const r = el.getBoundingClientRect()
      return r.width > 0 && r.height > 0
    }
    const stuck = [...document.querySelectorAll('main *')]
      .filter((el) => vis(el) && Number(getComputedStyle(el).opacity) < 0.05)
      .slice(0, 12)
      .map((el) => `${el.tagName}.${el.className?.toString?.().slice(0, 40)}`)

    const overflowing = [...document.querySelectorAll('body *')]
      .filter((el) => el.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
      .slice(0, 8)
      .map((el) => `${el.tagName}.${el.className?.toString?.().slice(0, 40)}`)

    const h1 = document.querySelector('h1')
    return {
      horizontalScroll: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      overflowing,
      stuckHidden: stuck,
      emDashes: (document.body.innerText.match(/—/g) || []).length,
      words: document.body.innerText.trim().split(/\s+/).length,
      h1: h1?.innerText.replace(/\n/g, ' / '),
      h1FontSize: h1 && getComputedStyle(h1).fontSize,
      imagesBroken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
      // Crvena smije biti samo na kazaljci, primarnom gumbu i točkama koraka.
      redFamilies: [...new Set(
        [...document.querySelectorAll('main *')]
          .filter((el) => {
            const s = getComputedStyle(el)
            return /rgb\(255, 47, 61\)|rgb\(193, 15, 27\)|rgb\(224, 32, 45\)/.test(s.color + s.backgroundColor)
          })
          .map((el) => el.tagName),
      )],
    }
  })

  report.problems = problems
  await writeFile(join(OUT, `${suffix}-report.json`), JSON.stringify(report, null, 2) + '\n')

  console.log(`\n── ${suffix} ──`)
  console.log(`  horizontalScroll : ${report.horizontalScroll}  (${report.clientWidth} → ${report.scrollWidth})`)
  if (report.overflowing.length) console.log(`  prelijeva se     : ${report.overflowing.join(', ')}`)
  console.log(`  stuckHidden      : ${report.stuckHidden.length ? report.stuckHidden.join(', ') : 'nema'}`)
  console.log(`  emDashes         : ${report.emDashes}`)
  console.log(`  riječi           : ${report.words}`)
  console.log(`  h1               : ${report.h1} @ ${report.h1FontSize}`)
  console.log(`  slomljene slike  : ${report.imagesBroken.length ? report.imagesBroken.join(', ') : 'nema'}`)
  console.log(`  crvena na        : ${report.redFamilies.join(', ')}`)
  console.log(`  konzola          : ${problems.length ? problems.join(' | ') : 'čisto'}`)

  await ctx.close()
}

const browser = await chromium.launch()
await rm(OUT, { recursive: true, force: true })
for (const vp of VIEWPORTS) await run(browser, vp)
await browser.close()
console.log(`\nSnimke u .shots/`)
