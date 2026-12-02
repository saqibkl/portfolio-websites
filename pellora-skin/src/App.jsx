import { useEffect, useMemo, useState } from 'react'
import { useScrollMotion } from './useScrollMotion'

const DN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const SLOTS = ['8:30 am', '10:00 am', '11:30 am', '1:00 pm', '2:30 pm', '4:00 pm']
const TYPES = ['Video visit', 'In clinic', 'Full skin check']

const CONDITIONS = [
  ['Acne', 'Plans that work with your skin, from topicals to prescription care.', 'dark'],
  ['Eczema', 'Calm flare ups and build a routine that keeps them away.'],
  ['Rosacea', 'Ease redness and flushing with treatment and trigger plans.'],
  ['Skin checks', 'Head to toe mole and spot checks in clinic, once a year.', 'ink'],
  ['Psoriasis', 'Topicals, light therapy and biologics when you need them.'],
  ['Hair loss', 'Find the cause and slow it down with a clear plan.', 'ink'],
  ['Pigment', 'Melasma, dark spots and uneven tone, treated gently.'],
  ['Rashes', 'Fast answers for new rashes, hives and irritated skin.', 'dark'],
]
const STEPS = [
  ['Book in two minutes', 'Choose a video visit and a time that fits your week.'],
  ['Send a few photos', 'The app guides you to take clear, well lit photos of your skin.'],
  ['Meet your doctor', 'A 20 minute video call to talk it through and agree a plan.'],
  ['Pick up your plan', 'Prescriptions go to your pharmacy. Follow up by message any time.'],
]
const DOCTORS = [
  ['ME', 'Dr. Maya Ellison', 'Medical director. Acne, rosacea and skin of color.', 'var(--ap)', 'MD, FAAD. Board certified dermatologist', 14],
  ['JR', 'Dr. Jonah Reyes', 'Eczema, psoriasis and pediatric dermatology.', 'var(--sage)', 'MD, FAAD. Pediatric dermatology fellowship', 11],
  ['PK', 'Dr. Priya Kaur', 'Skin cancer screening and mole checks.', 'var(--clay)', 'MD, FAAD. Mohs surgery trained', 9],
]
const PLANS = [
  ['Video visit', '$79', 'per visit', ['20 minute video call', 'Prescriptions sent same day', '7 days of follow up messages'], 'Book video'],
  ['In clinic visit', '$129', 'per visit', ['Face to face at South Lamar', 'Biopsies and procedures on site', 'Most insurance accepted'], 'Book in clinic', true],
  ['Skin Plus', '$29', 'per month', ['Unlimited follow up messages', 'One video visit every quarter', '10% off skincare at the clinic'], 'Join Skin Plus'],
]
const GALLERY = [
  ['serum-hand.jpg', 'Pellora Skin evening serum ritual'],
  ['man-skincare.jpg', 'Pellora Skin morning routine'],
  ['door-sign.jpg', 'Pellora Skin clinic door sign'],
  ['business-card.jpg', 'Pellora Skin business cards'],
  ['app-icon-art.jpg', 'Pellora Skin app icon'],
  ['appointment-card.jpg', 'Pellora Skin appointment card'],
  ['labels.jpg', 'Pellora Skin serum and SPF labels'],
]
// one consistent 24px line-icon set, drawn in on reveal
const ICONS = [
  'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M8 10h.01M15 9h.01M11 15h.01',
  'M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11',
  'M4 15c3-6 13-6 16 0M7 18c2-3 8-3 10 0M12 4v4',
  'M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14M16 16l5 5',
  'M5 5h14v14H5zM9 9h6v6H9z',
  'M12 3v18M6 7c2 2 2 4 0 6M18 7c-2 2-2 4 0 6',
  'M12 3a9 9 0 1 0 0 18a5 5 0 0 1 0-18',
  'M4 12h4l2-5l4 10l2-5h4',
]
const INCLUDES = [
  ['M4 6h16v12H4zM8 10h8M8 14h5', 'A clear written plan', 'Your doctor sends a step by step plan after every visit.'],
  ['M6 4h12v16H6zM10 8h4M12 6v4', 'Prescriptions same day', 'Sent straight to the pharmacy you choose.'],
  ['M4 5h16v11H8l-4 4z', '7 days of messages', 'Ask follow up questions without booking again.'],
  ['M12 3l8 4v5c0 5-4 8-8 9c-4-1-8-4-8-9V7z', 'Cover checked first', 'We check your insurance before the visit.'],
]
const REVIEWS = [
  ['Dr. Ellison finally got my acne under control. The plan was simple and it actually worked.', 'Sofia', 'Acne'],
  ['Booked a video visit on my lunch break and had my prescription that afternoon.', 'Marcus', 'Eczema'],
  ['Calm clinic, no rush, and they checked my insurance before I even arrived.', 'Hannah', 'Skin check'],
  ['My rosacea flares are rare now. I like that I can message with questions all week.', 'Daniel', 'Rosacea'],
]
const FAQ = [
  ['Can a dermatologist really help over video?', 'Yes, for most conditions like acne, eczema, rosacea and rashes. If your doctor needs to see you in person, we book you into the clinic and take the video fee off.'],
  ['Who can book a video visit?', 'Anyone aged 12 and up who is in Texas at the time of the visit. Under 18s join with a parent or guardian.'],
  ['Do you take insurance?', 'We accept most major plans for in clinic visits. Video visits are a flat $79 and are often HSA and FSA eligible.'],
  ['How fast can I be seen?', 'Pick any open slot in the booking tool. Video and in clinic times show live.'],
  ['Where is the clinic?', '2100 South Lamar Blvd, Suite 210, Austin TX. Free parking behind the building.'],
]

function CountUp({ to, dec = 0 }) {
  return <span data-count={to} data-dec={dec}>{to.toFixed(dec)}</span>
}

function Header() {
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 80)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={'nav' + (solid ? ' solid' : '')}><div className="wrap">
      <a href="#top" aria-label="Pellora Skin home"><img src="/img/logo-white.svg" alt="Pellora Skin" /></a>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
      <ul id="primary-nav" className={menuOpen ? 'is-open' : ''} onClick={() => setMenuOpen(false)}><li><a href="#conditions">Conditions</a></li><li><a href="#online">Online visits</a></li><li><a href="#compare">Compare visits</a></li><li><a href="#doctors">Doctors</a></li><li><a href="#pricing">Pricing</a></li><li><a href="#faq">FAQ</a></li></ul>
      <a className="btn" href="#book">Book a visit</a>
    </div></header>
  )
}

const VISIT_OPTIONS = [
  { name: 'Video visit', title: 'Your space. The same thoughtful care.', intro: 'A convenient starting point for concerns your doctor can assess through photos and conversation.', price: '$79', rows: [['Best suited to', 'Acne, eczema, rosacea and follow up conversations'], ['Where you join', 'A private, well lit space anywhere in Texas'], ['What to prepare', 'Clear photos, your current products and a medication list'], ['Hands on care', 'Your doctor may recommend a clinic visit if an examination or procedure is needed']] },
  { name: 'In clinic', title: 'A closer look, in a calm space.', intro: 'Choose South Lamar when you need a hands on examination, a full skin check or an in person conversation.', price: '$129', rows: [['Best suited to', 'Mole checks, full skin checks and concerns needing a closer examination'], ['Where you join', 'Our South Lamar clinic in Austin'], ['What to prepare', 'Your insurance card, medication list and questions for your doctor'], ['Hands on care', 'Examinations, biopsies and procedures when appropriate; additional fees may apply']] },
]

function CompareVisits() {
  const [selected, setSelected] = useState(0)
  const visit = VISIT_OPTIONS[selected]
  return (
    <section className="compare" id="compare" aria-labelledby="compare-title"><div className="wrap">
      <div className="compare-intro rv">
        <p className="eyebrow">Find your fit</p>
        <h2 id="compare-title">Good care, two ways to meet.</h2>
        <p>Explore what each visit offers before you choose a time.</p>
        <div className="visit-switch" role="group" aria-label="Compare visit types">
          <span className="visit-slider" style={{ transform: 'translateX(' + selected * 100 + '%)' }} aria-hidden="true" />
          {VISIT_OPTIONS.map((option, i) => <button key={option.name} type="button" aria-pressed={selected === i} aria-controls="visit-details" onClick={() => setSelected(i)}>{option.name}</button>)}
        </div>
        <a className="btn dark" href="#book">Choose a time</a>
      </div>
      <div className="compare-card rv" id="visit-details" aria-live="polite" aria-atomic="true">
        <div key={selected} className="visit-content">
          <div className="visit-heading"><span>{visit.name}</span><p>{visit.price}<small>self pay / visit</small></p></div>
          <h3>{visit.title}</h3><p className="visit-description">{visit.intro}</p>
          <dl>{visit.rows.map(([label, detail], i) => <div key={label} style={{ '--row': i }}><dt>{label}</dt><dd>{detail}</dd></div>)}</dl>
        </div>
      </div>
    </div></section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return FAQ.map(([q, a], i) => (
    <div key={q} className={'qa' + (open === i ? ' open' : '')}>
      <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{q}<span className="x" aria-hidden="true">+</span></button>
      <div className="body"><div><p>{a}</p></div></div>
    </div>
  ))
}

function Chips({ items, value, onPick, className = '' }) {
  return (
    <div className={'chips ' + className}>
      {items.map((it, i) => (
        <button key={it.v} style={{ '--i': i }} type="button" disabled={it.disabled} aria-pressed={value === it.v} onClick={() => onPick(it.v)}>
          {it.label ?? it.v}
        </button>
      ))}
    </div>
  )
}

function Booking() {
  const days = useMemo(() => {
    const out = []
    for (let i = 1; out.length < 6 && i < 15; i++) {
      const x = new Date(); x.setDate(x.getDate() + i)
      if (x.getDay() === 0) continue
      out.push({ v: DN[x.getDay()] + ' ' + x.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), sat: x.getDay() === 6, label: <>{DN[x.getDay()]}<span>{x.getDate()}</span></> })
    }
    return out
  }, [])
  const [type, setType] = useState(TYPES[0])
  const [day, setDay] = useState(days[0].v)
  const [time, setTime] = useState(null)
  const [summary, setSummary] = useState('')
  const sat = days.find(d => d.v === day).sat
  // shortcut: fake availability pattern, swap for a real slots API when one exists
  const times = SLOTS.map((t, i) => ({ v: t, disabled: (sat && i > 2) || (i + day.length) % 4 === 0 }))
  const pickDay = v => { setDay(v); setTime(null); setSummary('') }
  const submit = e => {
    e.preventDefault()
    setSummary(time ? `${type} on ${day} at ${time}. We will text you to confirm.` : 'Pick a time to continue.')
  }
  return (
    <form className="book rv" id="book" onSubmit={submit}>
      <div className="book-head"><h3>Book a visit</h3>
      <small>Pick a visit type, a day and a time.</small></div>
      <fieldset><legend>Visit type</legend><Chips items={TYPES.map(v => ({ v }))} value={type} onPick={setType} /></fieldset>
      <fieldset><legend>Day</legend><Chips className="days" items={days} value={day} onPick={pickDay} /></fieldset>
      <fieldset><legend>Time</legend><Chips items={times} value={time} onPick={v => { setTime(v); setSummary('') }} /></fieldset>
      <button className="btn dark" type="submit">{time ? 'Book visit, ' + time : 'Book visit'}</button>
      <p className="summary" aria-live="polite">{summary}</p>
      <p className="rating"><span className="stars" aria-hidden="true">★★★★★</span> <b><CountUp to={4.9} dec={1} /></b> from 1,200+ patient reviews</p>
    </form>
  )
}


export default function App() {
  useScrollMotion()
  return (
    <>
      <a className="skip-link" href="#top">Skip to content</a>
      <div className="progress" aria-hidden="true" />
      <Header />

      <main id="top">
        <section className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="rv">
                <p className="eyebrow">Dermatology in Austin and across Texas</p>
                <h1 aria-label="Calm, clear skin care from real dermatologists.">{'Calm, clear skin care from real dermatologists.'.split(' ').map((w, i) => <span key={i} aria-hidden="true" className="w" style={{ '--i': i }}>{w}</span>)}</h1>
                <p className="lead">See a board certified dermatologist at our South Lamar clinic or on video from anywhere in Texas. Book a time that suits you online.</p>
                <ul className="tags"><li>Video or in clinic</li><li>Same week slots</li><li>Insurance accepted</li></ul>
              </div>
              <a className="btn hero-cta" href="#book">Book a visit</a>
            </div>
            <figure className="hero-visual"><img className="hero-img" data-speed="0.035" fetchPriority="high" src="/img/hero-woman.jpg" alt="Woman with calm, clear skin touching her cheek" /><figcaption><span>Thoughtful care. Everyday rituals.</span><span>In clinic / Online</span></figcaption></figure>
          </div>
        </section>

        <section className="book-band"><div className="wrap"><Booking /></div></section>

        <section className="cond" id="conditions"><div className="wrap">
          <p className="eyebrow rv" style={{ color: 'var(--ink)' }}>Conditions we treat</p>
          <h2 className="rv">From a stubborn breakout to a mole you are not sure about.</h2>
          <div className="grid">
            {CONDITIONS.map(([t, p, c], i) => (
              <div key={t} className={'card rv ' + (c || '')}>
                <span className="n">{String(i + 1).padStart(2, '0')}<svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d={ICONS[i]} /></svg></span><div><h3>{t}</h3><p>{p}</p></div>
              </div>
            ))}
          </div>
        </div></section>

        <section className="how" id="online"><div className="wrap">
          <div className="rv">
            <p className="eyebrow">How online visits work</p>
            <h2>A dermatologist, from your couch.</h2>
            <ol className="steps rv">
              {STEPS.map(([h, p], i) => <li key={h}><i>{i + 1}</i><div><h3>{h}</h3><p>{p}</p></div></li>)}
            </ol>
          </div>
          <div className="care-stack"><img className="how-phone rv" loading="lazy" src="/img/derm-consult.jpg" alt="Pellora dermatologist checking a patient's skin" /><img className="stack-card" loading="lazy" src="/img/appointment-card.jpg" alt="Pellora Skin appointment card" /></div>
        </div></section>

        <CompareVisits />

        <section className="gallery" id="brand-kit"><div className="wrap">
          <p className="eyebrow rv" style={{ color: 'var(--ink)' }}>The clinic</p>
          <h2 className="rv">Made to feel calm, from the door to the bottle.</h2>
          <div className="bento">
            {GALLERY.map(([src, alt], i) => <figure key={src} className={'tile rv' + (i ? '' : ' big')}><img loading="lazy" data-speed={i % 2 ? 0.04 : -0.04} src={'/img/' + src} alt={alt} /><figcaption><span>0{i + 1}</span>{alt.replace('Pellora Skin ', '')}</figcaption></figure>)}
          </div>
        </div></section>

        <section className="incl"><div className="wrap">
          <p className="eyebrow rv">What a visit includes</p>
          <h2 className="rv">More than a quick call.</h2>
          <div className="grid">
            {INCLUDES.map(([d, h, p], i) => (
              <div key={h} className="inc rv">
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d={d} /></svg>
                <h3>{h}</h3><p>{p}</p>
              </div>
            ))}
          </div>
        </div></section>

        <section className="docs" id="doctors"><div className="wrap">
          <p className="eyebrow rv" style={{ color: 'var(--ap)' }}>Our doctors</p>
          <h2 className="rv">Board certified, and good listeners.</h2>
          <div className="grid">
            {DOCTORS.map(([ini, n, p, bg, cred, yrs], i) => (
              <div key={n} className="doc-card rv">
                <div className="ph" style={{ background: bg }}>{ini}</div>
                <div className="tx"><h3>{n}</h3><p className="cred">{cred}</p><p>{p}</p><p className="yrs"><b><CountUp to={yrs} /></b> years in practice</p></div>
              </div>
            ))}
          </div>
        </div></section>

        <section className="reviews" aria-label="Patient reviews">
          <div className="wrap"><p className="eyebrow rv">Patient reviews</p><h2 className="rv">Rated <CountUp to={4.9} dec={1} /> by 1,200+ patients.</h2></div>
          <div className="marquee rv"><div className="track">
            {[...REVIEWS, ...REVIEWS].map(([q, n, c], i) => (
              <figure key={i} className="rev" aria-hidden={i >= REVIEWS.length}>
                <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
                <blockquote>{q}</blockquote>
                <figcaption><b>{n}</b> · {c}</figcaption>
              </figure>
            ))}
          </div></div>
        </section>

        <section className="price" id="pricing"><div className="wrap">
          <p className="eyebrow rv">Pricing</p>
          <h2 className="rv">Clear prices, before you book.</h2>
          <div className="grid">
            {PLANS.map(([h, amt, per, li, cta, hl], i) => (
              <div key={h} className={'plan rv' + (hl ? ' hl' : '')}>
                <h3>{h}</h3><div className="amt">{amt} <small>{per}</small></div>
                <ul>{li.map(x => <li key={x}>{x}</li>)}</ul>
                <a className={'btn' + (hl ? '' : ' dark')} href="#book">{cta}</a>
              </div>
            ))}
          </div>
          <p className="note rv">Using insurance? We check your cover before your visit, so there are no surprises.</p>
        </div></section>

        <section className="faq" id="faq"><div className="wrap">
          <div className="rv faq-side"><p className="eyebrow" style={{ color: 'var(--ev)' }}>FAQ</p><h2>Good questions.</h2><p>Still unsure? Talk to us before you book.</p><a className="btn dark" href="#book">Book a visit</a></div>
          <div className="rv"><Faq /></div>
        </div></section>

        <section className="clinic"><div className="wrap">
          <div className="rv">
            <p className="eyebrow">Visit the clinic</p>
            <h2>South Lamar, Austin.</h2>
            <dl>
              <div><dt>Address</dt><dd>2100 South Lamar Blvd, Suite 210, Austin TX</dd></div>
              <div><dt>Hours</dt><dd>Mon to Fri, 8 am to 6 pm. Sat, 9 am to 1 pm.</dd></div>
              <div><dt>Parking</dt><dd>Free, behind the building.</dd></div>
            </dl>
            <ul className="tags"><li>Most major plans</li><li>HSA and FSA</li><li>Self pay prices</li></ul>
          </div>
          <div className="map rv" aria-hidden="true"><i className="r1" /><i className="r2" /><i className="r3" /><span className="pin"><img src="/img/icon-white.svg" alt="" /></span><b>S Lamar Blvd</b></div>
        </div></section>

        <section className="cta"><div className="wrap rv">
          <h2>Your skin, looked after this week.</h2>
          <a className="btn dark" href="#book">Book a visit</a>
        </div></section>
      </main>

      <footer><div className="wrap">
        <div className="top">
          <div><img src="/img/logo-white.svg" alt="Pellora Skin" /><p>Dermatology in Austin and online across Texas.</p></div>
          <div><h4>Visit</h4><ul><li>2100 South Lamar Blvd</li><li>Suite 210, Austin TX</li><li>Mon to Fri, 8 am to 6 pm</li></ul></div>
          <div><h4>Contact</h4><ul><li><a href="tel:+15125550148">512 555 0148</a></li><li><a href="mailto:hello@pelloraskin.com">hello@pelloraskin.com</a></li></ul></div>
          <div><h4>More</h4><ul><li><a href="#pricing">Pricing</a></li><li><a href="#faq">FAQ</a></li></ul></div>
        </div>
        <div className="bottom"><span>&copy; 2026 Pellora Skin</span><a href="#brand-kit">Brand kit ?</a><span>Design by Saqib Kamal</span></div>
      </div></footer>
    </>
  )
}
