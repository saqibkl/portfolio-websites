import React, {useEffect, useLayoutEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useSceneEffect=typeof window === 'undefined' ? useEffect : useLayoutEffect;

export default function ForestScene(){
  const ref=useRef(null);
  useSceneEffect(()=>{
    const scene=ref.current;
    const mm=gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      const q=gsap.utils.selector(scene);
      gsap.timeline({defaults:{ease:'power2.out'}})
        .from(q('.scene-reveal'),{opacity:0,scale:1.04,duration:.65},0)
        .from(q('.friend-arrival'),{opacity:0,y:38,scale:.78,duration:.5,ease:'back.out(1.5)'},.1)
        .from(q('.woodland-tag'),{opacity:0,rotation:-24,y:-18,duration:.5,ease:'back.out(1.3)'},.2);
      const scroll={trigger:scene.closest('.hero'),start:'top top',end:'bottom top',scrub:1};
      gsap.to(q('.scene-parallax, .friend-ground-shadow, .woodland-tag, .trail-origin'),{y:24,ease:'none',scrollTrigger:scroll});
      gsap.to(q('.friend-parallax'),{y:24,ease:'none',scrollTrigger:{...scroll}});
      const lean=gsap.quickTo(q('.friend-lean'), 'rotation',{duration:.55,ease:'power2.out'});
      const move=e=>{if(!matchMedia('(hover: hover) and (pointer: fine)').matches)return;const b=scene.getBoundingClientRect();lean(gsap.utils.clamp(-3,3,(e.clientX-b.left-b.width/2)/b.width*6));};
      const reset=()=>lean(0);
      scene.addEventListener('pointermove',move);scene.addEventListener('pointerleave',reset);
      return()=>{scene.removeEventListener('pointermove',move);scene.removeEventListener('pointerleave',reset);};
    },ref);
    return()=>mm.revert();
  },[]);
  return <div ref={ref} className="hero-clearing scene-clearing">
    <div className="scene-parallax"><div className="scene-reveal"><img className="hero-scene" src="/img/hero-scene.png" width="1536" height="1024" fetchpriority="high" alt="An open woodland clearing with a winding stream"/><div className="sun-ambient" aria-hidden="true"><span className="scene-sun"/>{[0,1,2].map(i=><span key={i} className="sun-ring" style={{animationDelay:`${i*1.2-3.6}s`}}/>)}</div><div className="scene-clouds" aria-hidden="true"><span/><span/></div><div className="stream-flow" aria-hidden="true">{[0,1,2,3].map(i=><span key={i} style={{animationDelay:`${i*-.9}s`}}/>)}</div></div></div>
    <div className="scene-birds" aria-hidden="true"><svg viewBox="0 0 48 18" fill="none"><path d="M2 10Q8 2 14 10Q20 2 26 10M28 15Q32 9 36 15Q40 9 44 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></div>
    <span className="friend-ground-shadow" aria-hidden="true"/><div className="friend-parallax"><div className="friend-arrival"><div className="friend-hop"><div className="friend-bob"><div className="friend-lean"><div className="friend-sway"><img className="hero-character" src="/assets/mossling-character.svg" alt="Mossling, your curious little forest friend" width="440" height="480"/></div></div></div></div></div></div>
    <div className="scene-leaves" aria-hidden="true">{[0,1,2,3,4].map(i=><span key={i} className="scene-leaf"/>)}</div>
    <span className="trail-origin" aria-hidden="true"/>
    <div className="woodland-tag"><span>Oh, hello there.</span></div>
  </div>;
}
