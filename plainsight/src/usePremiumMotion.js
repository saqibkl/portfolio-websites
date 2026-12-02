import {useLayoutEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);

export function usePremiumMotion(root,motion,page){useLayoutEffect(()=>{
 if(!motion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const host=root.current,cleanups=[],splits=[],loops=[];let active=true;
 const ctx=gsap.context(()=>{
  const listen=(el,event,fn)=>{const scoped=(...args)=>ctx.add(()=>fn(...args));el.addEventListener(event,scoped);cleanups.push(()=>el.removeEventListener(event,scoped))};
  const loop=(el,vars)=>{if(!el)return;const tween=gsap.to(el,{...vars,paused:true,repeat:-1,ease:'sine.inOut'});const item={tween,visible:false};loops.push(item);const observer=new IntersectionObserver(([e])=>{item.visible=e.isIntersecting;tween.paused(!item.visible||document.hidden)},{threshold:.01});observer.observe(el);cleanups.push(()=>observer.disconnect());return tween};
  listen(document,'visibilitychange',()=>loops.forEach(({tween,visible})=>tween.paused(document.hidden||!visible)));
  const lenis=new Lenis({duration:1.1,smoothWheel:true});lenis.on('scroll',ScrollTrigger.update);const tick=t=>lenis.raf(t*1000);gsap.ticker.add(tick);cleanups.push(()=>{gsap.ticker.remove(tick);lenis.destroy()});
  // Text remains normal DOM until this scoped context is active.
  host.querySelectorAll('h2:not(.chat-demo h2),.reading>div>p').forEach(el=>{
   if(el.closest('.plan')||el.closest('.statement')||el.closest('.symmetry-hero'))return;
   const original=el.innerHTML;const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
   nodes.forEach(node=>{const frag=document.createDocumentFragment();node.textContent.split(/(\s+)/).forEach(word=>{if(!word.trim())frag.append(document.createTextNode(word));else{const mask=document.createElement('span'),inner=document.createElement('span');mask.className='word-mask';inner.className='motion-word';inner.textContent=word;mask.append(inner);frag.append(mask)}});node.replaceWith(frag)});splits.push(()=>el.innerHTML=original);
   const words=el.querySelectorAll('.motion-word');if(!el.matches('.reading>div>p'))gsap.from(words,{yPercent:110,opacity:0,duration:.8,stagger:.045,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 91%',once:true}});
   if(el.matches('.reading>div>p')){const lines=new Map();words.forEach(w=>{const top=w.offsetTop;lines.set(top,[...(lines.get(top)||[]),w])});gsap.from(words,{y:18,opacity:0,stagger:(i,w)=>[...lines.keys()].indexOf(w.offsetTop)*.13,duration:.65,scrollTrigger:{trigger:el,start:'top 88%',once:true}})}
  });
  loop(host.querySelector('.hero-brief'),{rotation:-1.6,duration:3.2,delay:1.1,yoyo:true});
  gsap.from('.letter',{yPercent:35,opacity:0,filter:'blur(5px)',duration:.65,stagger:.014});
  host.querySelectorAll('.live-chip').forEach((el,i)=>loop(el,{y:i%2?7:-7,rotation:i%2?.6:-.6,duration:2.8+i*.4,yoyo:true}));
  if(host.querySelector('#shape'))gsap.fromTo('#shape',{'--thumb-pulse':1},{'--thumb-pulse':1.35,duration:.65,repeat:1,yoyo:true,delay:1.4});
  host.querySelectorAll('.brief-row').forEach(el=>gsap.fromTo(el,{'--rule':0},{'--rule':1,duration:.9,scrollTrigger:{trigger:el,start:'top 92%',once:true}}));
  host.querySelectorAll('.moment-top span,.moment-bottom span,.scan-caption').forEach((el,i)=>loop(el,{y:i%2?4:-4,duration:3.5+i%3,yoyo:true}));
  host.querySelectorAll('.bars i').forEach((el,i)=>loop(el,{scaleY:.76+(i%3)*.06,duration:1.8+i*.12,delay:i*.08,yoyo:true,transformOrigin:'bottom'}));
  loop(host.querySelector('.phone'),{y:-12,rotation:1,duration:3.7,yoyo:true});
  const notification=host.querySelector('.notification');if(notification){const t=loop(notification,{keyframes:[{x:35,opacity:0,duration:.01},{x:0,opacity:1,duration:.8},{y:-8,duration:2},{y:0,duration:2},{opacity:0,x:20,duration:.5}],repeatDelay:1});}
  loop(host.querySelector('.typing-dots'),{y:-3,duration:.4,yoyo:true});
  host.querySelectorAll('.plans').forEach(el=>gsap.from(el.children,{y:55,opacity:0,stagger:.16,duration:.85,scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
  loop(host.querySelector('.featured'),{'--glow':.8,duration:3,yoyo:true});
  const countPrices=()=>host.querySelectorAll('.price-number').forEach(el=>{if(el.dataset.counted)return;el.dataset.counted='true';const value={n:0};gsap.to(value,{n:+el.dataset.price,duration:1.4,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(value.n),scrollTrigger:{trigger:el,start:'top 95%',once:true}})});countPrices();const prices=new MutationObserver(()=>ctx.add(countPrices));host.querySelectorAll('.billing').forEach(el=>prices.observe(el.parentElement.parentElement,{childList:true,subtree:true}));cleanups.push(()=>prices.disconnect());
  host.querySelectorAll('.faq details').forEach(el=>{gsap.from(el,{x:28,opacity:0,duration:.65,scrollTrigger:{trigger:el,start:'top 93%',once:true}});const summary=el.querySelector('summary'),body=el.querySelector('p');let busy=false;listen(summary,'click',e=>{e.preventDefault();if(busy)return;busy=true;const opening=!el.open;if(opening)el.open=true;gsap.fromTo(body,{clipPath:opening?'inset(0 0 100% 0)':'inset(0 0 0 0)',opacity:opening?0:1},{clipPath:opening?'inset(0 0 0 0)':'inset(0 0 100% 0)',opacity:opening?1:0,duration:.4,onComplete:()=>{if(!opening)el.open=false;gsap.set(body,{clearProps:'clipPath,opacity'});busy=false;ScrollTrigger.refresh()}})});});
  const mm=gsap.matchMedia();mm.add('(min-width:769px)',()=>{
   host.querySelectorAll('.moment').forEach(el=>{const gallery=el.querySelector('.gallery');const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top top',end:()=>gallery?'+='+Math.max(innerHeight*.6,gallery.scrollWidth-gallery.clientWidth):'+=60%',pin:true,scrub:1,anticipatePin:1,invalidateOnRefresh:true}});const heading=el.querySelector('.evidence-grid')?null:el.querySelector('h2');if(heading)tl.from(heading,{x:-65,opacity:.2,duration:.5},0);const back=el.querySelector('.chapter-art img,.ask-demo>img');if(back)tl.fromTo(back,{y:28,scale:1.06},{y:-30,scale:1,duration:1},0);const front=el.querySelector('.phone-images,.sliced');if(front)tl.fromTo(front,{y:45},{y:-18,duration:1},0);
    if(gallery){const cards=[...gallery.children];gsap.set(gallery,{overflow:'visible'});tl.to(cards,{x:()=>-(gallery.scrollWidth-gallery.clientWidth),ease:'none',duration:1},0);cards.forEach((card,i)=>tl.fromTo(card,{rotation:i%2?2:-2},{rotation:i%2?-1:1,duration:1},0));}
   });
  });
  // Crossfade a thin boundary wash using opacity, retaining each section's palette.
  host.querySelectorAll('.moment,.reading,.statement,.pricing,.final').forEach(el=>{const wash=document.createElement('div');wash.className='boundary-wash';wash.setAttribute('aria-hidden','true');el.append(wash);gsap.fromTo(wash,{opacity:.5},{opacity:0,scrollTrigger:{trigger:el,start:'top bottom',end:'top 65%',scrub:true}});cleanups.push(()=>wash.remove())});
  mm.add('(hover:hover) and (pointer:fine)',()=>{
   const glow=document.createElement('div');glow.className='cursor-glow';host.append(glow);const x=gsap.quickTo(glow,'x',{duration:.6}),y=gsap.quickTo(glow,'y',{duration:.6}),opacity=gsap.quickTo(glow,'opacity',{duration:.4});listen(window,'pointermove',e=>{x(e.clientX);y(e.clientY);opacity(e.target.closest('[data-band=night]')?1:0)});cleanups.push(()=>glow.remove());
   host.querySelectorAll('button,.text-link,.brief-row,.tour,nav a,footer a').forEach(el=>{listen(el,'pointermove',e=>{const r=el.getBoundingClientRect();ctx.add(()=>gsap.to(el,{x:(e.clientX-r.left-r.width/2)*.12,y:(e.clientY-r.top-r.height/2)*.18,duration:.4,overwrite:'auto'}))});listen(el,'pointerleave',()=>ctx.add(()=>gsap.to(el,{x:0,y:0,duration:.65,ease:'elastic.out(1,.5)',overwrite:'auto'})))});
  });
  const refresh=()=>{if(active)ScrollTrigger.refresh()};document.fonts.ready.then(refresh);host.querySelectorAll('img').forEach(img=>listen(img,'load',refresh));requestAnimationFrame(refresh);
 },root);
 return()=>{active=false;cleanups.forEach(fn=>fn());ctx.revert();splits.forEach(fn=>fn());host.querySelectorAll('[data-counted]').forEach(el=>delete el.dataset.counted)};
 },[motion,page])}
