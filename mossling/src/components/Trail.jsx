import React,{useEffect,useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// Uniform Catmull-Rom: one shared tangent per knot keeps every join smooth.
// Perturb the tangents, rather than each handle independently, to retain C1 continuity.
export function splinePath(points){
  const tangents=points.map((p,i)=>{
    const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
    return {x:(b.x-a.x)/6+Math.sin(i*2.399)*2.2,y:(b.y-a.y)/6+Math.cos(i*1.713)*2.2};
  });
  let d=`M${points[0].x} ${points[0].y}`;
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],t=tangents[i-1],u=tangents[i];
    d+=` C${a.x+t.x} ${a.y+t.y} ${b.x-u.x} ${b.y-u.y} ${b.x} ${b.y}`;
  }
  return d;
}

export function trailWaypoints(start,finish,width,sections){
  const points=[start];
  sections.slice(1,-1).forEach((section,i)=>{
    const h=section.bottom-section.top,top=section.top;
    if(i===0||i===3){
      // An entire ellipse plus a quarter turn carries the path through a full curl.
      const cx=width*(i===0?.37:.64),cy=top+h*.53;
      const rx=Math.min(width*.22,330),ry=Math.min(h*.30,290);
      for(let j=0;j<=10;j++){
        const angle=-Math.PI/2+j*Math.PI/4;
        points.push({x:cx+rx*Math.cos(angle),y:cy+ry*Math.sin(angle)});
      }
    }else{
      const left=i%2===0;
      points.push({x:width*(left?.28:.73),y:top+h*.18});
      points.push({x:width*(left?.66:.34),y:top+h*.63});
      points.push({x:width*(left?.48:.58),y:top+h*.94});
    }
  });
  points.push({x:width*.44,y:finish.y-170},finish);
  return points;
}

export default function Trail(){
  const ref=useRef(null);
  useEffect(()=>{
    const svg=ref.current,main=svg.parentElement;
    let animation,timer,disposed=false;
    const update=()=>{
      if(disposed)return;
      animation?.scrollTrigger?.kill();animation?.kill();
      if(innerWidth<768){svg.querySelectorAll('path').forEach(p=>p.removeAttribute('d'));return;}
      const bounds=main.getBoundingClientRect();
      const rect=el=>{const b=el.getBoundingClientRect();return {left:b.left-bounds.left,right:b.right-bounds.left,top:b.top-bounds.top,bottom:b.bottom-bounds.top};};
      const origin=main.querySelector('.trail-origin'),end=main.querySelector('.final-friend');
      if(!origin||!end)return;
      const a=rect(origin),b=rect(end),start={x:a.left,y:a.top};
      const finish={x:Math.min(bounds.width-40,b.right+72),y:Math.min(main.scrollHeight-40,b.bottom+72)};
      const sections=[...main.querySelectorAll('section')].map(rect);
      const d=splinePath(trailWaypoints(start,finish,bounds.width,sections));
      svg.setAttribute('viewBox',`0 0 ${bounds.width} ${main.scrollHeight}`);
      svg.querySelectorAll('path').forEach(p=>p.setAttribute('d',d));
      // Layering puts ink behind the art. These small knockouts also keep ink
      // out of transparent text and button surfaces, including during reveals.
      const protection=svg.querySelector('.trail-protection');
      protection.replaceChildren();
      main.querySelectorAll('h1,h2,h3,p,a,button,li,small,label,input,figcaption,.small-promises,.parent-promises,.hero-bottom span,.field-note').forEach(el=>{
        const r=rect(el),node=document.createElementNS('http://www.w3.org/2000/svg','rect');
        for(const [key,value] of Object.entries({x:r.left-12,y:r.top-12,width:r.right-r.left+24,height:r.bottom-r.top+24,rx:12,fill:'black'}))node.setAttribute(key,value);
        protection.appendChild(node);
      });
      const ink=svg.querySelector('.trail-reveal'),length=ink.getTotalLength();
      if(matchMedia('(prefers-reduced-motion: reduce)').matches){gsap.set(ink,{strokeDasharray:'none',strokeDashoffset:0});return;}
      animation=gsap.fromTo(ink,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:main,start:'top top',end:()=>`+=${Math.max(1,finish.y-innerHeight*.7)}`,scrub:.6}});
    };
    const schedule=()=>{clearTimeout(timer);timer=setTimeout(update,180);};
    const observer=new ResizeObserver(schedule);
    observer.observe(main);
    main.querySelectorAll('section,.container,img').forEach(el=>observer.observe(el));
    window.addEventListener('resize',schedule);
    main.addEventListener('load',schedule,true);
    document.fonts.ready.then(schedule);
    const settle=setTimeout(schedule,1600);
    const reveals=new IntersectionObserver(schedule,{threshold:1});
    main.querySelectorAll('section').forEach(el=>reveals.observe(el));
    schedule();
    return()=>{disposed=true;clearTimeout(timer);clearTimeout(settle);observer.disconnect();reveals.disconnect();window.removeEventListener('resize',schedule);main.removeEventListener('load',schedule,true);animation?.scrollTrigger?.kill();animation?.kill();};
  },[]);
  return <svg ref={ref} className="connected-trail" aria-hidden="true" preserveAspectRatio="none"><defs><mask id="trail-draw" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%"><path className="trail-reveal" fill="none" stroke="white" strokeWidth="12"/></mask><mask id="trail-content" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%"><rect width="100%" height="100%" fill="white"/><g className="trail-protection"/></mask></defs><g mask="url(#trail-content)"><path className="trail-dashes" mask="url(#trail-draw)"/></g></svg>;
}
