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
check('Live open/closed status in top bar', /Open now · until|Closed now · opens/.test(await page.locator('.topbar').innerText()))
check('Clinic hours: weekday split + weekend rows', (await page.locator('.vItem.hours').innerText()).includes('2:00 – 10:00 PM') && (await page.locator('.vItem.hours').innerText()).includes('9:00 AM – 10:00 PM'))
check('Schema has 3 opening-hours entries', await page.evaluate(() => [...document.querySelectorAll('script[type="application/ld+json"]')].some((s) => (s.textContent.match(/OpeningHoursSpecification/g) || []).length === 3)))
check('Call link', (await page.locator('a[href="tel:+919789601588"]').count()) > 0)
const wa = await page.locator('a[href^="https://wa.me/919789601588"]').first().getAttribute('href')
check('WhatsApp link + prefilled message', decodeURIComponent(wa.split('text=')[1]) === 'Hello, I would like to enquire about a physiotherapy appointment at Regain Physiotherapy & Rehab.')
check('Directions link', (await page.locator('a[href^="https://www.google.com/maps/dir/"]').count()) > 0)
check('Map not loaded before click', (await page.locator('iframe').count()) === 0)
await page.screenshot({ path: `${SHOTS}/home-desktop.png` })

/* ── Client feedback, 21 Dec 2026 ── */
check('Runner logo in header + footer', (await page.locator('.siteHeader img.logoMark').count()) === 1 && (await page.locator('.siteFooter img.logoMark').count()) === 1)
check('Free consultation pill above the H1', (await page.locator('.hero .pill.offer').innerText()).includes('Free physiotherapy consultation'))
check('Free consultation in the CTA band', (await page.locator('.ctaOffer').innerText()).includes('Free physiotherapy consultation'))
check('Hero doctor fact: senior physiotherapist · 9 yrs', (await page.locator('.facts').innerText()).includes('Senior physiotherapist · 9 yrs experience'))
const addr = page.locator('.fact.addr a')
check('Hero address card shows the full address and opens directions', (await addr.innerText()).includes('66, 1st Main Road, Sai Sree Layout, Parappana Agrahara, Bengaluru, Karnataka – 560100') && (await addr.getAttribute('href')).startsWith('https://www.google.com/maps/dir/') && (await addr.getAttribute('data-loc')) === 'hero_fact')
check('Treatments heading without the place name', (await page.locator('#services-title').innerText()).replace(/\s+/g, ' ').trim() === 'Physiotherapy services')
const cards = await page.locator('#treatments .svc:not(.ctaCard) h3').allInnerTexts()
check('Nine service cards in the client’s order', cards.join('|') === 'Joints Pain Management|Post Surgical Rehabilitation|Sports Injury|Returning to Sport|Neuro Rehabilitation|Paediatric Physiotherapy|Geriatric Physiotherapy|Muscular Physiotherapy|Home Care Physiotherapy', cards.join(' | '))
check('Nine cards have photos with alt text', (await page.locator('#treatments .svc img.svcPhoto[alt]:not([alt=""])').count()) === 9)
const gal = page.locator('#clinic .galleryGrid button')
check('Clinic gallery: six distinct photos with alt text', (await gal.count()) === 6 && new Set(await page.locator('#clinic .galleryGrid img').evaluateAll((els) => els.map((e) => e.getAttribute('alt')))).size === 6)
await page.locator('.portrait img').scrollIntoViewIfNeeded()
await page.waitForFunction(() => { const e = document.querySelector('.portrait img'); return e && e.complete && e.naturalWidth > 0 }, null, { timeout: 8000 }).catch(() => {})
check('Doctor photo in the profile (genuine photo, named alt)', (await page.locator('.portrait img').getAttribute('alt')).startsWith('Dr. Anandharaj') && (await page.locator('.portrait img').evaluate((e) => e.complete && e.naturalWidth > 0)))
check('Client bio on the homepage', (await page.locator('#doctor .lead').innerText()).includes('He has served in Coimbatore and Palani in Tamil Nadu, and Dehradun and Mussoorie in Uttarakhand.'))
check('9 years’ experience credential', (await page.locator('#doctor .creds').innerText()).includes('9 years’ experience'))
check('Old service names gone', !/Back and neck movement|Shoulder and joint movement|Everyday mobility|Strength training/.test(await page.locator('body').innerText()) && !(await page.locator('h3, .siteFooter a, .opt', { hasText: /^After surgery$/ }).count()))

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
await page.goto(BASE + '/appointment', { waitUntil: 'networkidle' })
const chips = await page.locator('.opts[aria-label=Treatment] .opt').allInnerTexts()
check('Booking chips: nine services, then “Not sure / general” last', chips.length === 10 && chips.at(-1) === 'Not sure / general' && chips[0] === 'Joints Pain Management', chips.join(' | '))
check('“Not sure / general” selected by default', (await page.locator('.opts[aria-label=Treatment] .opt[aria-checked=true]').innerText()) === 'Not sure / general')
await page.goto(BASE + '/appointment?service=sports', { waitUntil: 'networkidle' })
check('Old ?service= slug still preselects', (await page.locator('.opts[aria-label=Treatment] .opt[aria-checked=true]').innerText()) === 'Returning to Sport')
await page.goto(BASE + '/appointment?service=returning-to-sport', { waitUntil: 'networkidle' })
check('?service= preselects service', (await page.locator('.opts[aria-label=Treatment] .opt[aria-checked=true]').innerText()) === 'Returning to Sport')
check('Free consultation on booking card + page intro', (await page.locator('.bookOffer').innerText()).includes('Free physiotherapy consultation') && (await page.locator('.banner .lead').innerText()).startsWith('Free physiotherapy consultation'))
await page.waitForTimeout(400)
await page.getByRole('button', { name: /Book on WhatsApp/ }).click()
const errCount = await page.locator('.bookCard .err').count()
check('Home visit areas on home care page', await (async () => { const p2 = await page.context().newPage(); await p2.goto(BASE + '/treatments/home-care-physiotherapy'); const t = await p2.locator('.homeAreas').innerText(); await p2.close(); return t.includes('Singasandra') && t.includes('Sarjapura Road') })())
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
await page.getByRole('radio', { name: '6:30 PM – 7:30 PM' }).click()
check('1-hour session: next half-hour shown as covered', (await page.locator('.sessionNote').innerText()).includes('6:30 PM – 7:30 PM') && (await page.locator('.slots .opt.covered').innerText()).trim() === '7:00 PM' && (await page.locator('.slots .opt').allInnerTexts()).at(-1).trim() === '9:00 PM')
check('Paediatric conditions updated', await (async () => { const p2 = await page.context().newPage(); await p2.goto(BASE + '/treatments/paediatric-physiotherapy'); const t = await p2.locator('main').innerText(); await p2.close(); return t.includes('cerebral palsy, muscular dystrophy or developmental delay') && t.includes('Specific sports training and cupping therapy') && !t.includes('Muscle weakness or stiffness affecting play') })())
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
  waText.includes('*Preferred time:* 6:30 PM – 7:30 PM (1-hour session)') && waText.includes('*Service:* Returning to Sport') && waText.includes('*Message:* Evenings work best.') && waText.includes('*Preferred date:*'),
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

/* ── Doctor page ── */
await page.goto(BASE + '/dr-anandharaj', { waitUntil: 'domcontentloaded' })
const docText = await page.locator('main').innerText()
check('Doctor page: client bio, old intro removed', docText.includes('It is led by Dr. Anandharaj, a senior physiotherapist.') && !docText.includes('is the physiotherapist at Regain'))
const docLinks = await page.locator('.docSec a.link[href^="/treatments/"]').allInnerTexts()
check('Doctor page lists the nine services', docLinks.length === 9 && !docLinks.includes('Not sure / general'), docLinks.join(' | '))
const person = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) => JSON.parse(t)).find((d) => d['@type'] === 'Person')
check('Person schema job title', person?.jobTitle === 'Senior physiotherapist' && !JSON.stringify(person).includes('Dehradun'))

/* ── Service pages ── */
const NEW_SLUGS = ['joint-pain-management', 'post-surgical-rehabilitation', 'sports-injury', 'returning-to-sport', 'neuro-rehabilitation', 'paediatric-physiotherapy', 'geriatric-physiotherapy', 'muscular-physiotherapy', 'home-care-physiotherapy']
const LEGACY = { 'joint-muscle': 'joint-pain-management', 'post-operative': 'post-surgical-rehabilitation', sports: 'returning-to-sport', exercise: 'neuro-rehabilitation', mobility: 'geriatric-physiotherapy', 'back-neck': 'muscular-physiotherapy' }
for (const [from, to] of Object.entries(LEGACY)) {
  const r = await page.goto(`${BASE}/treatments/${from}`, { waitUntil: 'domcontentloaded' })
  const first = r.request().redirectedFrom()
  check(`Old URL /treatments/${from} → 308 → /${to}`, r.status() === 200 && page.url().endsWith(`/treatments/${to}`) && !!first && (await first.response()).status() === 308)
}
for (const slug of NEW_SLUGS) {
  const r = await page.goto(`${BASE}/treatments/${slug}`, { waitUntil: 'domcontentloaded' })
  const h1 = await page.locator('h1').count()
  const can = await page.locator('link[rel=canonical]').getAttribute('href')
  const crumbs = (await page.locator('script[type="application/ld+json"]').allTextContents()).some((t) => t.includes('BreadcrumbList'))
  const svc = (await page.locator('script[type="application/ld+json"]').allTextContents()).some((t) => t.includes('"Service"'))
  check(`Service page /treatments/${slug}`, r.status() === 200 && h1 === 1 && can.endsWith(slug) && crumbs && svc)
}
await page.screenshot({ path: `${SHOTS}/service-page.png` })
const titles = new Set()
for (const p of ['/', '/about', '/treatments', '/dr-anandharaj', '/faqs', '/contact', '/appointment', '/first-visit', '/privacy', '/treatments/returning-to-sport'])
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
for (const p of ['/sitemap.xml', '/robots.txt', '/opengraph-image', '/icon.png', '/apple-icon.png', '/brand/regain-logo.png']) check(`${p} served`, (await page.goto(BASE + p)).status() === 200)
const old = await page.goto(BASE + '/treatments/back-neck.html')
check('Legacy .html URLs redirect', old.url().endsWith('/treatments/muscular-physiotherapy') && old.status() === 200)
const sm = await (await page.goto(BASE + '/sitemap.xml')).text()
check('Sitemap lists the nine services only', NEW_SLUGS.every((s) => sm.includes(`/treatments/${s}<`)) && !Object.keys(LEGACY).some((s) => sm.includes(`/treatments/${s}<`)))

/* ── Responsive / mobile ── */
for (const w of [320, 375, 414, 768, 1024, 1280, 1920]) {
  const m = await browser.newContext({ viewport: { width: w, height: 800 }, deviceScaleFactor: 1 })
  const mp = await m.newPage()
  let overflow = []
  for (const p of ['/', '/appointment', '/treatments/muscular-physiotherapy', '/dr-anandharaj']) {
    await mp.goto(BASE + p, { waitUntil: 'networkidle' })
    const o = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (o > 1) overflow.push(`${p}:+${o}px`)
    // html clips sideways overflow, so also measure real content edges (the booking-card bug was hidden that way).
    const sticking = await mp.evaluate(() => [...document.querySelectorAll('.wrap, .bookCard, .bookCard .in, .bookSubmit, .slots, .fact, .pill, .svc, h1, h2')]
      .filter((e) => e.getBoundingClientRect().right > innerWidth + 1).map((e) => `${e.className || e.tagName}→${Math.round(e.getBoundingClientRect().right)}`))
    if (sticking.length) overflow.push(`${p}: ${sticking.slice(0, 3).join(', ')}`)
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
check('Content visible without JavaScript', (await np.locator('.svc:not(.ctaCard) h3').count()) === 9 && (await np.locator('h1').isVisible()))
await nojs.close()

check('No console / CSP errors', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '))
await browser.close()
const failed = results.filter((r) => !r.ok)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
process.exit(failed.length ? 1 : 0)
