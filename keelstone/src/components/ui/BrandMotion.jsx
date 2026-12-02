import {useLayoutEffect,useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {motion,useReducedMotion} from 'motion/react';
gsap.registerPlugin(ScrollTrigger);
export function SplitText({children,as:Tag='h2'}){const root=useRef();useLayoutEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=gsap.context(()=>{gsap.from(root.current.querySelectorAll('.word'),{y:18,opacity:0,stagger:.055,duration:.65,ease:'power2.out',scrollTrigger:{trigger:root.current,start:'top 75%',once:true}})},root);return()=>ctx.revert()},[]);return <Tag ref={root}>{children.split(' ').map((w,i)=><span className="word" key={i}>{w}{' '}</span>)}</Tag>}
export function NumberTicker({value,decimals=0}){const ref=useRef();useLayoutEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=gsap.context(()=>{const n={v:0};gsap.to(n,{v:value,duration:1.6,ease:'power2.out',scrollTrigger:{trigger:ref.current,start:'top 75%',once:true},onUpdate:()=>ref.current.textContent=n.v.toLocaleString('en-US',{minimumFractionDigits:decimals,maximumFractionDigits:decimals})})});return()=>ctx.revert()},[]);return <span ref={ref}>{value.toLocaleString('en-US',{minimumFractionDigits:decimals})}</span>}
export function StickyStack({children}){return <div className="sticky-stack">{children}</div>}
export function StackedCards({children}){return <div className="stacked-cards">{children}</div>}
export function NavUnderline({href,children,onClick}){return <a className="nav-underline" href={href} onClick={onClick}>{children}</a>}
export function PressedButton({children,...props}){return <button className="button" {...props}>{children}</button>}
export function Settle({children}){const reduce=useReducedMotion();return <motion.div className="settle-wrapper" initial={false} whileInView={reduce?{}:{translateY:[12,0]}} viewport={{once:true,amount:.25}} transition={{duration:.6,ease:'easeOut'}}>{children}</motion.div>}
