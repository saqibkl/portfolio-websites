import { Children, useEffect, useRef, useState } from 'react';
import { motion, useAnimationFrame, useInView, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';
export function SplitText({children,...props}) {
 const reduce=useReducedMotion();
 const split=nodes=>Children.map(nodes,node=>typeof node==='string'?node.split(/(\s+)/).map((word,i)=>/\s/.test(word)?word:<span className="split-word" key={i}>{[...word].map((c,j)=><motion.span key={j} initial={reduce?false:{y:'60%',opacity:0}} whileInView={{y:0,opacity:1}} viewport={{once:true}} transition={{duration:.3,delay:j*.025}}>{c}</motion.span>)}</span>):node);
 return <h2 {...props}><span className="sr-only">{children}</span><span aria-hidden="true">{split(children)}</span></h2>;
}
export function ShuffleText({children}) {
 const label=String(children),[text,setText]=useState(label),timer=useRef(),reduce=useReducedMotion();
 const stop=()=>{clearInterval(timer.current);setText(label)};
 useEffect(()=>()=>clearInterval(timer.current),[]);
 const shuffle=()=>{if(reduce)return;clearInterval(timer.current);let n=0;timer.current=setInterval(()=>{n++;setText([...label].map((c,i)=>c===' '||i<n/2?c:'AKQJ23456789'[Math.floor(Math.random()*12)]).join(''));if(n>=label.length*2)stop()},24)};
 return <span className="shuffle-text" onPointerEnter={shuffle} onPointerLeave={stop}><span className="sr-only">{label}</span><span aria-hidden="true" className="shuffle-original">{label}</span><span aria-hidden="true" className="shuffle-live">{text}</span></span>;
}
export function NumberTicker({value,pad=0,roman=false}) {
 const ref=useRef(),visible=useInView(ref,{once:true}),reduce=useReducedMotion(),spring=useSpring(value,{stiffness:90,damping:22}),[count,setCount]=useState(value);
 useEffect(()=>{if(!visible||reduce){spring.jump(value);setCount(value);return}spring.jump(0);const off=spring.on('change',v=>setCount(Math.round(v)));spring.set(value);return off},[visible,reduce,value,spring]);
 const format=n=>roman?(['I','I','II','III'][n]||'III'):String(n).padStart(pad,'0');
 return <span ref={ref} className="number-ticker"><span className="sr-only">{format(value)}</span><span aria-hidden="true">{format(count)}</span></span>;
}
export function ScrollVelocity(){
 const reduce=useReducedMotion(),{scrollY}=useScroll(),velocity=useVelocity(scrollY),speed=useSpring(velocity,{damping:35,stiffness:150}),ref=useRef(),offset=useRef(0),[paused,setPaused]=useState(false),hover=useRef(false);
 useAnimationFrame((_,delta)=>{if(reduce||paused||hover.current||!ref.current)return;const width=ref.current.scrollWidth/4;if(!width)return;offset.current=(offset.current+Math.min(delta,40)*(.025+Math.min(Math.abs(speed.get()),1500)*.00004))%width;ref.current.style.transform='translateX(-'+offset.current+'px)'});
 const words='PROTECT YOUR DECK.  ♦  CLAIM YOUR TABLE.  ♦  PLAY YOUR HAND.  ♦  ';
 return <div className="marquee velocity-band" onPointerEnter={()=>hover.current=true} onPointerLeave={()=>hover.current=false}><span className="sr-only">{words}</span><div ref={ref} aria-hidden="true">{[0,1,2,3].map(i=><span key={i}>{words}</span>)}</div><button className="band-pause" aria-label="Pause text band" aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?'▶':'❚❚'}</button></div>;
}
export function AnimatedList({children}){const reduce=useReducedMotion();return <div className="quest-track">{Children.map(children,(child,i)=><motion.div initial={reduce?false:{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.3,delay:i*.09}}>{child}</motion.div>)}</div>}
export function StickyHeader({children}){const {scrollY}=useScroll(),reduce=useReducedMotion(),scale=useTransform(scrollY,[0,160],[1,.96]);return <motion.div className="sticky-header-inner" style={{scale:reduce?1:scale}}>{children}</motion.div>}
