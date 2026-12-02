import {useLayoutEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);
export function useScrollMotion(page){useLayoutEffect(()=>{
 const mm=gsap.matchMedia();let alive=true;
 const ctx=gsap.context(()=>{
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
 const lenis=new Lenis({duration:1.05,smoothWheel:true});const tick=t=>lenis.raf(t*1000);lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(tick);
 gsap.to('.progress',{scaleX:1,ease:'none',scrollTrigger:{trigger:document.documentElement,start:'top top',end:'bottom bottom',scrub:true}});
 const enter=gsap.timeline({defaults:{ease:'power3.out'}});enter.from('header',{y:-15,opacity:0,duration:.4});
 if(document.querySelector('.cinema')){enter.from('.cinema .eyebrow,.cinema h1,.cinema p,.hero-signup,.cinema .hero-copy>small',{y:22,opacity:0,duration:.55,stagger:.045},.08);gsap.to('.cinema-photo',{scale:1.08,yPercent:6,ease:'none',scrollTrigger:{trigger:'.cinema',start:'top top',end:'bottom top',scrub:1}})}
 else gsap.from('.page-intro>*',{y:24,opacity:0,duration:.6,stagger:.08});
 gsap.utils.toArray('.section').forEach((el,i)=>{const heading=el.querySelectorAll('.section-heading,.stack-heading,.cta-copy');if(heading.length)gsap.from(heading,{y:i%2?38:0,x:i%2?0:-28,opacity:0,duration:.8,scrollTrigger:{trigger:el,start:'top 85%'}});const cards=el.querySelectorAll('.tile,.plan,.card,.step,.case-card,.team-card');if(cards.length)gsap.from(cards,{y:45,opacity:0,rotateX:6,transformPerspective:1000,duration:.75,stagger:.09,scrollTrigger:{trigger:el,start:'top 78%'}})});
 if(document.querySelector('.prompt-glass')){gsap.from('.prompt-glass',{scale:.93,y:50,opacity:0,duration:1,scrollTrigger:{trigger:'.ask-moment',start:'top 70%'}});gsap.to('.drift-text',{xPercent:12,ease:'none',scrollTrigger:{trigger:'.ask-moment',start:'top bottom',end:'bottom top',scrub:1}})}
 gsap.utils.toArray('.photo-card').forEach(el=>{gsap.from(el,{clipPath:'inset(10% 0 10% 0 round 20px)',duration:1,scrollTrigger:{trigger:el,start:'top 85%'}});gsap.fromTo(el.querySelector('img'),{scale:1.1,yPercent:-3},{yPercent:3,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1}})});
 gsap.utils.toArray('.faq>div').forEach(el=>gsap.from(el,{x:25,opacity:0,duration:.5,scrollTrigger:{trigger:el,start:'top 93%'}}));
 gsap.utils.toArray('[data-count]').forEach(el=>{const value=+el.dataset.count,n={value:0};gsap.to(n,{value,duration:1.8,onUpdate:()=>el.textContent=Math.round(n.value).toLocaleString(),scrollTrigger:{trigger:el.closest('.zoom-scene')||el,start:el.closest('.zoom-scene')?'top -70%':'top 90%'}})});
 gsap.utils.toArray('.spark path,.chart-line').forEach(el=>{gsap.fromTo(el,{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,duration:2,repeat:-1,repeatDelay:3,ease:'power2.inOut'})});
 for(const [selector,vars] of [['.mini-bars i',{scaleY:.55,duration:1.7,stagger:.12}],['.connection-orbit span',{y:-9,duration:2,stagger:.3}],['.typing-dots',{opacity:.2,duration:.7}],['.signal-ring',{scale:1.4,opacity:.1,duration:2}],['.cta>img',{y:-14,rotation:-2,duration:6}]])if(document.querySelector(selector))gsap.to(selector,{...vars,repeat:-1,yoyo:true,ease:'sine.inOut'});
 gsap.utils.toArray('mark,.sweep').forEach(el=>gsap.fromTo(el,{backgroundSize:'0% 100%'},{backgroundSize:'100% 100%',duration:2,repeat:-1,repeatDelay:4}));
 const tabs=document.querySelectorAll('.feature-tab-list button');if(tabs.length)ScrollTrigger.create({trigger:'.feature-tabs',start:'top 65%',end:'bottom 40%',onUpdate:self=>{if(Math.abs(self.getVelocity())>180){const index=Math.min(3,Math.floor(self.progress*4));if(tabs[index].getAttribute('aria-selected')!=='true')tabs[index].click()}}});
 return()=>{gsap.ticker.remove(tick);lenis.destroy()};
 });
 mm.add('(min-width: 701px) and (prefers-reduced-motion: no-preference)',()=>{
 if(document.querySelector('.zoom-stage')){gsap.set('.html-product',{autoAlpha:0,scale:.86});gsap.set('.zoom-laptop',{scale:.62,yPercent:18,borderRadius:28});gsap.timeline({scrollTrigger:{trigger:'.zoom-stage',start:'top top',end:'+=1800',pin:true,scrub:1,anticipatePin:1}}).to('.zoom-caption',{opacity:0,y:-50,duration:.2},0).to('.zoom-laptop',{scale:2.8,yPercent:0,borderRadius:0,transformOrigin:'50% 52%',duration:1.2,ease:'power1.inOut'},0).to('.zoom-laptop',{opacity:0,duration:.35},.8).to('.html-product',{autoAlpha:1,scale:1,duration:.5},.85).from('.product-brief,.metric-pair,.account-list',{y:30,opacity:0,stagger:.1,duration:.3},1.15)}
 gsap.utils.toArray('.stack-card').forEach((el,i)=>{gsap.from(el,{y:100,rotate:2,opacity:.3,scrollTrigger:{trigger:el,start:'top 95%',end:'top 40%',scrub:1}});if(i<2)gsap.to(el,{scale:.94,scrollTrigger:{trigger:el.nextElementSibling,start:'top 80%',end:'top 20%',scrub:1}})});
 });
 });
 const refresh=()=>{if(alive)ScrollTrigger.refresh()};document.fonts?.ready.then(refresh);const imgs=[...document.images];imgs.forEach(i=>i.addEventListener('load',refresh));
 return()=>{alive=false;imgs.forEach(i=>i.removeEventListener('load',refresh));mm.revert();ctx.revert()};
 },[page])}
