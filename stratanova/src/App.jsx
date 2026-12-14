import { useEffect, useRef, useState } from 'react';

const img = (n) => `/img/${n}.webp`;
const PHONE = '+27 61 648 8060'; // confirm with Marc (live site shows +27 64 520 7469)
const TEL = `tel:${PHONE.replace(/\s/g, '')}`;
const WA = 'https://wa.me/27616488060';

const Arrow = ({ up }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
    <path d={up ? 'M6 14L14 6M7 6h7v7' : 'M4 10h11M11 5l5 5-5 5'} stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Btn = ({ children, tone = 'gold', href = '#quote' }) => (
  <a className={`btn btn--${tone}`} href={href}>
    <span>{children}</span>
    <i><Arrow /></i>
  </a>
);

const Pill = ({ children, dark }) => (
  <span className={`pill ${dark ? 'pill--dark' : ''}`}>
    <img src={dark ? '/brand/icon-white-gold.svg' : '/brand/icon-full-color.svg'} alt="" />
    {children}
  </span>
);

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Counts "9.3 ha" up from 0, keeping the unit and decimals.
function countUp(el) {
  const [, num, unit] = el.dataset.count.match(/^([\d.]+)(.*)$/);
  const end = parseFloat(num), dec = (num.split('.')[1] || '').length;
  if (reduced()) return;
  const t0 = performance.now();
  const tick = (t) => {
    const p = Math.min(1, (t - t0) / 1600), v = end * (1 - Math.pow(1 - p, 3));
    el.textContent = v.toFixed(dec) + unit;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// One observer for every [data-reveal] block; each section picks its own reveal style in CSS.
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), e.target.querySelectorAll('[data-count]').forEach(countUp), io.unobserve(e.target))),
      { threshold: 0, rootMargin: '0px 0px -12% 0px' } // ratio thresholds miss tall blocks on phones
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// Words light up one by one as the statement scrolls through the middle of the screen.
function useWordFill(ref) {
  useEffect(() => {
    const el = ref.current;
    const words = [...el.querySelectorAll('span')];
    if (reduced()) return words.forEach((w) => w.classList.add('lit'));
    let raf = 0;
    const run = () => {
      const r = el.getBoundingClientRect(), vh = innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.4)));
      const n = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('lit', i < n));
      raf = 0;
    };
    const on = () => raf || (raf = requestAnimationFrame(run));
    addEventListener('scroll', on, { passive: true }); run();
    return () => removeEventListener('scroll', on);
  }, [ref]);
}

const statement = 'StrataNova started inside a working permacrop farm in the Lowveld. The need for precise aerial information came first. The services followed. Today the same crew flies for forestry, mining, industry and infrastructure.';
const ticker = ['Aerial Application', 'Thermal Inspections', 'LiDAR & RGB Surveying', 'Mapping & 3D Models', 'Drone Media', 'SACAA Licensed'];
const stepPics = ['fn005-drone-spraying-orchard-canopy', 'service-spraying', 'service-mapping'];

const services = [
  ['01', 'Aerial Application', 'Crop spraying, spreading and broadcasting, and dam sealing, flown at the volume your adviser specifies.', 'service-spraying'],
  ['02', 'Thermal Inspections', '', 'service-imagery'],
  ['03', 'LiDAR & RGB Surveying', '', 'service-lidar'],
  ['04', 'Mapping & 3D Models', '', 'service-mapping'],
  ['05', 'Drone Media', '', 'service-media'],
];

const steps = [
  ['Tell us what is happening', 'Send a WhatsApp, call or use the form. A block with thrips, a dam losing water, a site to measure. Rough is fine.'],
  ['We plan and fly', 'A SACAA-licensed pilot checks the weather window and flies your site with the right drone and sensor.'],
  ['You get a clear answer', 'A treated block, a map, or a short report that says what we found and what to do next.'],
];

const industries = [
  ['Agriculture', 'Macadamia, citrus, avocado and mango. Spraying, spreading, thermal crop checks and block maps.', 'hero-poster', ['Crop spraying', 'Thermal', 'Mapping']],
  ['Forestry', 'Canopy and volume data, tree heights and access maps for plantations.', 'service-media', ['LiDAR', 'Mapping']],
  ['Mining', 'Dam sealing without draining, stockpile volumes and site maps.', 'fn001-drone-applying-damit-over-dam', ['Dam sealing', 'Mapping']],
  ['Industrial', 'Thermal checks of solar, roofs and plant from the air.', 'fn006-rgb-aerial-rooftop-solar-nelspruit', ['Thermal', 'Drone media']],
  ['Infrastructure', 'Lines, roads and surveys with LiDAR and RGB data.', 'service-lidar', ['LiDAR', 'Surveying']],
];

const notes = [
  ['Crop spraying', 'Drone spraying mature macadamias for a 100 L/ha thrips treatment', 'Hazyview  ·  9.3 ha', 'fn002-drone-spraying-macadamias'],
  ['Thermal inspection', 'Seeing what RGB cannot show: thermal inspection of rooftop solar', 'Nelspruit  ·  12 min flight', 'service-imagery'],
  ['Dam sealing', 'Sealing a wash plant dam without stopping operations', 'Middelburg  ·  Coal mine', 'fn001-drone-applying-damit-over-dam'],
];

export default function App() {
  useReveal();
  const [step, setStep] = useState(0);
  const [ind, setInd] = useState(0);
  const [svc, setSvc] = useState(0);
  const cur = industries[ind];
  const fillRef = useRef(null);
  useWordFill(fillRef);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const on = () => setStuck(scrollY > 760);
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  return (
    <>
      {/* STICKY NAV after the hero */}
      <header className={`sticky ${stuck ? 'on' : ''}`} aria-hidden={!stuck}>
        <a href="/"><img src="/brand/logo-white-gold.svg" alt="StrataNova" /></a>
        <nav>{['Services', 'Industries', 'Field Notes', 'Contact'].map((l) => <a key={l} href={`#${l.toLowerCase().replace(' ', '-')}`}>{l}</a>)}</nav>
        <Btn>Request a quote</Btn>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero__card" style={{ backgroundImage: `url(${img('service-spraying')})` }}>
          <header className="nav">
            <a href="/" className="nav__logo"><img src="/brand/logo-white-gold.svg" alt="StrataNova" /></a>
            <nav className="nav__links">
              {['Services', 'Industries', 'Field Notes', 'About', 'Contact'].map((l) => <a key={l} href={`#${l.toLowerCase().replace(' ', '-')}`}>{l}</a>)}
            </nav>
            <div className="nav__right">
              <a className="nav__phone" href={TEL}>{PHONE}</a>
              <Btn tone="white">Request a quote</Btn>
            </div>
          </header>
          <div className="hero__copy">
            <Pill dark>SACAA licensed  ·  Mbombela, Lowveld</Pill>
            <h1 className="t1">Precision<br />from the air.</h1>
            <div className="hero__row">
              <Btn>Request a quote</Btn>
              <p className="hero__sub">Crop spraying, thermal, LiDAR, mapping and drone media across Mpumalanga.</p>
            </div>
          </div>
          <a className="hero__job" href="#field-notes">
            <img src={img('fn002-drone-spraying-macadamias')} alt="Agras drone spraying macadamias near Hazyview" />
            <span>
              <b className="gold">Latest job  ·  Hazyview</b>
              <strong>9.3 ha thrips treatment in mature macadamias</strong>
              <em>Read the field note →</em>
            </span>
          </a>
        </div>
        <div className="hero__notch">
          <div className="badge">
            <svg viewBox="0 0 240 240" className="badge__ring" aria-hidden="true">
              <defs><path id="ring" d="M120,120 m-94,0 a94,94 0 1,1 188,0 a94,94 0 1,1 -188,0" /></defs>
              <text><textPath href="#ring" textLength="580">SACAA LICENSED • SACAA LICENSED •</textPath></text>
            </svg>
            <img src="/brand/icon-white-gold.svg" alt="" />
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="proof wrap" data-reveal="up">
        <Pill>Proof from real Lowveld jobs</Pill>
        <div className="proof__row">
          {[['9.3 ha', 'sprayed in one thrips treatment near Hazyview'], ['100 L', 'per hectare through a 10 m macadamia canopy'], ['12 min', 'thermal flight that found the faulty panels'], ['5', 'industries served from Mbombela']].map(([a, b]) => (
            <div key={a}><span className="t1 green" data-count={a}>{a}</span><p className="muted">{b}</p></div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="about wrap" id="about">
        <div className="about__top" data-reveal="up">
          <div><Pill>Who we are</Pill><h2 className="t1 green">Built in an orchard,<br />not a boardroom.</h2></div>
        </div>
        <div className="about__story">
          <p className="statement t2" ref={fillRef}>{statement.split(' ').map((w, i) => <span key={i}>{w} </span>)}</p>
          <Btn tone="green" href="#about">Our story</Btn>
        </div>
        <div className="about__photos" data-reveal="clip">
          <div className="ph ph--wide" style={{ backgroundImage: `url(${img('hero-poster')})` }}><img className="el el--bl" src="/brand/el02.svg" alt="" /></div>
          <div className="ph ph--tall" style={{ backgroundImage: `url(${img('fn005-drone-spraying-orchard-canopy')})` }} />
          <div className="chip"><span className="t2 green">SACAA</span><b className="green">licensed operator, every flight</b></div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[0, 1].map((k) => ticker.map((t) => <span key={k + t} className="t2"><img src="/brand/icon-full-color.svg" alt="" />{t}</span>))}
        </div>
      </div>

      {/* SERVICES */}
      <section className="services" id="services">
        <div className="services__card">
          <div className="services__head" data-reveal="up">
            <div><Pill dark>Our services</Pill><h2 className="t1 white">Five ways we work from the air.</h2></div>
            <div className="services__intro"><p className="t3 white soft">One SACAA-licensed crew, the right drone and sensor for the job, and a clear answer at the end.</p><Btn>All services</Btn></div>
          </div>
          <div className="bento" data-reveal="stagger">
            {services.map(([n, name, sub, pic], i) => (
              <a key={n} href="#services" className={`svc ${i === 0 ? 'svc--big' : ''}`} style={{ backgroundImage: `url(${img(pic)})` }}>
                <span className="glass">
                  <span><b className="gold">{n}</b><strong className={i === 0 ? 't2' : 't3'}>{name}</strong>{sub && <em>{sub}</em>}</span>
                  <i className="circ circ--gold"><Arrow up /></i>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how wrap">
        <div className="how__photo" data-reveal="left">
          {stepPics.map((p, i) => <div key={p} className={`how__pic ${step === i ? 'on' : ''}`} style={{ backgroundImage: `url(${img(p)})` }} />)}
          <span className="how__count t1">0{step + 1}</span>
          <span className="sticker"><b className="t3 green">1 business day</b><span className="muted">to reply with a plan and a price</span></span>
        </div>
        <div className="how__steps" data-reveal="up">
          <Pill>How it works</Pill>
          <h2 className="t2 green">From one WhatsApp<br />to a clear answer.</h2>
          {steps.map(([t, b], i) => (
            <button key={t} className={`step ${step === i ? 'open' : ''}`} onClick={() => setStep(i)} aria-expanded={step === i}>
              <span className="step__row"><b className="t3">0{i + 1}</b><strong className="t3">{t}</strong><i className="circ">{step === i ? '–' : '+'}</i></span>
              <span className="step__body muted"><span>{b}</span></span>
            </button>
          ))}
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="industries" id="industries">
        <div className="industries__head" data-reveal="up">
          <Pill>Industries</Pill>
          <h2 className="t2 green center">Started in an orchard.<br />Now flying for five industries.</h2>
          <div className="tabs" role="tablist">
            {industries.map(([n], i) => <button key={n} role="tab" aria-selected={ind === i} className={ind === i ? 'on' : ''} onClick={() => setInd(i)}>{n}</button>)}
          </div>
        </div>
        <div className="stage" data-reveal="scale">
          <div className="peek peek--l" style={{ backgroundImage: `url(${img(industries[(ind + 4) % 5][2])})` }} />
          <div className="slide" key={ind} style={{ backgroundImage: `url(${img(cur[2])})` }}>
            <div className="slide__card glass-dark">
              <b className="gold">0{ind + 1} / 05</b>
              <h3 className="t2 white">{cur[0]}</h3>
              <p className="white soft">{cur[1]}</p>
              <div className="tags">{cur[3].map((t) => <span key={t}>{t}</span>)}</div>
              <Btn>{cur[0]} services</Btn>
            </div>
            <div className="slide__arrows">
              <button className="circ circ--white" aria-label="Previous" onClick={() => setInd((ind + 4) % 5)}><span style={{ transform: 'scaleX(-1)', display: 'flex' }}><Arrow /></span></button>
              <button className="circ circ--gold" aria-label="Next" onClick={() => setInd((ind + 1) % 5)}><Arrow /></button>
            </div>
          </div>
          <div className="peek peek--r" style={{ backgroundImage: `url(${img(industries[(ind + 1) % 5][2])})` }} />
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="wrap cta-wrap">
        <div className="cta" data-reveal="scale" style={{ backgroundImage: `url(${img('service-spraying')})` }}>
          <img className="el el--bl big" src="/brand/el04.svg" alt="" />
          <img className="el el--tr big" src="/brand/el05.svg" alt="" />
          <h2 className="t2 white center">Spray window closing?<br />Get a drone on your block this week.</h2>
          <div className="cta__btns"><Btn>Request a quote</Btn><Btn tone="white" href={WA}>WhatsApp us</Btn></div>
        </div>
      </section>

      {/* FIELD NOTES */}
      <section className="notes wrap" id="field-notes">
        <div className="split-head" data-reveal="up">
          <div><Pill>Field Notes</Pill><h2 className="t1 green">Real jobs.<br />Real numbers.</h2></div>
          <div className="split-head__r"><p className="t3 muted">What we flew, what we found, and what it cost.</p><Btn tone="green" href="#field-notes">All field notes</Btn></div>
        </div>
        <div className="notes__row" data-reveal="stagger">
          {notes.map(([tag, title, meta, pic]) => (
            <a key={title} className="note" href="#field-notes">
              <span className="note__img" style={{ backgroundImage: `url(${img(pic)})` }}><span className="tag">{tag}</span></span>
              <strong className="t3">{title}</strong>
              <span className="note__meta"><span className="muted">{meta}</span><i className="circ circ--tint"><Arrow up /></i></span>
            </a>
          ))}
        </div>
      </section>

      {/* QUOTE */}
      <section className="quote wrap" id="contact">
        <div className="quote__l" data-reveal="left" id="quote">
          <Pill>Request a quote</Pill>
          <h2 className="t1 green">Tell us what is happening on your land.</h2>
          <p className="t3 muted">A few details and we come back with a plan and a price within one business day.</p>
          <dl>
            <dt>Call</dt><dd><a href={TEL}>{PHONE}</a></dd>
            <dt>Email</dt><dd><a href="mailto:info@stratanova.co.za">info@stratanova.co.za</a></dd>
            <dt>WhatsApp</dt><dd><a href={WA}>Message us any time</a></dd>
          </dl>
        </div>
        <form className="form" data-reveal="up" onSubmit={(e) => e.preventDefault()}>
          <div className="form__row">
            <label>Name<input placeholder="Your name" required /></label>
            <label>Phone or WhatsApp<input placeholder="+27" type="tel" required /></label>
          </div>
          <fieldset>
            <legend>Service</legend>
            <div className="chips">
              {['Aerial Application', 'Thermal', 'LiDAR & RGB', 'Mapping', 'Drone Media'].map((s, i) => (
                <button type="button" key={s} className={svc === i ? 'on' : ''} onClick={() => setSvc(i)}>{s}</button>
              ))}
            </div>
          </fieldset>
          <div className="form__row">
            <label>Farm or site location<input placeholder="Town or farm name" /></label>
            <label>Hectares or site size<input placeholder="e.g. 12 ha" /></label>
          </div>
          <label>What is happening?<textarea rows="4" placeholder="Thrips in block 4, a dam losing water, a site to map..." /></label>
          <button className="btn btn--green btn--full" type="submit"><span>Send request</span><i><Arrow /></i></button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer__card">
          <div className="footer__top">
            <div><h2 className="t2 white">A new layer<br />of perspective.</h2><Btn>Request a quote</Btn></div>
            <div className="footer__cols">
              {[
                ['Services', ['Aerial Application', 'Thermal Inspections', 'LiDAR & RGB Surveying', 'Mapping & 3D Models', 'Drone Media'].map((x) => [x, '#services'])],
                ['Company', [['Industries', '#industries'], ['Field Notes', '#field-notes'], ['About', '#about'], ['Contact', '#contact']]],
                ['Contact', [[PHONE, TEL], ['info@stratanova.co.za', 'mailto:info@stratanova.co.za'], ['WhatsApp', WA], ['Mbombela, Lowveld', '#contact']]],
              ].map(([h, items]) => (
                <div key={h}><b className="gold">{h}</b>{items.map(([x, href]) => <a key={x} href={href}>{x}</a>)}</div>
              ))}
            </div>
          </div>
          <div className="footer__logo" data-reveal="clip"><img src="/brand/logo-white-gold.svg" alt="StrataNova" /></div>
          <div className="footer__bot"><span>© 2026 StrataNova. SACAA-licensed drone operator.</span><span>Privacy  ·  Terms</span></div>
        </div>
      </footer>

      {/* Mobile action bar */}
      <div className="mbar">
        <a href={TEL}>Call</a>
        <a href={WA}>WhatsApp</a>
        <a className="on" href="#quote">Get a quote</a>
      </div>
    </>
  );
}
