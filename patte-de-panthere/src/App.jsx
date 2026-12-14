import { useEffect, useState } from 'react'

const products = [
  { img: 'p-opera', name: 'Opera gloves', model: 'The Callas', colour: 'Bordeaux', price: 420, sizes: ['6.5', '7', '7.5', '8'], text: 'Elbow length nappa, silk lined, with the paw mark debossed inside the cuff.' },
  { img: 'p-wrist', name: 'Wrist gloves', model: 'The Rivoli', colour: 'Noir', price: 290, sizes: ['6.5', '7', '7.5', '8', '8.5'], text: 'A short glove in lambskin nappa, cashmere lined, with a hand finished three point back.' },
  { img: 'p-sleeve', name: 'Leather sleeves', model: 'The Garnier', colour: 'Bordeaux', price: 380, sizes: ['S', 'M', 'L'], text: 'A fingerless sleeve from wrist to upper arm, cut from one hide and closed by hand.' },
  { img: 'p-gauntlet', name: 'Gauntlets', model: 'The Vendôme', colour: 'Champagne', price: 340, sizes: ['6.5', '7', '7.5', '8'], text: 'A flared cuff in soft champagne nappa, unlined at the cuff so it falls like fabric.' },
]
const eur = (n) => `€${n.toLocaleString('en-IE')}`

const details = [
  { img: 'stitch', no: '01 / Materials', text: 'Nappa, soft as a second skin' },
  { img: 'tissue', no: '02 / The experience', text: 'Wrapped in tissue' },
  { img: 'emboss', no: '03 / Signature finish', text: 'The symbol, debossed' },
  { img: 'flatlay', no: '04 / Form', text: 'Cut to the elbow' },
]

const stories = [
  { img: 'swatches', title: 'The language of leather', text: 'How a single hide of nappa becomes an opera glove.' },
  { img: 'sleeve', title: 'A sleeve, not a coat', text: "Why the leather sleeve is the season's quiet statement." },
  { img: 'rider', title: 'The art of the cuff', text: 'The small finishes that turn a glove into a signature.' },
]

function Marquee({ words }) {
  const row = (
    <span className="mq-set">
      {words.map((w, i) => (
        <span key={i} className="mq-item">
          {w}
          <svg className="star" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 0C21.5 12 28 18.5 40 20 28 21.5 21.5 28 20 40 18.5 28 12 21.5 0 20 12 18.5 18.5 12 20 0Z" /></svg>
        </span>
      ))}
    </span>
  )
  return (
    <div className="marquee" aria-label={words.join(', ')}>
      <div className="mq-track" aria-hidden="true">{row}{row}</div>
    </div>
  )
}

function Intro() {
  const [gone, setGone] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setGone(true), 2300)
    return () => clearTimeout(t)
  }, [])
  if (gone) return null
  return (
    <div className="intro" aria-hidden="true">
      <img className="intro-mark" src="/img/symbol-champagne.svg" alt="" />
    </div>
  )
}

const swatch = { Bordeaux: '#460B13', Noir: '#0D0B0B', Champagne: '#DDD0C4' }

function Shop({ onAdd }) {
  const [i, setI] = useState(0)
  const [size, setSize] = useState(null)
  const p = products[i]
  const pick = (j) => { setI(j); setSize(null) }
  return (
    <section className="shop" id="shop" aria-label="Shop the Opera Edit">
      <div className="shop-stage" data-r="fade">
        <img key={p.img} className="shop-img" src={`/img/${p.img}.png`} alt={`${p.model} ${p.name.toLowerCase()} in ${p.colour.toLowerCase()}`} />
        <p className="eyebrow shop-no">Nº 0{i + 1} / 0{products.length}</p>
      </div>
      <div className="shop-info">
        <p className="eyebrow" data-r="up">The Opera Edit, Autumn Winter 2026</p>
        <ul className="shop-list" data-r="up" style={{ '--d': '.1s' }}>
          {products.map((q, j) => (
            <li key={q.img}>
              <button className={j === i ? 'on' : ''} onClick={() => pick(j)} aria-pressed={j === i}>
                <span className="title">{q.model}</span>
                <span className="eyebrow">{q.name}</span>
                <span className="body">{eur(q.price)}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="shop-detail" key={p.img}>
          <p className="body">{p.text}</p>
          <p className="eyebrow swatch-row"><i className="swatch" style={{ background: swatch[p.colour] }} /> Colour: {p.colour}</p>
          <div className="sizes" role="group" aria-label="Size">
            {p.sizes.map((s) => (
              <button key={s} className={size === s ? 'on' : ''} onClick={() => setSize(s)} aria-pressed={size === s}>{s}</button>
            ))}
          </div>
          <button className="btn solid" disabled={!size} onClick={() => onAdd(p, size)}>
            {size ? `Add to bag, ${eur(p.price)}` : 'Select a size'} <i>+</i>
          </button>
          <p className="eyebrow muted">Complimentary gift wrapping. Free returns within 30 days.</p>
        </div>
      </div>
    </section>
  )
}

function Details() {
  const [i, setI] = useState(0)
  return (
    <section className="dsplit" id="details" aria-label="Details and texture">
      <div className="dsplit-text">
        <p className="eyebrow" data-r="up">The Patte de Panthère signature</p>
        <ul className="dsplit-list" data-r="up" style={{ '--d': '.1s' }}>
          {details.map((d, j) => (
            <li key={d.img}>
              <button className={j === i ? 'on' : ''} onMouseEnter={() => setI(j)} onFocus={() => setI(j)} onClick={() => setI(j)}>
                <span className="eyebrow">{d.no}</span>
                <span className="title">{d.text}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="dsplit-img">
        {details.map((d, j) => (
          <img key={d.img} className={j === i ? 'on' : ''} src={`/img/${d.img}.jpg`} alt={j === i ? d.text : ''} loading="lazy" />
        ))}
      </div>
    </section>
  )
}

function Bag({ items, onClose, onRemove }) {
  const total = items.reduce((s, it) => s + it.price, 0)
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div className="veil" onClick={onClose}>
      <aside className="panel bag" role="dialog" aria-modal="true" aria-label="Your bag" onClick={(e) => e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Close">×</button>
        <h2 className="title">Your bag</h2>
        {items.length === 0 ? (
          <p className="body">Your bag is empty. Begin with the Opera Edit.</p>
        ) : (
          <ul className="bag-list">
            {items.map((it, i) => (
              <li key={i}>
                <img src={`/img/${it.img}.png`} alt="" />
                <div><p className="body">{it.model}</p><p className="eyebrow">{it.colour}, size {it.size}</p></div>
                <div className="bag-end"><p className="body">{eur(it.price)}</p><button className="eyebrow" onClick={() => onRemove(i)}>Remove</button></div>
              </li>
            ))}
          </ul>
        )}
        <div className="bag-foot">
          <p className="body"><span>Subtotal</span><span>{eur(total)}</span></p>
          <p className="eyebrow muted">Shipping and gift wrapping complimentary.</p>
          <a className="btn solid" href="#boutique" onClick={onClose}>Reserve in boutique <i>+</i></a>
        </div>
      </aside>
    </div>
  )
}

export default function App() {
  const [bag, setBag] = useState([])
  const [bagOpen, setBagOpen] = useState(false)
  const add = (p, size) => { setBag((b) => [...b, { ...p, size }]); setBagOpen(true) }

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.18, rootMargin: '0px 0px -6% 0px' }
    )
    document.querySelectorAll('[data-r]').forEach((el) => io.observe(el))

    return () => io.disconnect()
  }, [])

  return (
    <>
      <Intro />
      <div className="announce">Complimentary gift wrapping on every order</div>
      <header className="nav">
        <nav className="nav-links" aria-label="Main">
          <a href="#shop">Gloves</a>
          <a href="#shop">Sleeves</a>
          <a href="#atelier">Atelier</a>
          <a href="#journal">Journal</a>
        </nav>
        <a className="nav-mark" href="#top" aria-label="Patte de Panthère, home">
          <img src="/img/symbol-black.png" alt="" />
        </a>
        <div className="nav-right">
          <a href="#boutique" className="hide-sm">Search</a>
          <a href="#boutique" className="hide-sm">Account</a>
          <button className="bag-btn" onClick={() => setBagOpen(true)}>Bag ({bag.length})</button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <img className="hero-img" src="/img/glove.jpg" alt="A bordeaux opera glove laid on bordeaux paper" />
          <p className="eyebrow hero-meta l rise" style={{ '--d': '2.5s' }}>The Opera Edit<br />Autumn Winter 2026</p>
          <p className="eyebrow hero-meta r rise" style={{ '--d': '2.6s' }}>Nappa leather<br />Silk lined</p>
          <div className="hero-text">
            <h1 className="hero-line"><span className="rise" style={{ '--d': '2.2s' }}>Power,</span><span className="rise" style={{ '--d': '2.4s' }}>worn quietly.</span></h1>
            <p className="body rise" style={{ '--d': '2.6s' }}>Leather gloves and sleeves, made not for function but for presence.</p>
            <a className="btn light rise" style={{ '--d': '2.8s' }} href="#shop">Shop the Opera Edit <i>+</i></a>
          </div>
          <a className="hero-tag rise" style={{ '--d': '3s' }} href="#shop">
            <span className="eyebrow">Nº 01 · The Callas</span>
            <span>Opera gloves, Bordeaux</span>
            <span className="eyebrow">€420 · Shop now</span>
          </a>
          <div className="hero-foot eyebrow rise" style={{ '--d': '3.1s' }}>
            <span>Cut and sewn by hand in Paris</span>
            <span>Complimentary returns</span>
            <a href="#shop">Scroll to shop ↓</a>
          </div>
        </section>

        <Shop onAdd={add} />

        <section className="split" aria-label="The craft">
          <div className="split-img" data-r="wipe-r"><img src="/img/workbench.jpg" alt="Hands cutting maroon leather on a wooden workbench" loading="lazy" /></div>
          <div className="split-img" data-r="wipe-l" style={{ '--d': '.15s' }}><img src="/img/cuff.jpg" alt="A hand fastening a black leather glove" loading="lazy" /></div>
          <div className="split-ring" data-r="spin"><img src="/img/symbol-champagne.svg" alt="" /></div>
        </section>

        <section className="campaign maroon" id="atelier">
          <div className="campaign-text">
            <p className="eyebrow" data-r="up">Our atelier</p>
            <h2 className="display" data-r="lines">
              <span><span>Every pair,</span></span>
              <span><span style={{ '--d': '.12s' }}>cut by hand</span></span>
            </h2>
            <p className="body" data-r="up" style={{ '--d': '.25s' }}>One hide, one cutter, one pair at a time. Each glove passes through the same pair of hands from first cut to final press.</p>
            <a className="btn ghost" data-r="up" style={{ '--d': '.35s' }} href="#details">Discover the atelier <i>+</i></a>
          </div>
          <img className="campaign-model" data-r="fade" src="/img/hero.png" alt="A woman in a black dress wearing bordeaux opera gloves" loading="lazy" />
        </section>

        <section className="full" aria-label="Evening at the opera">
          <div className="full-img" data-r="zoom"><img src="/img/opera.jpg" alt="A woman in black gloves at the opera" loading="lazy" /></div>
        </section>

        <Details />

        <section className="statement champagne" id="gifting">
          <p className="eyebrow center" data-r="up">The atelier</p>
          <h2 className="display" data-r="lines">
            <span><span>One mark. <br className="sm" />One line.</span></span>
            <span><span style={{ '--d': '.12s' }}>One hand.</span></span>
          </h2>
          <p className="body center" data-r="up" style={{ '--d': '.3s' }}>Every piece is cut, stitched and finished in the atelier.<br className="lg" /> The symbol is pressed into the cuff, never printed.</p>
        </section>

        <section className="full" aria-label="A morning in Paris">
          <div className="full-img tall" data-r="curtain"><img src="/img/cafe.jpg" alt="A woman in a camel coat at a Paris cafe, maroon gloves on the table" loading="lazy" /></div>
        </section>

        <section className="journal" id="journal">
          <p className="eyebrow center" data-r="up">Stories and editorials</p>
          <div data-r="fade"><Marquee words={['Journal', 'Journal']} /></div>
          <ul className="stories">
            {stories.map((s, i) => (
              <li key={s.img} data-r="oval" style={{ '--d': `${i * 0.14}s` }}>
                <div className="oval photo"><img src={`/img/${s.img}.jpg`} alt="" loading="lazy" /></div>
                <h3>{s.title}</h3>
                <p className="body">{s.text}</p>
                <a className="link" href="#journal">Read story <i>+</i></a>
              </li>
            ))}
          </ul>
        </section>

        <section className="visit" id="boutique">
          <div className="visit-img" data-r="wipe-r"><img src="/img/shopfront.jpg" alt="The Patte de Panthère boutique with a maroon awning" loading="lazy" /></div>
          <div className="visit-text maroon" data-r="fade">
            <h2 className="title">Meet us<br />in person</h2>
            <p className="body">Try every glove before you choose. Our boutique keeps the full collection, a fitting service and gift wrapping while you wait.</p>
            <a className="link light" href="#boutique">Find the boutique <i>+</i></a>
          </div>
          <div className="visit-img" data-r="wipe-l" style={{ '--d': '.15s' }}><img src="/img/letter.jpg" alt="A gloved hand writing a letter with a maroon pen" loading="lazy" /></div>
        </section>
      </main>

      <footer className="footer maroon">
        <div className="foot-cols" data-r="up">
          <div><p className="eyebrow">Shop</p><a href="#shop">Opera gloves</a><a href="#shop">Wrist gloves</a><a href="#shop">Leather sleeves</a><a href="#shop">Gauntlets</a><a href="#gifting">Gift wrapping</a></div>
          <div><p className="eyebrow">Care</p><a href="#boutique">Size guide</a><a href="#boutique">Delivery</a><a href="#boutique">Returns</a><a href="#details">Leather care</a></div>
          <div><p className="eyebrow">House</p><a href="#atelier">Atelier</a><a href="#journal">Journal</a><a href="#boutique">Boutique</a><a href="#boutique">Contact</a></div>
        </div>
        <img className="foot-logo" data-r="up" style={{ '--d': '.15s' }} src="/img/logo-champagne.png" alt="Patte de Panthère" />
        <p className="foot-line title" data-r="up" style={{ '--d': '.3s' }}>The house of<br />the paw mark.</p>
        <div className="foot-base">
          <span>© 2026 Patte de Panthère</span>
          <span><a href="#top">Instagram</a><a href="#top">Pinterest</a><a href="#top">Newsletter</a></span>
        </div>
      </footer>
      {bagOpen && <Bag items={bag} onClose={() => setBagOpen(false)} onRemove={(i) => setBag((b) => b.filter((_, j) => j !== i))} />}
    </>
  )
}
