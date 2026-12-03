import {useRef} from 'react';
import {motion,useReducedMotion} from 'motion/react';
// Local recreations of the requested library interaction patterns.
export function Marquee({children}){return <div className="marquee"><div className="marquee-track"><div>{children}</div><div aria-hidden="true">{children}</div></div></div>}
export function Card3D({children,className=''}){const ref=useRef();const reduced=useReducedMotion();return <article ref={ref} className={'card-3d '+className} onPointerMove={e=>{if(reduced||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();ref.current.style.transform=`perspective(1000px) rotateX(${-(e.clientY-r.top-r.height/2)/65}deg) rotateY(${(e.clientX-r.left-r.width/2)/65}deg)`}} onPointerLeave={()=>{ref.current.style.transform='none'}}>{children}</article>}
export function StackedCards({children}){const reduced=useReducedMotion();return <motion.div className="plate-stack" initial={false} whileInView="in" viewport={{once:true,amount:.35}}>{children.map((child,i)=><motion.div key={i} variants={reduced?{}:{in:{y:0,rotate:(i-1)*7,transition:{delay:i*.14,duration:.5}}}} style={{zIndex:i}}>{child}</motion.div>)}</motion.div>}
export function NavUnderline({href,children,onClick}){return <a className="nav-underline" href={href} onClick={onClick}>{children}</a>}
export function PressedButton({children,onClick,className='',...props}){return <button className={'button '+className} onClick={onClick} {...props}>{children}</button>}
