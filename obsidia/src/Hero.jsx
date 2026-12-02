import React, {useLayoutEffect, useRef} from 'react';
import gsap from 'gsap';
import {PressedButton} from './components/ui';

export default function Hero(){
  const stage=useRef(null);
  useLayoutEffect(()=>{
    const visual=stage.current.querySelector('.scanner-visual');
    // Image coordinates match the photograph, independent of its cover crop.
    const align=()=>{
      const {width:w,height:h}=visual.getBoundingClientRect();
      const mobile=matchMedia('(max-width:767px)').matches; const imageHeight=mobile?2216:572; const scale=Math.max(w/1024,h/imageHeight);
      const points={paint:[.39,.51],glass:[.56,.445],wheels:[.44,.665]};
      Object.entries(points).forEach(([part,[x,y]])=>{
        const tag=visual.querySelector('.tag-'+part);
        tag.style.left=((w-1024*scale)*.5+x*1024*scale)+'px';
        tag.style.top=((h-imageHeight*scale)*.5+(y*572+(mobile?430:0))*scale)+'px';
      });
    };
    const observer=new ResizeObserver(align);observer.observe(visual);align();
    return()=>observer.disconnect();
  },[]);
  useLayoutEffect(()=>{
    const el=stage.current;
    el.querySelector('.scanner-crosshair').style.visibility='hidden';
    const mm=gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      const thickness={value:0};
      const ctx=gsap.context(()=>{
        const intro=gsap.timeline();
        intro.from('.hud-frame',{scaleX:.94,scaleY:.94,opacity:0,duration:.45})
          .from('.scanner-car',{opacity:0,clipPath:'inset(0 100% 0 0)',duration:.65,ease:'power2.inOut'},.15)
          .from('.scanner-word span',{opacity:0,y:12,stagger:.065,duration:.28},.3)
          .from('.scanner-copy,.scanner-readouts,.scanner-bottom,.scanner-kicker',{opacity:0,y:8,duration:.3},.7)
          .to(thickness,{value:2.4,duration:.8,onUpdate:()=>{el.querySelector('[data-thickness]').textContent=thickness.value.toFixed(1)}},.4);
        const scan=gsap.timeline({repeat:-1,repeatDelay:7});
        scan.fromTo('.scan-line',{xPercent:0,opacity:0},{opacity:1,duration:.1},.4)
          .to('.scan-line',{x:()=>el.querySelector('.scanner-visual').clientWidth-2,duration:.95,ease:'none'},.3)
          .fromTo('.surface-tag',{opacity:0,scale:.96},{opacity:1,scale:1,stagger:.12,duration:.22},.65)
          .to('.scan-line',{opacity:0,duration:.15},1.25)
          .to('.surface-tag',{opacity:0,duration:.4},5);
        // Later passes inspect slowly; the first pass completes the 1.4s load sequence.
        scan.eventCallback('onRepeat',()=>scan.timeScale(.28));
      },el);
      return()=>ctx.revert();
    });
    const fine=matchMedia('(hover:hover) and (pointer:fine)');
    const move=e=>{
      if(!fine.matches || matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      if(!e.target.closest('.scanner-visual') || e.target.closest('.scanner-readouts,.surface-tag')){
        el.querySelector('.scanner-crosshair').style.visibility='hidden';return;
      }
      const bounds=el.getBoundingClientRect();
      const x=e.clientX-bounds.left,y=e.clientY-bounds.top;
      const cross=el.querySelector('.scanner-crosshair');
      cross.style.transform=`translate(${x}px,${y}px)`;
      cross.style.visibility='visible';
      cross.querySelector('span').textContent=`X ${Math.round(x).toString().padStart(4,'0')} / Y ${Math.round(y).toString().padStart(4,'0')}`;
    };
    const leave=()=>{el.querySelector('.scanner-crosshair').style.visibility='hidden'};
    el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);
    return()=>{mm.revert();el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave)};
  },[]);
  return <section className="hero scanner" ref={stage} aria-label="Obsidia precision finish studio">
    <div className="scanner-stage">
      <div className="scanner-kicker"><span>EV DETAILING / CERAMIC COATING</span><span><i/> SURFACE INSPECTION / 001</span></div>
      <div className="scanner-visual">
        <div className="hud-frame" aria-hidden="true"><i/><i/><i/><i/><div className="ticks ticks-top">{Array.from({length:41},(_,i)=><b key={i}/>)}</div><div className="ticks ticks-side">{Array.from({length:13},(_,i)=><b key={i}/>)}</div></div>
        <div className="scanner-word" aria-label="Obsidia">{'OBSIDIA'.split('').map((c,i)=><span key={i} aria-hidden="true">{c}</span>)}</div>
        <picture><source media="(max-width:767px)" srcSet="/assets/hero-mobile.svg"/><img className="scanner-car" src="/assets/hero.jpg" alt="Electric vehicle with a precision polished finish in the dark Obsidia studio" fetchPriority="high" width="1024" height="572"/></picture>
        <div className="scanner-readouts"><span>COATING <b>9H</b></span><span>THICKNESS <b><em data-thickness>2.4</em> µm</b></span><span>GLOSS <b>98 GU</b></span><span>PANEL TEMP <b>21.6 °C</b></span></div>
        <div className="scan-line" aria-hidden="true"/>
        <div className="surface-tag tag-paint" aria-hidden="true"><span>01 / PAINT</span><i/></div><div className="surface-tag tag-glass" aria-hidden="true"><span>02 / GLASS</span><i/></div><div className="surface-tag tag-wheels" aria-hidden="true"><span>03 / WHEELS</span><i/></div>
      </div>
      <div className="scanner-copy"><div><span className="eyebrow">THE OBSIDIA STANDARD</span><h1>A higher state of finish.</h1></div><div className="scanner-actions"><PressedButton href="#book">Book your finish</PressedButton><a className="text-link" href="#packages">View packages {"\u2197"}</a></div></div>
      <div className="scanner-bottom"><div><b>9H</b><span>CERAMIC HARDNESS</span></div><div><b>98 GU</b><span>GLOSS STANDARD</span></div><div><b>EV / 01</b><span>DEDICATED CARE</span></div><a href="#specifications">SCROLL TO INSPECT <span>{"\u2193"}</span></a></div>
    </div><div className="scanner-crosshair" aria-hidden="true"><i/><span>X 0000 / Y 0000</span></div>
  </section>;
}
