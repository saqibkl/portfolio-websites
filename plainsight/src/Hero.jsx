import React, {useLayoutEffect, useRef} from 'react';
import gsap from 'gsap';
import './hero.css';
const steps=["Reading this week's revenue",'Finding what changed','Writing it the way you would'];
export default function Hero({motion}) {
 const root=useRef();
 useLayoutEffect(()=>{
  if(!motion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let visible=true;const loops=[];
  const ctx=gsap.context(()=>{
   gsap.from('.symmetry-copy h1',{y:24,opacity:0,duration:.65,ease:'power3.out'});
   gsap.from('.symmetry-copy>p,.symmetry-cta',{y:12,opacity:0,duration:.5,stagger:.1,delay:.15});
   if(matchMedia('(min-width:769px)').matches)gsap.from('.bar-tag',{opacity:0,y:10,duration:.4,stagger:.05,delay:.8});gsap.from('.data-bar',{scaleY:0,transformOrigin:'bottom',duration:.9,stagger:.045,delay:.1,ease:'power3.out'});
   gsap.from('.monday-card',{y:65,opacity:0,duration:.7,delay:.35,ease:'power3.out'});
   loops.push(gsap.to('.monday-float',{y:-8,duration:3.4,yoyo:true,repeat:-1,ease:'sine.inOut'}));
   const checklist=gsap.timeline({repeat:-1,repeatDelay:1.5,delay:1});
   root.current.querySelectorAll('.brief-step').forEach(row=>{
    const spinner=row.querySelector('.step-spinner'),check=row.querySelector('.step-check');
    checklist.set(check,{opacity:0},0).set(spinner,{opacity:1},0);
    checklist.to(spinner,{rotation:720,duration:1.15,ease:'none'}).set(spinner,{opacity:0}).set(check,{opacity:1});
   });loops.push(checklist);
   gsap.utils.toArray('.data-bar').forEach((bar,i)=>{
    loops.push(gsap.to(bar,{height:bar.offsetHeight*gsap.utils.random(.8,1.15),duration:gsap.utils.random(1.8,2.8),yoyo:true,repeat:-1,ease:'sine.inOut',delay:1.2+i*.18}));
    const tag=bar.querySelector('.bar-tag');
    loops.push(gsap.to(tag,{y:-10,duration:gsap.utils.random(1.6,2.4),yoyo:true,repeat:-1,ease:'sine.inOut',delay:1.2+i*.2}));
   });
  },root);
  const sync=()=>loops.forEach(t=>t.paused(!visible||document.hidden));
  const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()});observer.observe(root.current);
  document.addEventListener('visibilitychange',sync);
  const move=e=>{if(!matchMedia('(min-width:769px) and (pointer:fine)').matches)return;const r=root.current.getBoundingClientRect();ctx.add(()=>gsap.to('.stack-drift',{x:(e.clientX/r.width-.5)*12,y:((e.clientY-r.top)/r.height-.5)*8,duration:1.1,ease:'power2.out',overwrite:'auto'}));};
  const leave=()=>ctx.add(()=>gsap.to('.stack-drift',{x:0,y:0,duration:1,overwrite:'auto'}));
  const el=root.current;el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);
  return()=>{observer.disconnect();document.removeEventListener('visibilitychange',sync);el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);ctx.revert()};
 },[motion]);
 return <section ref={root} className="hero symmetry-hero" aria-label="Your numbers, explained">
  <div className="symmetry-copy"><h1>Your numbers explain<br/>themselves every Monday.</h1><p>Plainsight reads your revenue, customers and pipeline, then writes the plain-English brief your team actually reads.</p><a className="symmetry-cta" href="#/contact">Get early access</a></div>
  <div className="stack-landscape" aria-hidden="true"><div className="stack-drift bar-row"><div key="0" className="data-bar periwinkle" style={{height:300}}><span className="bar-tag"><small>Revenue</small><b>+12%</b></span></div><div key="1" className="data-bar sand" style={{height:400}}><span className="bar-tag"><small>MRR</small><b>$84k</b></span></div><div key="2" className="data-bar mist" style={{height:250}}><span className="bar-tag"><small>Churn</small><b>-3%</b></span></div><div key="3" className="data-bar lime" style={{height:360}}><span className="bar-tag"><small>New customers</small><b>46</b></span></div><div key="4" className="data-bar periwinkle" style={{height:470}}><span className="bar-tag"><small>Pipeline</small><b>31 deals</b></span></div><div key="5" className="data-bar night" style={{height:330}}><span className="bar-tag"><small>Win rate</small><b>28%</b></span></div><div key="6" className="data-bar sand" style={{height:420}}><span className="bar-tag"><small>Cash in</small><b>$62k</b></span></div></div></div>
  <div className="monday-card"><div className="monday-float"><div className="brief-sources"><span>Stripe</span><span>HubSpot</span><span className="brief-connected">Connected</span></div><div className="brief-heading"><h2>Monday brief</h2><span className="writing-status">Plainsight is writing</span></div><p className="brief-preview-text">Your week in revenue, customers and pipeline.</p><h3>Send the weekly numbers update</h3><ul>{steps.map(text=><li className="brief-step" key={text}><span className="step-symbol" aria-hidden="true"><i className="step-spinner"/><svg className="step-check" viewBox="0 0 20 20"><path d="m4 10 4 4 8-8"/></svg></span>{text}</li>)}</ul><div className="brief-card-footer"><span>Written with context. Grounded in your tools.</span><span aria-hidden="true">↗</span></div></div></div>
 </section>;
}
