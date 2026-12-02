import { ShuffleText, NumberTicker, ScrollVelocity } from './Alive';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useSpring, useInView } from 'motion/react';

export function CornerIndex({ value = 'A' }) {
  return <><span className="corner-index top" aria-hidden="true">{value}<img src="/assets/gildcrow_icon_v03.svg" alt="" /></span><span className="corner-index bottom" aria-hidden="true">{value}<img src="/assets/gildcrow_icon_v03.svg" alt="" /></span></>;
}

// React Bits TiltedCard pointer pattern. Flat surfaces, no spotlight or glow.
export function TiltCard({ children, className = '' }) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 24 }), y = useSpring(0, { stiffness: 220, damping: 24 });
  return <motion.div className={`tilt-card ${className}`} style={{ rotateX: x, rotateY: y, transformPerspective: 1000 }} onPointerMove={e => { if (reduce || e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); x.set(-(e.clientY-r.top-r.height/2)/40); y.set((e.clientX-r.left-r.width/2)/40); }} onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</motion.div>;
}

// Animata-inspired accessible flip card with an explicit turn control.
export function FlipCard({ front, back, label }) {
  const [flipped, setFlipped] = useState(false), reduce = useReducedMotion();
  return <div className="flip-card"><motion.div className="flip-inner" animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: reduce ? 0 : .45 }}><div className="card-face" inert={flipped ? '' : undefined} aria-hidden={flipped}>{front}</div><div className="card-face card-back" inert={!flipped ? '' : undefined} aria-hidden={!flipped}>{back}</div></motion.div><button className="turn-card" aria-label={`${flipped ? 'Hide' : 'Show'} ${label} details`} aria-pressed={flipped} onClick={() => setFlipped(!flipped)}>{flipped ? 'Back to the face' : 'Turn for the details'} <span aria-hidden="true">↶</span></button></div>;
}

// Animata-inspired dealt fan. On touch screens the same cards form a snap deck.
export function FanDeck({ children }) {
  return <div className="fan-deck" aria-label="The opening hand">{children}</div>;
}

// React Bits Magnet, Hover.dev deck shuffle, Uiverse ink-shadow press.
export function MagneticButton({href,children,className=''}) {
 const reduce=useReducedMotion(),x=useSpring(0,{stiffness:260,damping:22}),y=useSpring(0,{stiffness:260,damping:22});
 return <motion.a href={href} className={'button deck-button '+className} style={{x,y}} onPointerMove={e=>{if(reduce||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.09);y.set((e.clientY-r.top-r.height/2)*.09)}} onPointerLeave={()=>{x.set(0);y.set(0)}}><ShuffleText>{children}</ShuffleText><span aria-hidden="true">&#8599;</span></motion.a>;
}
// Aceternity stack, reusing the existing Draw/Play/Win sequence.
export function StackedCards({children}){return <div className="stacked-cards aceternity-stack">{children}</div>}
export function AnimatedCounter({value}){return <NumberTicker value={value} pad={2}/>}
export function Marquee(){return <ScrollVelocity/>}

// A truthful pre-launch clock: no invented date or artificial urgency.
export function FlipClock() {
  const reduce = useReducedMotion();
  return <div className="launch"><div className="clock" aria-label="Launch date to be announced">{['Days','Hours','Minutes','Seconds'].map((unit,i)=><div className="clock-unit" key={unit}><motion.div className="clock-leaf" initial={reduce ? false : {rotateX:-60}} whileInView={{rotateX:0}} viewport={{once:true}} transition={{delay:reduce?0:i*.08,duration:reduce?0:.4}}><NumberTicker value={0} pad={2}/></motion.div><small>{unit}</small></div>)}</div><p className="micro">LAUNCH DATE TO BE ANNOUNCED. The clock starts when the date is confirmed.</p></div>;
}
