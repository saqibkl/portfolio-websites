import {useLayoutEffect,useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export default function useScrollMotion(brand,filter){
 const introduced=useRef(false);
 useLayoutEffect(()=>{
  const media=gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)',()=>{
   const context=gsap.context(()=>{
    const select=(selector,scope=document)=>gsap.utils.toArray(scope.querySelectorAll(selector));
    const defaults={duration:.8,ease:'power3.out'};
    const reveal=(targets,from,trigger,position=0,timeline)=>{
     if(!targets.length)return;
     gsap.set(targets,from);
     const tl=timeline||gsap.timeline({defaults,scrollTrigger:{trigger:trigger||targets[0],start:'top 75%',once:true}});
     tl.to(targets,{opacity:1,x:0,y:0,yPercent:0,xPercent:0,rotation:0,rotationX:0,scale:1,clipPath:'inset(0% 0% 0% 0%)',stagger:.1,clearProps:'transform,opacity,visibility,clipPath'},position);
     return tl;
    };
    if(!introduced.current&&!brand){
     const intro=document.querySelector('.club-intro');
     gsap.set(intro,{display:'block'});
     gsap.set('.intro-navy img',{scale:.65,opacity:0});
     gsap.set('.intro-navy span',{y:12,opacity:0});
     gsap.set('.intro-wipe',{scaleX:0,transformOrigin:'left'});
     const tl=gsap.timeline({defaults:{duration:.6,ease:'expo.out'},onComplete:()=>{introduced.current=true;gsap.set(intro,{display:'none'});}});
     tl.to('.intro-navy img',{scale:1,opacity:1},0).to('.intro-navy span',{y:0,opacity:1},.08)
      .to('.intro-wipe',{scaleX:1,duration:.6},.3).set('.intro-navy',{visibility:'hidden'},.65)
      .to('.intro-wipe',{xPercent:100,duration:.6},.65).set(intro,{display:'none'},1.25);
     reveal(select('.hero-top .eyebrow'),{opacity:0,y:14},null,.72,tl);
     reveal(select('.hero h1 .split-word>span'),{yPercent:110},null,.82,tl);
     reveal(select('.hero-copy>.eyebrow,.hero-copy h2'),{opacity:0,y:24},null,.92,tl);
     reveal(select('.hero-copy>p'),{opacity:0,y:18},null,1.02,tl);
     reveal(select('.hero-copy>.text-link'),{opacity:0,y:16},null,1.12,tl);
     reveal(select('.scoreboard'),{opacity:0,x:40},null,1.22,tl);
     reveal(select('.countdown>div'),{opacity:0,rotationX:-85,transformOrigin:'center top'},null,1.32,tl);
     reveal(select('.header'),{opacity:0,yPercent:-100},null,1.4,tl);
     tl.to('.hero-foot',{opacity:1,duration:.6},1.4);
    }
    select('main .section').forEach(section=>{
     const words=section.matches('.final-cta')?[]:select('h2 .split-word>span',section);
     reveal(words,{yPercent:110},section);
     reveal(select('.section-heading .eyebrow,.section-heading>p',section),{opacity:0,y:18},section);
    });
    reveal(select('.board-head,.board-note'),{opacity:0,y:18},document.querySelector('#fixtures'));
    select('.fixture').forEach((el,i)=>{const tl=reveal([el],{opacity:0,rotationX:-80,transformOrigin:'center top'},el);tl?.delay(i*.1)});
    reveal(select('.filters'),{opacity:0,y:16},document.querySelector('#squad'));
    reveal(select('.kit-layout .tilt-card'),{opacity:0,scale:.92,clipPath:'inset(0% 100% 0% 0%)'},document.querySelector('.kit-layout'));
    reveal(select('.kit-builder>.eyebrow,.shirt-preview,.builder-fields>label,.kit-builder>.magnet,.kit-builder>small'),{opacity:0,y:24},document.querySelector('.kit-builder'));
    select('.ticket').forEach((el,i)=>{const tl=reveal([el],{opacity:0,x:i%2?48:-48,rotation:i%2?2:-2,clipPath:'inset(0% 100% 0% 0%)'},el);tl?.delay(i*.12)});
    select('.club-grid>*').forEach(el=>reveal([el],{clipPath:'inset(0% 0% 100% 0%)'},el));
    reveal(select('.scarf-banner'),{opacity:0,x:-40},document.querySelector('#shop'));
    select('.products>article').forEach((el,i)=>{const tl=reveal([el],{opacity:0,y:36},el);tl?.delay(i*.12)});
    const map=document.querySelector('.pitch-map');
    if(map){const lines=select('.pitch-drawing>*',map);lines.forEach(line=>{const length=line.getTotalLength();gsap.set(line,{strokeDasharray:length,strokeDashoffset:length})});
     const tl=gsap.timeline({defaults,scrollTrigger:{trigger:map,start:'top 75%',once:true}});
     tl.to(lines,{strokeDashoffset:0,stagger:.1}).addLabel('gates');
     reveal(select('.gate',map),{opacity:0,scale:.5},null,'gates',tl);
    }
    select('.sticky-step,.faq details,.faq>div:first-child').forEach(el=>reveal([el],{opacity:0,y:28},el));
    const final=document.querySelector('.final-cta');
    if(final){const tl=gsap.timeline({defaults,scrollTrigger:{trigger:final,start:'top 75%',once:true}});
     reveal(select('.scarf-rule',final),{xPercent:-105},null,0,tl);
     reveal(select('h2 .split-word>span',final),{yPercent:110,scale:.9},null,.3,tl);
     reveal(select('.eyebrow,p,.magnet',final),{opacity:0,y:20},null,.4,tl);
    }
    // Image transforms live on the image, separate from card and block entrances.
    select('.kit-layout .tilt-card>img,.club-grid figure>img,.product-image>img,.brand-gallery>img').forEach(img=>{
     reveal([img],{scale:1.08,clipPath:'inset(0% 0% 100% 0%)'},img);
    });
    select('.hero-background,.club-photo img,.supporters-block img').forEach(img=>{
     gsap.fromTo(img,{translate:'0 -10px'},{translate:'0 10px',ease:'none',scrollTrigger:{trigger:img.closest('section,figure'),start:'top bottom',end:'bottom top',scrub:1}});
    });
    if(brand)select('.palette>div,.brand-gallery>img,.brand-crest').forEach(el=>reveal([el],{opacity:0,y:30},el));
   });
   let disposed=false;
   const refresh=()=>{if(!disposed)ScrollTrigger.refresh()};
   document.fonts.ready.then(refresh);
   const images=[...document.images];images.forEach(img=>img.addEventListener('load',refresh));
   return()=>{disposed=true;images.forEach(img=>img.removeEventListener('load',refresh));context.revert()};
  });
  return()=>media.revert();
 },[brand]);
 // Filtered cards mount visible, then deal in without rebuilding the page intro.
 useLayoutEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=gsap.context(()=>{const cards=gsap.utils.toArray('.player');gsap.set(cards,{opacity:0,y:48,rotation:3});gsap.to(cards,{opacity:1,y:0,rotation:0,duration:.7,stagger:.1,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'.squad-grid',start:'top 75%',once:true}})});return()=>ctx.revert()},[filter,brand]);
}
