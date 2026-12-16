// End-to-end checks against a running production build.
// Usage: BASE_URL=http://localhost:3100 node scripts/e2e.mjs
// Requires Playwright + Chromium (pre-installed in the CI/dev container).
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)('playwright')
import { mkdirSync } from 'node:fs'

const BASE = process.env.BASE_URL || 'http://localhost:3100'
const SHOTS = process.env.SHOTS_DIR || 'test-results/screens'
mkdirSync(SHOTS, { recursive: true })
const results = []
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail })
  console.log(`${ok ? '✅' : '❌'} ${name}${detail ? ' — ' + detail : ''}`)
}

const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()
const consoleErrors = []
page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()))
page.on('pageerror', (e) => consoleErrors.push(String(e)))
// Sandbox has no Google access: stub gtag.js so consent → load path runs deterministically.
await ctx.route('https://www.googletagmanager.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '/* gtag stub */' }))
// WhatsApp is the hand-off target: stub it so the opened URL can be inspected offline.
await ctx.route('https://wa.me/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<title>WhatsApp stub</title>' }))

/* ── Homepage SEO & structure ── */
await page.goto(BASE + '/', { waitUntil: 'networkidle' })
check('Home title', (await page.title()) === 'Physiotherapy in Parappana Agrahara | Regain Physiotherapy & Rehab', await page.title())
const desc = await page.locator('meta[name="description"]').getAttribute('content')
check('Home meta description', desc?.startsWith('Visit Regain Physiotherapy & Rehab in Parappana Agrahara, Bangalore. Consult Dr. Anandharaj'), desc)
const h1s = await page.locator('h1').allInnerTexts()
check('Exactly one H1', h1s.length === 1, String(h1s.length))
check('H1 text', h1s[0]?.replace(/\s+/g, ' ').trim() === 'Expert Physiotherapy in Parappana Agrahara, Bangalore', h1s[0])
const canon = await page.locator('link[rel="canonical"]').getAttribute('href')
check('Canonical = site origin', canon === new URL(BASE).origin || canon === new URL(BASE).origin + '/', canon)
check('OG image', !!(await page.locator('meta[property="og:image"]').getAttribute('content')))
const ld = await page.locator('script[type="application/ld+json"]').allTextContents()
const types = ld.map((t) => JSON.parse(t)['@type']).flat()
check('JSON-LD valid & includes MedicalClinic', types.includes('MedicalClinic'), types.join(','))
check('No fabricated rating/geo in schema', !ld.join('').match(/aggregateRating|"geo"|reviewCount/))
check('No unverified "25 Google reviews" claim', !(await page.content()).includes('25 Google reviews'))

/* ── Hero contact actions ── */
check('Booking card is in the hero', (await page.locator('.hero #book .bookCard form').count()) === 1)
check('Header Book jumps to the hero card', (await page.locator('.siteHeader a[href="#book"]').count()) === 1)
check('Live open/closed status in top bar', /Open now|Closed now/.test(await page.locator('.topbar').innerText()))
check('Call link', (await page.locator('a[href="tel:+919789601588"]').count()) > 0)
const wa = await page.locator('a[href^="https://wa.me/919789601588"]').first().getAttribute('href')
check('WhatsApp link + prefilled message', decodeURIComponent(wa.split('text=')[1]) === 'Hello, I would like to enquire about a physiotherapy appointment at Regain Physiotherapy & Rehab.')
check('Directions link', (await page.locator('a[href^="https://www.google.com/maps/dir/"]').count()) > 0)
check('Map not loaded before click', (await page.locator('iframe').count()) === 0)
await page.screenshot({ path: `${SHOTS}/home-desktop.png` })

/* ── Consent + analytics privacy ── */
check('Consent banner shown', await page.locator('.consentBar').isVisible())
check('GA not loaded before consent', (await page.locator('script#ga4').count()) === 0)
await page.getByRole('button', { name: 'Accept' }).click()
check('GA loads after consent', (await page.locator('script#ga4').count()) === 1)
await page.locator('.quick a[href^="tel:"]').evaluate((a) => a.addEventListener('click', (e) => e.preventDefault(), { once: true }))
await page.locator('.quick a[href^="tel:"]').click()
const events = () => page.evaluate(() => (window.dataLayer || []).filter((a) => a[0] === 'event').map((a) => ({ name: a[1], params: a[2] })))
check('phone_click tracked', (await events()).some((e) => e.name === 'phone_click'))

/* ── Service modal ── */
await page.locator('#treatments .tileHit').first().click()
check('Service modal opens', await page.locator('dialog.guideModal[open]').isVisible())
check('Modal has Book + Learn more', (await page.locator('dialog .modalBar a[href^="/appointment?service="]').count()) === 1 && (await page.locator('dialog a[href^="/treatments/"]').count()) >= 1)
await page.screenshot({ path: `${SHOTS}/modal.png` })
await page.keyboard.press('Escape')
check('Modal closes on Escape', !(await page.locator('dialog.guideModal[open]').count()))
check('Focus returns to card', await page.evaluate(() => document.activeElement?.classList.contains('tileHit')))
check('service_view (modal) tracked', (await events()).some((e) => e.name === 'service_view'))

/* ── Map click-to-load ── */
await page.getByRole('button', { name: 'Show live map' }).click()
check('Map iframe loads on click', (await page.locator('iframe[src*="google.com/maps"]').count()) === 1)

/* ── Appointment form ── */
await page.goto(BASE + '/appointment?service=sports', { waitUntil: 'networkidle' })
check('?service= preselects service', (await page.locator('.opts[aria-label=Treatment] .opt[aria-checked=true]').innerText()) === 'Returning to sport')
await page.waitForTimeout(400)
await page.getByRole('button', { name: /Book on WhatsApp/ }).click()
const errCount = await page.locator('.bookCard .err').count()
check('Empty submit shows field errors', errCount >= 3, String(errCount))
check('Focus moves to first missing choice (time)', await page.evaluate(() => document.activeElement?.getAttribute('data-field') === 'time'))
check('Next 14 days offered as day chips', (await page.locator('.dayOpt').count()) === 14)
await page.fill('input[name=phone]', '12345')
await page.getByRole('button', { name: /Book on WhatsApp/ }).click()
check('Phone validation', (await page.locator('#appointment_page-phone-err').innerText()).includes('10-digit'))
const stamp = Date.now().toString().slice(-4)
const patient = `Ananya Rao`
const phone = `98450${stamp}1`.slice(0, 10)
await page.fill('input[name=name]', patient)
await page.fill('input[name=phone]', phone)
await page.locator('.dayOpt').nth(2).click()
const tomorrow = await page.locator('.dayOpt').nth(2).getAttribute('aria-label')
await page.getByRole('tab', { name: 'Evening' }).click()
await page.getByRole('radio', { name: '6:30 PM' }).click()
await page.getByRole('button', { name: /Add a note/ }).click()
await page.fill('textarea[name=message]', 'Evenings work best.')
const sent = []
page.on('request', (r) => { if (!r.url().startsWith('https://wa.me/') && (r.method() !== 'GET' || r.url().includes(phone))) sent.push(r.method() + ' ' + r.url()) })
const btn = page.getByRole('button', { name: /Book on WhatsApp/ })
const popupP = ctx.waitForEvent('page', { timeout: 8000 })
await btn.click()
const popup = await popupP
await popup.waitForLoadState('domcontentloaded')
const waUrl = new URL(popup.url())
const waText = waUrl.searchParams.get('text') || ''
check('Opens WhatsApp to the clinic number', waUrl.host === 'wa.me' && waUrl.pathname === '/919789601588', waUrl.origin + waUrl.pathname)
check('WhatsApp message carries the appointment details',
  waText.includes(`*Name:* ${patient}`) && waText.includes(`*Mobile:* +91 ${phone.slice(0, 5)} ${phone.slice(5)}`) &&
  waText.includes('*Preferred time:* 6:30 PM') && waText.includes('*Service:* Returning to sport') && waText.includes('*Message:* Evenings work best.') && waText.includes('*Preferred date:*'),
  JSON.stringify(waText))
await popup.close()
await page.locator('.bookCard.sent').waitFor({ timeout: 8000 })
const successText = await page.locator('.bookCard.sent .sentLead').innerText()
check('Success message after hand-off', successText === 'Thank you for contacting Regain Physiotherapy & Rehab. Press send in WhatsApp and our clinic will reply shortly to confirm your appointment.')
check('Nothing sent to any server (no database)', sent.length === 0, sent.join(' | '))
check('Retry link reopens the same WhatsApp message', (await page.locator('.bookCard.sent a', { hasText: 'Open WhatsApp again' }).getAttribute('href')) === popup.url())
await page.screenshot({ path: `${SHOTS}/appointment-success.png`, fullPage: false })
const ev = await events()
const leads = ev.filter((e) => e.name === 'generate_lead')
check('generate_lead fired once', leads.length === 1, JSON.stringify(leads))
check('appointment_form_start tracked', ev.some((e) => e.name === 'appointment_form_start'))
const dl = JSON.stringify(await page.evaluate(() => window.dataLayer))
check('No PII in analytics', !dl.includes(patient) && !dl.includes(phone) && !dl.includes('Evenings') && !dl.includes(tomorrow), 'name/phone/message/date absent')
await page.reload({ waitUntil: 'networkidle' })
check('No duplicate lead on reload', (await events()).filter((e) => e.name === 'generate_lead').length === 0)

/* ── Service pages ── */
for (const slug of ['back-neck', 'sports', 'joint-muscle', 'post-operative', 'exercise', 'mobility']) {
  const r = await page.goto(`${BASE}/treatments/${slug}`, { waitUntil: 'domcontentloaded' })
  const h1 = await page.locator('h1').count()
  const can = await page.locator('link[rel=canonical]').getAttribute('href')
  const crumbs = (await page.locator('script[type="application/ld+json"]').allTextContents()).some((t) => t.includes('BreadcrumbList'))
  const svc = (await page.locator('script[type="application/ld+json"]').allTextContents()).some((t) => t.includes('"Service"'))
  check(`Service page /treatments/${slug}`, r.status() === 200 && h1 === 1 && can.endsWith(slug) && crumbs && svc)
}
await page.screenshot({ path: `${SHOTS}/service-page.png` })
const titles = new Set()
for (const p of ['/', '/about', '/treatments', '/dr-anandharaj', '/faqs', '/contact', '/appointment', '/first-visit', '/privacy', '/treatments/sports'])
  titles.add(await (await page.goto(BASE + p)) && page.title())
check('Unique page titles', titles.size === 10, `${titles.size}/10`)

/* ── Link crawl ── */
const seen = new Set(['/'])
const queue = ['/']
const broken = []
while (queue.length) {
  const p = queue.shift()
  const res = await page.goto(BASE + p, { waitUntil: 'domcontentloaded' })
  if (!res || res.status() >= 400) broken.push(`${p} → ${res?.status()}`)
  for (const href of await page.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href')))) {
    const clean = href.split('#')[0].split('?')[0]
    if (clean && !seen.has(clean)) {
      seen.add(clean)
      queue.push(clean)
    }
  }
}
check('Internal links all resolve', broken.length === 0, `${seen.size} pages crawled${broken.length ? '; broken: ' + broken.join(', ') : ''}`)
const errsBefore404 = consoleErrors.length
const nf = await page.goto(BASE + '/no-such-page')
consoleErrors.splice(errsBefore404) // the deliberate 404 logs its own status
check('Custom 404 returns 404', nf.status() === 404 && (await page.locator('.bigNum').count()) === 1)
for (const p of ['/sitemap.xml', '/robots.txt', '/opengraph-image', '/icon.svg']) check(`${p} served`, (await page.goto(BASE + p)).status() === 200)
const old = await page.goto(BASE + '/treatments/back-neck.html')
check('Legacy .html URLs redirect', old.url().endsWith('/treatments/back-neck') && old.status() === 200)

/* ── Responsive / mobile ── */
for (const w of [320, 375, 414, 768, 1024, 1280, 1920]) {
  const m = await browser.newContext({ viewport: { width: w, height: 800 }, deviceScaleFactor: 1 })
  const mp = await m.newPage()
  let overflow = []
  for (const p of ['/', '/appointment', '/treatments/back-neck', '/dr-anandharaj']) {
    await mp.goto(BASE + p, { waitUntil: 'networkidle' })
    const o = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (o > 1) overflow.push(`${p}:+${o}px`)
  }
  const bar = await mp.locator('.actionBar').isVisible()
  check(`Width ${w}px: no horizontal overflow`, overflow.length === 0, overflow.join(' '))
  if (w <= 760) check(`Width ${w}px: mobile action bar visible`, bar)
  if (w === 375) {
    await mp.goto(BASE + '/', { waitUntil: 'networkidle' })
    await mp.screenshot({ path: `${SHOTS}/home-mobile.png` })
    const small = await mp.$$eval('.actionBar a, .quick a, .bookSubmit, .opt:not(.dayOpt)', (els) => els.filter((e) => e.offsetHeight < 44).length)
    check('Touch targets ≥ 44px (key actions)', small === 0)
    await mp.goto(BASE + '/appointment', { waitUntil: 'networkidle' })
    await mp.locator('input[name=name]').focus()
    await mp.waitForTimeout(400)
    const barBox = await mp.locator('.actionBar').boundingBox()
    check('Action bar hides while typing', !barBox || barBox.y >= 800)
  }
  await m.close()
}

/* ── Reduced motion ── */
const rm = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 800 } })
const rp = await rm.newPage()
await rp.goto(BASE + '/', { waitUntil: 'networkidle' })
const anim = await rp.evaluate(() => getComputedStyle(document.querySelector('.bookCard'), '::before').animationName)
const revealed = await rp.evaluate(() => [...document.querySelectorAll('[data-reveal]')].every((e) => getComputedStyle(e).opacity === '1'))
check('Reduced motion: animations off, content visible', anim === 'none' && revealed, anim)
await rm.close()

/* ── No-JS crawlers see full content ── */
const nojs = await browser.newContext({ javaScriptEnabled: false })
const np = await nojs.newPage()
await np.goto(BASE + '/')
check('Content visible without JavaScript', (await np.locator('.svc:not(.ctaCard) h3').count()) === 6 && (await np.locator('h1').isVisible()))
await nojs.close()

check('No console / CSP errors', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '))
await browser.close()
const failed = results.filter((r) => !r.ok)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
process.exit(failed.length ? 1 : 0)
