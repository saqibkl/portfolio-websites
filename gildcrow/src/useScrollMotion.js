import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);
export default function useScrollMotion(root, page) {
 useLayoutEffect(() => {
  document.title=page?'Brand kit | Gildcrow':'Gildcrow | Gear with character.';
  window.scrollTo(0,0);
  const mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const lenis=new Lenis({lerp:.1,anchors:true});
   lenis.on('scroll',ScrollTrigger.update);
   const raf=t=>lenis.raf(t*1000); gsap.ticker.add(raf);
   gsap.from('.opening-card',{y:100,opacity:0,rotation:i=>(1-i)*14,duration:.7,stagger:.12,ease:'power3.out',clearProps:'all'});
   root.current.querySelectorAll('.section-heading, .care-copy, .faq-intro, .game-layout, .final-card').forEach(node=>gsap.from(node,{y:32,duration:.65,ease:'power3.out',scrollTrigger:{trigger:node,start:'top 92%',once:true},clearProps:'transform'}));
   gsap.to('.reading-progress',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}});
   const refresh=()=>ScrollTrigger.refresh();
   document.fonts.ready.then(refresh);
   root.current.querySelectorAll('img').forEach(img=>img.addEventListener('load',refresh));
   return()=>{gsap.ticker.remove(raf);lenis.destroy();root.current?.querySelectorAll('img').forEach(img=>img.removeEventListener('load',refresh));};
  },root);
  return()=>mm.revert();
 },[root,page]);
}
