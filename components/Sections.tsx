import Image from 'next/image'
import Link from 'next/link'
import { clinic, maps, whatsappHref } from '@/lib/site'
import { googleReviews } from '@/lib/reviews'
import type { Faq } from '@/lib/services'
import { breadcrumbSchema } from '@/lib/schema'
import { JsonLd } from './JsonLd'
import { MapEmbed } from './MapEmbed'
import { HoursItem } from './Live'
import { Arrow, Award, Briefcase, Calendar, Chat, Clock, Gift, Heart, MapPin, Phone, Plus, Shield, Star, User, WhatsApp } from './Icons'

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
  const cls = light ? 'btn ghost' : 'btn glass'
  return (
    <div className="btnRow">
      <Link className={`btn ${light ? 'light' : 'primary'} magnetic`} href="/appointment" data-track="appointment_cta_click" data-loc={loc}>
        <Calendar size={18} /> Book an Appointment
      </Link>
      <a className={cls} href={clinic.telHref} data-track="phone_click" data-loc={loc}><Phone size={18} /> Call</a>
      <a className={cls} href={whatsappHref()} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc={loc}><WhatsApp size={18} className={light ? undefined : 'waIc'} /> WhatsApp</a>
    </div>
  )
}

/* ── Physiotherapist portrait: the genuine photo once supplied, otherwise a monogram (never a stock or AI image) ── */
export function DoctorPortrait() {
  const d = clinic.doctor
  return (
    <div className="portraitWrap" data-reveal="scale">
      <div className="portrait">
        {d.photo ? (
          <Image src={d.photo} alt={`${d.name}, ${d.qualification}, senior physiotherapist at ${clinic.name}`} fill sizes="(max-width: 1020px) 90vw, 460px" style={{ objectFit: 'cover', objectPosition: '50% 25%' }} />
        ) : (
          <div className="monogram" aria-hidden>
            <div>
              <b>A</b>
              <span>{d.name}</span>
            </div>
          </div>
        )}
        <i className="ring" aria-hidden />
      </div>
      <div className="floatCard q" aria-hidden>
        <span className="ico"><Award size={20} /></span>
        <div><b>{d.qualification}</b><span>Bachelor of Physiotherapy</span></div>
      </div>
      <div className="floatCard q2" aria-hidden>
        <span className="ico"><Heart size={20} /></span>
        <div><b>One-to-one care</b><span>Plans built around you</span></div>
      </div>
    </div>
  )
}

export function ProfileSection({ tinted = false, showBio = true }: { tinted?: boolean; showBio?: boolean }) {
  const d = clinic.doctor
  return (
    <section className={`docSec blockpad${tinted ? ' tinted' : ''}`} id="doctor" aria-labelledby="profile-title">
      <div className="wrap docGrid">
        <DoctorPortrait />
        <div data-reveal>
          <div className="kicker">Your physiotherapist</div>
          <h2 id="profile-title">Meet <em>{d.name}</em></h2>
          <div className="creds">
            <span className="cred"><Award size={17} /> {d.qualification} — Bachelor of Physiotherapy</span>
            <span className="cred"><Briefcase size={17} /> {d.experienceYears} years’ experience</span>
            <span className="cred"><MapPin size={17} /> {clinic.locality}, {clinic.city}</span>
          </div>
          {showBio && <p className="lead">{d.bio}</p>}
          <p className="docQuote">Care is planned around your goals, your routine and a clear explanation of each step.</p>
          <div className="btnRow">
            <Link className="btn primary magnetic" href="/appointment" data-track="appointment_cta_click" data-loc="profile_section"><Calendar size={18} /> Book with {d.name}</Link>
            <Link className="btn glass" href="/dr-anandharaj">Full profile <Arrow size={17} /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Why choose Regain (factual, no unverified claims) ── */
const WHY = [
  { icon: User, title: 'Know your physiotherapist', text: `Meet ${clinic.doctor.name}, ${clinic.doctor.qualification}, a ${clinic.doctor.title.toLowerCase()} with ${clinic.doctor.experienceYears} years of experience.` },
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

/* ── Google reviews: approved excerpts only; otherwise honest links to Google ── */
export function ReviewsSection() {
  const r = googleReviews
  const hasRating = !!(r.rating && r.count)
  return (
    <section className="reviews blockpad" id="reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="splitHead">
          <div data-reveal>
            <div className="kicker">Patient reviews</div>
            <h2 id="reviews-title">What patients say <em>on Google</em></h2>
          </div>
          <div className="gBadge" data-reveal>
            <span className="g"><Star size={22} style={{ color: '#f3b02b' }} fill="currentColor" /></span>
            {hasRating ? (
              <div>
                <b><strong>{r.rating!.toFixed(1)}</strong><span className="stars" aria-hidden>★★★★★</span></b>
                <span>{r.count} reviews on Google{r.asOf ? ` · as of ${r.asOf}` : ''}</span>
              </div>
            ) : (
              <div><b>Reviews on Google</b><span>Read them on the clinic’s Google profile</span></div>
            )}
          </div>
        </div>

        {r.reviews.length ? (
          <div className="rGrid">
            {r.reviews.slice(0, 3).map((rv, i) => (
              <figure className="rCard" key={rv.author + rv.date} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
                <span className="stars" aria-label={`${rv.rating} out of 5 stars`}>{'★'.repeat(rv.rating)}</span>
                <blockquote><p>{rv.text}</p></blockquote>
                <figcaption>{rv.author} <span>· {rv.date}</span></figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="rInvite">
            <div className="rCard" data-reveal>
              <span className="ico"><Star size={22} /></span>
              <h3>Read every review</h3>
              <p>Reviews are written by patients on the clinic’s Google Business Profile. We link to them so you can read each one in full.</p>
            </div>
            <div className="rCard" data-reveal style={{ ['--d' as string]: '80ms' }}>
              <span className="ico"><Chat size={22} /></span>
              <h3>Visited Regain recently?</h3>
              <p>Sharing your experience on Google helps people in {clinic.locality} find physiotherapy care nearby.</p>
            </div>
            <div className="rCard" data-reveal style={{ ['--d' as string]: '160ms' }}>
              <span className="ico"><Shield size={22} /></span>
              <h3>Keep it general</h3>
              <p>Please avoid sharing private health details in public reviews.</p>
            </div>
          </div>
        )}

        <div className="btnRow" data-reveal>
          <a className="btn light" href={maps.search} target="_blank" rel="noopener" data-track="review_click" data-loc="read_reviews"><Star size={18} /> Read Google Reviews</a>
          <a className="btn ghost" href={maps.writeReview ?? maps.search} target="_blank" rel="noopener" data-track="review_click" data-loc="leave_review"><Chat size={18} /> Leave a Google Review</a>
        </div>
        {(r.reviews.length > 0 || hasRating) && <p className="attribution">Source: Google reviews{r.asOf ? `, as of ${r.asOf}` : ''}.</p>}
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
          <p className="lead">Can’t find your answer? Call the clinic on <a className="link" href={clinic.telHref} data-track="phone_click" data-loc="faq">{clinic.phoneDisplay}</a>.</p>
          <Link className="link" href="/first-visit" style={{ display: 'inline-block', marginTop: 12 }}>First visit checklist</Link>
        </div>
        <div className="faq" data-reveal>
          {items.map((f, i) => (
            <details key={f.q} open={i === 0 || undefined}>
              <summary>
                {f.q}
                <span className="pm" aria-hidden><Plus size={18} /></span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Visit: address, contact, live hours and the map ── */
export function LocationSection({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <section className="visitSec blockpad" aria-labelledby="loc-title" id="location">
      <div className="wrap">
        <div data-reveal>
          <div className="kicker">Visit the clinic</div>
          <H id="loc-title" style={headingLevel === 3 ? { fontSize: 'clamp(2rem,3.6vw,3.2rem)', fontWeight: 800, letterSpacing: '-.045em', lineHeight: 1.04 } : undefined}>
            Find us in <em>{clinic.locality}</em>
          </H>
        </div>
        <div className="vGrid">
          <div className="vList">
            <a className="vItem" href={maps.directions} target="_blank" rel="noopener" data-track="directions_click" data-loc="location" data-reveal>
              <span className="ic"><MapPin size={22} /></span>
              <div><b>66, 1st Main Road, Sai Sree Layout</b><span>{clinic.locality}, {clinic.address.locality}, {clinic.address.region} – {clinic.address.postalCode}</span></div>
            </a>
            <a className="vItem" href={clinic.telHref} data-track="phone_click" data-loc="location" data-reveal style={{ ['--d' as string]: '60ms' }}>
              <span className="ic"><Phone size={22} /></span>
              <div><b>{clinic.phoneDisplay}</b><span>Tap to call the clinic</span></div>
            </a>
            <a className="vItem" href={whatsappHref()} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="location" data-reveal style={{ ['--d' as string]: '120ms' }}>
              <span className="ic waIc"><WhatsApp size={22} /></span>
              <div><b>WhatsApp the clinic</b><span>Quick questions welcome</span></div>
            </a>
            <HoursItem />
          </div>
          <div data-reveal="scale">
            <MapEmbed />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Closing call to action ── */
export function CtaBand() {
  return (
    <section className="ctaSec" aria-labelledby="cta-title">
      <div className="wrap">
        <div className="ctaBox" data-reveal>
          <div>
            <p className="ctaOffer"><Gift size={16} /> {clinic.offer}{clinic.offerTerms ? ` · ${clinic.offerTerms}` : ''}</p>
            <h2 id="cta-title">Ready to move <em>better?</em></h2>
            <p>Book a physiotherapy visit at {clinic.name}, {clinic.locality}. Open {clinic.hours.display}.</p>
          </div>
          <div className="ctaBtns">
            <Link className="btn light xl" href="/appointment" data-track="appointment_cta_click" data-loc="cta_band"><Calendar size={19} /> Book an Appointment</Link>
            <a className="btn ghost" href={clinic.telHref} data-track="phone_click" data-loc="cta_band"><Phone size={18} /> Call {clinic.phoneDisplay}</a>
            <a className="btn ghost" href={whatsappHref()} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="cta_band"><WhatsApp size={18} /> WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  )
}
