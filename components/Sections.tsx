import Link from 'next/link'
import { clinic, maps, whatsappHref } from '@/lib/site'
import { googleReviews } from '@/lib/reviews'
import type { Faq } from '@/lib/services'
import { breadcrumbSchema } from '@/lib/schema'
import { JsonLd } from './JsonLd'
import { MapEmbed } from './MapEmbed'
import { Award, Calendar, Chat, Clock, Heart, MapPin, Navigation, Phone, Plus, Star, User, WhatsApp } from './Icons'

/* ── Inner page banner with breadcrumb navigation + BreadcrumbList schema ── */
export function PageBanner({ kicker, title, lead, crumbs }: { kicker: string; title: React.ReactNode; lead?: string; crumbs: { name: string; path: string }[] }) {
  const trail = [{ name: 'Home', path: '/' }, ...crumbs]
  return (
    <section className="banner">
      <JsonLd data={breadcrumbSchema(trail)} />
      <div className="ripple" aria-hidden><i /><i /><i /></div>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            {trail.map((c, i) => (
              <li key={c.path}>{i < trail.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>
            ))}
          </ol>
        </nav>
        <div className="kicker" style={{ marginTop: 18 }}>{kicker}</div>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  )
}

/* ── Contact actions row ── */
export function ContactButtons({ loc, light = false }: { loc: string; light?: boolean }) {
  const cls = light ? 'btn ghostLight' : 'btn secondary'
  return (
    <div className="btnRow">
      <Link className={`btn ${light ? 'white' : 'primary'} magnetic`} href="/appointment" data-track="appointment_cta_click" data-loc={loc}>
        <Calendar size={18} /> Book an Appointment
      </Link>
      <a className={cls} href={clinic.telHref} data-track="phone_click" data-loc={loc}><Phone size={18} /> Call</a>
      <a className={cls} href={whatsappHref()} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc={loc}><WhatsApp size={18} /> WhatsApp</a>
    </div>
  )
}

/* ── Professional physiotherapist profile ── */
export function DoctorPortrait() {
  const d = clinic.doctor
  return (
    <div className="portraitFrame" data-reveal="scale">
      <div className="portraitInner">
        {d.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={d.photo} alt={`${d.name}, ${d.qualification}, physiotherapist at ${clinic.name}`} />
        ) : (
          <div className="monogram" aria-hidden>
            <div>
              <b>A</b>
              <span>{d.name}</span>
            </div>
          </div>
        )}
      </div>
      <div className="chip credential">
        <span className="ico"><Award size={20} /></span>
        <span>{d.qualification}<small>Bachelor of Physiotherapy</small></span>
      </div>
    </div>
  )
}

export function ProfileSection() {
  const d = clinic.doctor
  return (
    <section className="profileSection blockpad" aria-labelledby="profile-title">
      <div className="wrap profileGrid">
        <DoctorPortrait />
        <div data-reveal>
          <div className="kicker">Your physiotherapist</div>
          <h2 id="profile-title">Meet <em>{d.name}</em></h2>
          <div className="profileMeta">
            <span className="badge"><Award size={16} /> {d.qualification} — Bachelor of Physiotherapy</span>
            <span className="badge"><MapPin size={16} /> {clinic.locality}, {clinic.city}</span>
          </div>
          <p className="lead">
            {d.name} is the physiotherapist at {clinic.name}. At Regain, the conversation starts with what you want to do again — walking to work, playing a favourite sport or simply reaching a high shelf.
          </p>
          <p className="quote">
            Care is planned around <em>your goals</em>, your routine and a clear explanation of each step.
          </p>
          <div className="btnRow">
            <Link className="btn primary magnetic" href="/appointment" data-track="appointment_cta_click" data-loc="profile_section"><Calendar size={18} /> Book with {d.name}</Link>
            <Link className="btn secondary" href="/dr-anandharaj">View full profile</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Why choose Regain (factual, no unverified claims) ── */
const WHY = [
  { icon: User, title: 'Know your physiotherapist', text: `Meet ${clinic.doctor.name}, ${clinic.doctor.qualification}, and discuss what you want to achieve.` },
  { icon: Clock, title: 'Open early & late', text: `Clinic timings ${clinic.hours.display}, so visits can fit around work and family.` },
  { icon: Heart, title: 'Personalised plans', text: 'Your plan is shaped around your goals and daily routine after an assessment.' },
  { icon: MapPin, title: 'Close to home', text: `Located on 1st Main Road, Sai Sree Layout, ${clinic.locality}.` },
]
export function WhySection() {
  return (
    <section className="blockpad" aria-labelledby="why-title">
      <div className="wrap">
        <div className="sectionHead center" data-reveal>
          <div className="kicker">Why choose Regain</div>
          <h2 id="why-title">Care close to <em>home</em></h2>
          <p className="lead" style={{ marginInline: 'auto' }}>A neighbourhood physiotherapy clinic in {clinic.locality}, focused on clear communication and personalised care.</p>
        </div>
        <div className="whyGrid">
          {WHY.map((w, i) => (
            <article className="why" key={w.title} data-reveal style={{ ['--d' as string]: `${i * 70}ms` }}>
              <span className="idx" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
              <span className="ico"><w.icon size={24} /></span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Google reviews: approved content only; otherwise links to Google ── */
export function ReviewsSection() {
  const r = googleReviews
  return (
    <section className="reviews blockpad" aria-labelledby="reviews-title">
      <div className="wrap reviewsGrid">
        <div data-reveal>
          <div className="kicker">Patient reviews</div>
          <h2 id="reviews-title">Read what patients say <em>on Google</em></h2>
          <p>Reviews are written by patients on the clinic’s Google Business Profile. We link to them directly so you can read every review in full.</p>
          <div className="btnRow">
            <a className="btn white" href={maps.search} target="_blank" rel="noopener" data-track="review_click" data-loc="read_reviews"><Star size={18} /> Read Google Reviews</a>
            <a className="btn ghostLight" href={maps.writeReview ?? maps.search} target="_blank" rel="noopener" data-track="review_click" data-loc="leave_review"><Chat size={18} /> Leave a Google Review</a>
          </div>
        </div>
        <div className="reviewPanel" data-reveal="scale">
          {r.rating && r.count ? (
            <div className="rating">
              <strong>{r.rating.toFixed(1)}</strong>
              <span className="stars" aria-label={`${r.rating} out of 5 stars`}>★★★★★</span>
              <span>{r.count} Google reviews</span>
            </div>
          ) : null}
          {r.reviews.length ? (
            <div className="reviewCards">
              {r.reviews.slice(0, 3).map((rv) => (
                <figure className="reviewCard" key={rv.author + rv.date}>
                  <span className="stars" aria-label={`${rv.rating} out of 5 stars`}>{'★'.repeat(rv.rating)}</span>
                  <blockquote><p>{rv.text}</p></blockquote>
                  <figcaption style={{ fontWeight: 700, marginTop: 8 }}>{rv.author} · <span className="note">{rv.date}</span></figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div>
              <h3>Visited Regain recently?</h3>
              <p>Sharing your experience on Google helps other people in {clinic.locality} find physiotherapy care nearby. Please avoid sharing private health details in public reviews.</p>
            </div>
          )}
          {(r.reviews.length > 0 || r.rating) && <p className="attribution">Source: Google reviews{r.asOf ? `, as of ${r.asOf}` : ''}.</p>}
        </div>
      </div>
    </section>
  )
}

/* ── FAQ ── */
export function FaqList({ items, title = <>Before your <em>visit</em></>, id = 'faq-title' }: { items: Faq[]; title?: React.ReactNode; id?: string }) {
  return (
    <section className="faqSection blockpad" aria-labelledby={id}>
      <div className="wrap faqGrid">
        <div data-reveal>
          <div className="kicker">FAQs</div>
          <h2 id={id}>{title}</h2>
          <p>Can’t find your answer? Call the clinic on <a className="link" href={clinic.telHref}>{clinic.phoneDisplay}</a>.</p>
          <Link className="link" href="/first-visit" style={{ display: 'inline-block', marginTop: 12 }}>First visit checklist</Link>
        </div>
        <div className="faq" data-reveal>
          {items.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <Plus size={20} />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Map + contact ── */
export function LocationSection({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <section className="blockpad" aria-labelledby="loc-title" id="location">
      <div className="wrap locationGrid">
        <div data-reveal>
          <div className="kicker">Find the clinic</div>
          <H id="loc-title" style={headingLevel === 3 ? { fontSize: 'clamp(2rem,3vw,3rem)' } : undefined}>Visit us in <em>{clinic.locality}</em></H>
          <div className="contactList">
            <div className="contactRow"><MapPin /><span>{clinic.fullAddress}<small>Clinic address</small></span></div>
            <a className="contactRow" href={clinic.telHref} data-track="phone_click" data-loc="location"><Phone /><span>{clinic.phoneDisplay}<small>Tap to call the clinic</small></span></a>
            <a className="contactRow" href={whatsappHref()} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="location"><WhatsApp size={22} /><span>WhatsApp {clinic.phoneDisplay}<small>Send us a message</small></span></a>
            <a className="contactRow" href={maps.directions} target="_blank" rel="noopener" data-track="directions_click" data-loc="location"><Navigation /><span>Get directions<small>Opens Google Maps</small></span></a>
          </div>
          <div className="hoursCard">
            <Clock size={22} style={{ color: 'var(--sea)' }} />
            <span><b>Clinic timings</b><br />{clinic.hours.display}</span>
          </div>
        </div>
        <div data-reveal="scale">
          <MapEmbed />
        </div>
      </div>
    </section>
  )
}

/* ── Closing call-to-action band ── */
export function CtaBand() {
  return (
    <section className="ctaBand blockpad" aria-labelledby="cta-title">
      <div className="wrap ctaInner">
        <div data-reveal>
          <div className="kicker">Regain Physiotherapy &amp; Rehab</div>
          <h2 id="cta-title">Ready to plan your <em>appointment?</em></h2>
          <p>{clinic.fullAddress} · {clinic.hours.display}</p>
        </div>
        <div data-reveal><ContactButtons loc="cta_band" light /></div>
      </div>
    </section>
  )
}
