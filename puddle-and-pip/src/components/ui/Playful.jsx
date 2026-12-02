import {useReducedMotion} from "../../usePlayMotion";
import {useEffect,useRef} from 'react';
import {motion,useMotionValue,useSpring,animate} from 'motion/react';
import gsap from 'gsap';
import originalLogo from '../../../public/assets/logo.svg?raw';
const pipArtwork=originalLogo.match(/<g id="pip">([\s\S]*?)<\/g>/)[1].replace(/<path[^>]*d=" M (?:373\.60 81\.50|308\.47 108\.58)[^"]*"\/>/g,'');
export function splashAt(x,y){window.dispatchEvent(new CustomEvent('pip-splash',{detail:{x,y}}))}
export function PlayfulPip({reaction=0,hero=false}){
 const reduced=useReducedMotion(),ref=useRef(null),x=useMotionValue(0),y=useMotionValue(0),sx=useSpring(x,{stiffness:100,damping:18}),sy=useSpring(y,{stiffness:100,damping:18}),jump=useMotionValue(0);
 const hop=()=>{if(reduced)return;animate(jump,[0,-65,0,-10,0],{duration:.65});const r=ref.current?.getBoundingClientRect();if(r)splashAt(r.left+r.width/2,r.bottom-15)};
 useEffect(()=>{if(reaction)hop()},[reaction,reduced]);
 useEffect(()=>{if(!hero||reduced)return;const move=e=>{if(e.pointerType!=='mouse')return;const r=ref.current?.getBoundingClientRect();if(!r)return;x.set(Math.max(-7,Math.min(7,(e.clientX-r.left-r.width/2)/50)));y.set(Math.max(-4,Math.min(4,(e.clientY-r.top-r.height/2)/65)))};const reset=()=>{x.set(0);y.set(0)};window.addEventListener('pointermove',move);document.addEventListener('pointerleave',reset);return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',reset)}},[hero,reduced]);
 return <motion.button ref={ref} className="pip-toy" aria-label="Make Pip jump and splash" onClick={hop} style={{y:jump}}><motion.svg viewBox="140 -20 380 375" style={{rotate:sx}} aria-hidden="true"><g className={reduced?'':'pip-bob'}><g dangerouslySetInnerHTML={{__html:pipArtwork}}/><motion.g style={{x:sx,y:sy}}><g className={reduced?'':'pip-eyes'} fill="#0B1A3A"><ellipse cx="320" cy="113" rx="5" ry="8"/><ellipse cx="380" cy="89" rx="5" ry="8"/></g></motion.g></g></motion.svg></motion.button>
}
export function PlayfulEffects({root,route}){
 const reduced=useReducedMotion();
 useEffect(()=>{
 if(reduced)return;
 const host=root.current,layer=document.createElement('div');layer.className='fun-layer';layer.setAttribute('aria-hidden','true');document.body.append(layer);
 const particles=new Set();
 const particle=(x,y,i,trail=false)=>{if(particles.size>70)return;const el=document.createElement('i');el.className=trail?'fun-drop trail-drop':'fun-drop';el.style.cssText=`left:${x}px;top:${y}px;background:${['#FFD23A','#2E96D6','#F53D2D'][i%3]}`;layer.append(el);particles.add(el);const angle=i*Math.PI*2/9;gsap.to(el,{x:trail?8:Math.cos(angle)*(35+i%3*12),y:trail?25:Math.sin(angle)*45-18,rotation:i*35,scale:trail?.2:.4,opacity:0,duration:trail?.55:.65,onComplete:()=>{particles.delete(el);el.remove()}})};
 const burst=e=>{for(let i=0;i<9;i++)particle(e.detail.x,e.detail.y,i)};
 const click=e=>{const target=e.target.closest('a,button');if(!target||!host.contains(target))return;const r=target.getBoundingClientRect();splashAt(e.detail?e.clientX:r.left+r.width/2,e.detail?e.clientY:r.top+r.height/2)};
 window.addEventListener('pip-splash',burst);document.addEventListener('click',click);
 let frame=0,last=0,pointer=null;
 const tick=t=>{frame=0;if(pointer&&t-last>65){particle(pointer.x,pointer.y,1,true);last=t;pointer=null}};
 const move=e=>{if(e.pointerType!=='mouse'||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;pointer={x:e.clientX,y:e.clientY};if(!frame)frame=requestAnimationFrame(tick)};
 window.addEventListener('pointermove',move,{passive:true});
 const decorations=[];
 const ctx=gsap.context(()=>{
 host.querySelectorAll('.hero,.section').forEach((section,i)=>{
 const cloud=document.createElement('div');cloud.className='cloud-parallax';cloud.setAttribute('aria-hidden','true');cloud.innerHTML='<svg class="toy-cloud" viewBox="0 0 180 75"><path d="M28 67C0 65 0 30 28 29C32 1 74 0 86 24C107 3 143 16 145 36C177 30 184 65 154 67Z" fill="#FFF8EC" stroke="#0B1A3A" stroke-width="3"/></svg>';section.append(cloud);decorations.push(cloud);
 gsap.to(cloud,{y:45,ease:'none',scrollTrigger:{trigger:section,start:'top bottom',end:'bottom top',scrub:1}});
 gsap.to(cloud.firstChild,{x:i%2?30:-30,duration:12+i%3*3,repeat:-1,yoyo:true,ease:'sine.inOut'});
 if(i){const feet=document.createElement('div');feet.className='duck-steps';feet.setAttribute('aria-hidden','true');feet.innerHTML=Array.from({length:6},(_,j)=>`<svg viewBox="0 0 34 34" style="margin-left:${j%2?24:0}px"><path d="M17 5L22 16L30 20L22 23L18 30L13 23L4 20L12 16Z" fill="#FFD23A" stroke="#0B1A3A" stroke-width="2"/></svg>`).join('');section.append(feet);decorations.push(feet);gsap.from(feet.children,{opacity:0,y:-8,stagger:.15,scrollTrigger:{trigger:section,start:'top 90%',end:'top 25%',scrub:.5}})}
 });
 host.querySelectorAll('.wave-edge').forEach(w=>gsap.fromTo(w,{x:0},{x:2,repeat:3,yoyo:true,duration:.22,ease:'sine.inOut',scrollTrigger:{trigger:w.parentElement,start:'top 90%',toggleActions:'restart none restart none'}}));
 const jelly=e=>{const card=e.target.closest('.snack-card,.parent-card,.book-spread');if(card&&!card.contains(e.relatedTarget))gsap.fromTo(card,{scaleX:1,scaleY:1,rotation:0},{keyframes:[{scaleX:1.025,scaleY:.98,rotation:-.7},{scaleX:.99,scaleY:1.02,rotation:.6},{scaleX:1,scaleY:1,rotation:0}],duration:.55,overwrite:true})};host.addEventListener('pointerover',jelly);decorations.push({remove:()=>host.removeEventListener('pointerover',jelly)});
 },host);
 return()=>{ctx.revert();decorations.forEach(el=>el.remove());cancelAnimationFrame(frame);window.removeEventListener('pointermove',move);window.removeEventListener('pip-splash',burst);document.removeEventListener('click',click);particles.forEach(el=>gsap.killTweensOf(el));layer.remove()};
 },[reduced,route,root]);return null;
}
