import {useLayoutEffect,useRef} from 'react';
import {motion,useReducedMotion} from 'motion/react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
// Local recreations of the requested library interaction patterns.
export function SplitText({children}){const ref=useRef();useLayoutEffect(()=>{const ctx=gsap.context(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;gsap.from(ref.current.querySelectorAll('span'),{y:22,opacity:0,stagger:.045,duration:.45,scrollTrigger:{trigger:ref.current,start:'top 94%',once:true}})},ref);return()=>ctx.revert()},[]);return <span ref={ref} className="split-text">{String(children).split(' ').map((s,i)=><span key={i}>{s}{' '}</span>)}</span>}
export function NumberTicker({value}){const ref=useRef();useLayoutEffect(()=>{const ctx=gsap.context(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const number={n:0};gsap.to(number,{n:value,duration:1.1,ease:'power2.out',scrollTrigger:{trigger:ref.current,start:'top 95%',once:true},onUpdate:()=>{ref.current.textContent=Number(number.n.toFixed(value%1?2:0)).toString()}})},ref);return()=>ctx.revert()},[value]);return <span ref={ref}>{value}</span>}
export function Marquee({children}){return <div className="marquee"><div className="marquee-track"><div>{children}</div><div aria-hidden="true">{children}</div></div></div>}
export function Card3D({children,className=''}){const ref=useRef();const reduced=useReducedMotion();return <article ref={ref} className={'card-3d '+className} onPointerMove={e=>{if(reduced||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();ref.current.style.transform=`perspective(1000px) rotateX(${-(e.clientY-r.top-r.height/2)/65}deg) rotateY(${(e.clientX-r.left-r.width/2)/65}deg)`}} onPointerLeave={()=>{ref.current.style.transform='none'}}>{children}</article>}
export function StackedCards({children}){const reduced=useReducedMotion();return <motion.div className="plate-stack" initial={false} whileInView="in" viewport={{once:true,amount:.35}}>{children.map((child,i)=><motion.div key={i} variants={reduced?{}:{in:{y:0,rotate:(i-1)*7,transition:{delay:i*.14,duration:.5}}}} style={{zIndex:i}}>{child}</motion.div>)}</motion.div>}
export function NavUnderline({href,children,onClick}){return <a className="nav-underline" href={href} onClick={onClick}>{children}</a>}
export function PressedButton({children,onClick,className='',...props}){return <button className={'button '+className} onClick={onClick} {...props}>{children}</button>}
