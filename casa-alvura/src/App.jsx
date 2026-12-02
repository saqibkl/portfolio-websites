import { useState, useRef, useEffect } from 'react'
import { useScrollMotion } from './useScrollMotion'

const ROOMS = [
  ['garden.jpg', 'Garden Room', 'Ground floor, French doors to the lemon trees. Sleeps 2.', 180, 'Garden room with French doors to the lemon trees'],
  ['castle.jpg', 'Castle View', 'Top floor, window seat facing the Castelo dos Mouros. Sleeps 2.', 240, 'Window seat looking out to the Moorish castle'],
  ['suite.jpg', 'Family Suite', 'Two connected rooms and a deep bath. Sleeps 4.', 320, 'Family suite with a freestanding bath'],
]
const TOWN = [[3, 'Sintra National Palace'], [15, 'Quinta da Regaleira'], [25, 'Pena Palace by the hill path'], [40, 'Lisbon by train']]
const DETAILS = [
  ['keycard.jpg', 'Casa Alvura room key card at reception'],
  ['welcome.jpg', 'Welcome card on a pillow'],
  ['amenity.jpg', 'Orange blossom soap with the Casa Alvura label'],
  ['render.jpg', 'The Casa Alvura arch mark in glazed ceramic'],
]

function CountUp({ to }) {
  return <span data-count={to}>{to}</span>
}

function StayQuestions() {
  const [open, setOpen] = useState(0)
  return <section className="questions" id="questions"><div className="wrap questions-grid"><div className="rv"><p className="eyebrow">Good to know</p><h2>Make yourself<br />at home.</h2><p>A few answers before you settle in.</p></div><div className="question-list rv">{QUESTIONS.map(([question, answer], i) => <div className={'question' + (open === i ? ' is-open' : '')} key={question}><h3><button id={'question-' + i} aria-expanded={open === i} aria-controls={'answer-' + i} onClick={() => setOpen(open === i ? null : i)}>{question}<span aria-hidden="true">+</span></button></h3><div id={'answer-' + i} role="region" aria-labelledby={'question-' + i} className="answer" inert={open !== i ? '' : undefined}><div><p>{answer}</p></div></div></div>)}</div></div></section>
}


function RoomDialog({ room, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!room) return
    const previous = document.activeElement
    ref.current.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { ref.current?.close(); document.body.style.overflow = overflow; previous?.focus() }
  }, [room])
  return <dialog ref={ref} className="room-dialog" aria-labelledby="room-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
    {room && <><button className="dialog-close" onClick={onClose} aria-label="Close room details">×</button><img src={'/img/' + room[0]} alt={room[4]} /><div className="dialog-copy"><p className="eyebrow">Your room in Sintra</p><h2 id="room-title">{room[1]}</h2><p>{room[2]}</p><p className="dialog-price">From €{room[3]} a night · Breakfast included</p><a className="btn" href="mailto:ola@casaalvura.pt?subject=Room%20enquiry">Enquire about this room →</a></div></>}
  </dialog>
}

const delay = () => ({})

export default function App() {
  useScrollMotion()
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    if (!menuOpen) return
    const close = e => { if (e.key === 'Escape') { setMenuOpen(false); document.querySelector('.menu-toggle')?.focus() } }
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [menuOpen])
  return (
    <>
      <a className="skip-link" href="#top">Skip to content</a>
      <div className="progress" aria-hidden="true" />
      <header className="nav"><div className="wrap">
        <a href="#top" aria-label="Casa Alvura home"><img src="/img/logo.svg" alt="Casa Alvura Sintra" /></a>
        <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '+'}</span></button><nav id="main-nav" className={menuOpen ? 'is-open' : ''} aria-label="Main navigation" onClick={e => { if (e.target.closest('a')) setMenuOpen(false) }}><ul><li><a href="#rooms">Rooms</a></li><li><a href="#story">The house</a></li><li><a href="#breakfast">Breakfast</a></li><li><a href="#location">Location</a></li><li><a href="#arrival">Prepare</a></li><li><a href="#questions">FAQ</a></li></ul></nav>
        <a className="btn" href="#book">Book</a>
      </div></header>

      <main id="top" tabIndex={-1}>
        <section className="hero"><div className="wrap"><span className="house-caption" aria-hidden="true">A postcard from our corner of Portugal</span>
          <div className="txt">
            <p className="eyebrow rv">The house since 1897 · the family since 1962</p>
            <h1>A family house in the hills of Sintra.</h1>
            <p className="lead rv">Fourteen rooms in our old townhouse, a breakfast table that fills every morning, and a family who knows every lane of the old town.</p>
            <a className="btn blue hero-cta" href="#book">Check availability <span aria-hidden="true">→</span></a><div className="arrival-stamp"><span>Sintra</span><b>1897</b><span>Come in. Stay a while.</span></div><div className="hero-note rv"><span>14 individual rooms</span><span>One family home</span></div>
          </div>
          <div className="hero-img rv arch-reveal"><span className="photo-label">Sintra, Portugal · 38°47' N 9°23' W</span><img fetchpriority="high" data-speed="-0.06" src="/img/facade.jpg" alt="Tiled Casa Alvura sign beside the green front door" /></div>
        </div></section>

        <Booking />

        <section className="rooms" id="rooms"><div className="wrap">
          <p className="eyebrow rv">The rooms</p>
          <h2 className="rv">Fourteen rooms, no two alike.</h2>
          <p className="lead rv">Tiled floors, tall shutters and linen beds. Some look over the garden, some over the Moorish castle.</p>
          <div className="grid">
            {ROOMS.map(([src, h, p, price, alt], i) => (
              <article key={h} className="card rv" style={delay(i, 90)}>
                <div className="ph arch-reveal"><span className="room-index">0{i + 1} / THE ROOMS</span><img src={'/img/' + src} alt={alt} loading="lazy" /></div>
                <div className="body"><div className="room-meta"><h3>{h}</h3><p className="price">From €{price} / night</p></div><p>{p}</p><button className="room-link" onClick={() => setSelectedRoom(ROOMS[i])} aria-label={"Explore " + h}>Explore room <span aria-hidden="true">→</span></button></div>
              </article>
            ))}
          </div>
        </div></section>

        <section className="story" id="story"><div className="wrap split">
          <div className="ph rv family-postcard"><span className="postcard-title">With love, from the Alvuras</span><img data-speed="0.05" src="/img/family.jpg" alt="Inês and Duarte on the front step" loading="lazy" /></div>
          <div className="rv">
            <p className="eyebrow">The house and the family</p>
            <h2>Three generations under one roof.</h2>
            <p>The house was built in 1897 by a cork merchant. The Alvura family bought it in 1962 and raised three children between its blue tiled walls.</p>
            <p>Today Inês and her brother Duarte run it as a small hotel. They still live upstairs, still bake the bread, and still give every guest a hand drawn map of the town.</p>
          </div>
        </div></section>

        <div className="tiles-band" aria-hidden="true">
          {Array.from({ length: 40 }, (_, i) => <span key={i} style={{ '--i': i }}><img src="/img/tile.svg" alt="" /></span>)}
        </div>

        <section className="breakfast" id="breakfast"><div className="wrap split">
          <div className="rv">
            <p className="eyebrow">Breakfast</p>
            <h2>Served at one long table.</h2>
            <p>Warm queijadas from the bakery next door, eggs from a farm in Colares, fruit from our garden and coffee strong enough for the walk up to Pena.</p>
            <p>Every morning from 8 to 11. Included in every stay.</p>
            <a className="btn cream" href="#book">Book with breakfast</a>
          </div>
          <div className="duo"><span className="breakfast-caption">Slow mornings, included.</span>
            <div className="breakfast-main"><img className="rv a" data-speed="-0.05" src="/img/breakfast-table.jpg" alt="Guests sharing breakfast at a long table with Portuguese tiles and morning light" loading="lazy" /></div>
            <img className="rv b" data-speed="0.05" src="/img/cup.jpg" alt="Coffee and pastries in the garden" loading="lazy" />
          </div>
        </div></section>

        <section className="details"><div className="wrap">
          <p className="eyebrow rv">The small things</p>
          <h2 className="rv">The same hand on every detail.</h2>
          <div className="bento">
            {DETAILS.map(([src, alt], i) => <figure key={src} className={'tile rv' + (i ? '' : ' big')} style={delay(i, 100)}><div className="detail-photo"><img data-speed={i % 2 ? 0.04 : -0.04} src={'/img/' + src} alt={alt} loading="lazy" /></div><figcaption><span>0{i + 1}</span>{['A warm welcome', 'Rest comes naturally', 'Made for slow rituals', 'A little piece of the house'][i]}</figcaption></figure>)}
          </div>
        </div></section>

        <section className="town"><div className="wrap">
          <p className="eyebrow rv">The town</p>
          <h2 className="rv">Everything is a short walk away.</h2>
          <div className="town-photo rv"><img src="/img/street.jpg" alt="A cobbled lane in the old town of Sintra" loading="lazy" /></div>
          <div className="grid">
            {TOWN.map(([m, t], i) => <div key={t} className="tile rv" style={delay(i, 80)}><b><CountUp to={m} /> min</b>{t}</div>)}
          </div>
        </div></section>

        <section className="location" id="location"><div className="wrap split">
          <div className="rv">
            <p className="eyebrow">Location</p>
            <h2>Find us in the old town.</h2>
            <dl>
              <div><dt>Address</dt><dd>Rua Consiglieri Pedroso, 2710 Sintra</dd></div>
              <div><dt>Train</dt><dd>Sintra station, 10 minutes on foot</dd></div>
              <div><dt>Parking</dt><dd>Two private spaces, ask when you book</dd></div>
              <div><dt>Reception</dt><dd>8:00 to 22:00, every day</dd></div>
            </dl>
          </div>
          <div className="ph rv"><img data-speed="0.05" src="/img/street.jpg" alt="Cobbled lane in Sintra with the Casa Alvura hanging sign" loading="lazy" /></div>
        </div></section>

        <BeforeArrival />
        <StayQuestions />

        <section className="cta"><div className="wrap rv">
          <h2>Stay with the family.</h2>
          <p>Book direct for the best rate, a welcome glass of ginjinha and a late check out whenever we can.</p>
          <a className="btn cream" href="#book">Check availability</a>
        </div></section>
      </main>

      <RoomDialog room={selectedRoom} onClose={() => setSelectedRoom(null)} />
      <footer><div className="wrap">
        <div className="top">
          <p className="footer-note">A family home.<br />A Sintra state of mind.</p>
          <nav><a href="#rooms">Rooms</a><a href="#story">The house</a><a href="#breakfast">Breakfast</a><a href="#location">Find us</a></nav>
        </div>
        <div className="bottom"><span>Rua Consiglieri Pedroso, Sintra, Portugal · <a href="mailto:ola@casaalvura.pt">ola@casaalvura.pt</a></span><span>Design by Saqib Kamal <a className="brand-link" href="/brand-kit.html">Brand kit ?</a></span></div>
      </div></footer>
    </>
  )
}


function Booking() {
 const [msg,setMsg]=useState('')
 const submit=e=>{
 e.preventDefault()
 const f=new FormData(e.currentTarget)
 if(f.get('ci')&&f.get('co')&&f.get('co')<=f.get('ci')){setMsg('Choose a check out date after your check in.');document.getElementById('co').focus();return}
 setMsg(f.get('ci')&&f.get('co') ? f.get('gu')+', '+f.get('ci')+' to '+f.get('co')+'. Pick a room below.' : 'Add your dates to see prices. Here are the rooms.')
 document.getElementById('rooms').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 return <div className="booking" id="book"><div className="wrap"><form onSubmit={submit}>
 <div><label htmlFor="ci">Check in</label><input id="ci" name="ci" type="date" /></div>
 <div><label htmlFor="co">Check out</label><input id="co" name="co" type="date" aria-describedby="booking-message" /></div>
 <div className="guests"><label htmlFor="gu">Guests</label><select id="gu" name="gu" defaultValue="2 guests">{['1 guest','2 guests','3 guests','4 guests'].map(g=><option key={g}>{g}</option>)}</select></div>
 <button className="btn" type="submit">Search rooms</button></form>
 <p className="booking-note">Breakfast included · Book directly with the family</p><p className="msg" id="booking-message" aria-live="polite">{msg}</p></div></div>
}
const PACKING = ['Comfortable shoes for cobbled lanes', 'A light layer for the hilltop breeze', 'A refillable bottle for your walks', 'Your palace tickets saved on your phone']
const QUESTIONS = [
 ['Is breakfast included?', 'Yes. Breakfast is included in every stay and served at our long table from 8:00 to 11:00.'],
 ['Can we arrive late?', 'Reception is open from 8:00 to 22:00. If your journey brings you here later, email ola@casaalvura.pt before travelling to discuss arrival arrangements.'],
 ['Do we need a car?', 'Sintra station is a 10 minute walk from the house. The old town is best explored on foot. If you are driving, ask about our two private parking spaces when you book.'],
 ['Which room suits a family?', 'The Family Suite has two connected rooms, a deep bath and space for four. The Garden Room and Castle View each sleep two.'],
 ['Can we request a late check out?', 'Ask the family during your stay. We offer a late check out whenever availability allows; it is not guaranteed.']
]
function BeforeArrival() {
 const [packed,setPacked]=useState([])
 return <section className="arrival" id="arrival"><div className="wrap arrival-grid">
 <div className="rv"><p className="eyebrow">Before you arrive</p><h2>A little preparation.<br />A slower kind of stay.</h2><p className="lead">Sintra rewards a little wandering. Pack for the hills, leave room for a pastry, and let the day unfold.</p><a className="arrival-link" href="mailto:ola@casaalvura.pt">Ask the family a question ?</a></div>
 <div className="packing rv"><div className="packing-heading"><h3>Your hill-town checklist</h3><span aria-live="polite">{packed.length} / {PACKING.length} ready</span></div><div className="packing-meter" aria-hidden="true"><span style={{transform:'scaleX('+packed.length/PACKING.length+')'}} /></div>
 {PACKING.map((item,i)=><label key={item} className={'packing-item'+(packed.includes(i)?' checked':'')}><input type="checkbox" checked={packed.includes(i)} onChange={()=>setPacked(current=>current.includes(i)?current.filter(n=>n!==i):[...current,i])}/><span>{item}</span></label>)}
 <p className="packing-note">{packed.length===PACKING.length?'All set. The hills are waiting.':'Tap each item as you pack. A small ritual before the journey.'}</p></div></div></section>
}

