import React,{useRef,useLayoutEffect} from 'react';
import gsap from 'gsap';
import './product-scenes.css';

function useSceneMotion(ref,motion){useLayoutEffect(()=>{
 if(!motion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const cleanups=[];
 const ctx=gsap.context(()=>{
  const mm=gsap.matchMedia();
  mm.add('(min-width:769px)',()=>{
   ref.current.querySelectorAll('.product-stack').forEach(stack=>gsap.from(stack.children,{y:95,x:35,rotation:0,opacity:0,stagger:.12,duration:1,ease:'power3.out',scrollTrigger:{trigger:stack,start:'top 92%',once:true}}));
  });
  const tl=gsap.timeline({paused:true,repeat:-1,repeatDelay:1});
  const steps=ref.current.querySelectorAll('.step-icon');
  if(steps.length){tl.set(steps,{textContent:'',border:'2px solid #EAEBFF',background:'transparent'},0);steps.forEach((el,i)=>{tl.set(el,{borderTopColor:'#7C7AC0'},i*1.6).to(el,{rotation:360,duration:1.1,ease:'none'},i*1.6).set(el,{textContent:'✓',rotation:0,border:'0px solid transparent',background:'#C3D989'},i*1.6+1.1)});tl.to({}, {duration:2});}
  const floats=gsap.to(ref.current.querySelectorAll('.integration-tile'),{z:10,duration:2.7,stagger:.18,yoyo:true,repeat:-1,ease:'sine.inOut',paused:true});
  const observer=new IntersectionObserver(([e])=>{[tl,floats].forEach(t=>t.paused(!e.isIntersecting||document.hidden))});observer.observe(ref.current);
  let visible=true;const visibility=()=>{visible=!document.hidden&&ref.current.getBoundingClientRect().bottom>0&&ref.current.getBoundingClientRect().top<innerHeight;[tl,floats].forEach(t=>t.paused(!visible))};document.addEventListener('visibilitychange',visibility);
  cleanups.push(()=>{observer.disconnect();document.removeEventListener('visibilitychange',visibility)});
 },ref);return()=>{cleanups.forEach(fn=>fn());ctx.revert()};
},[motion]);}

export function Integrations({motion}){const ref=useRef();useSceneMotion(ref,motion);return <div className="integration-scene" ref={ref}>
 <div className="scene-heading"><small>Connected, in plain sight</small><h2>Every tool. One plain story.</h2></div>
 <div className="integration-stage"><div className="integration-floor">
  <svg className="connection-lines" viewBox="0 0 600 600" aria-hidden="true">{[[100,100],[300,70],[500,100],[100,500],[300,530],[500,500]].map(([x,y],i)=><path key={i} d={`M ${x} ${y} L 300 300`}/>)}</svg>
  {['New invoice','Deal won','Refund'].map((t,i)=><span key={t} className={`signal-packet packet-${i}`}>{t}</span>)}
  {['Stripe','HubSpot','QuickBooks','Shopify','Slack','Xero'].map((name,i)=><div className={`integration-tile tool-${i}`} key={name}><span>{name}</span></div>)}
  <div className="integration-tile stack-tile"><svg viewBox="40 40 460 510" role="img" aria-label="Plainsight Stack mark"><use href="/assets/plainsight_logo-stack_white_v01.svg#symbol"/></svg></div>
 </div></div>
 <div className="integration-caption"><span>Six sources. A connected view.</span><a href="#/integrations">Explore integrations ↗</a></div>
 </div>}

const features=[
 ['Your Monday business brief','What changed, why it matters, and the sources behind every answer.',['Revenue up 12%','3 accounts expanded','Your Monday business brief'],['Stripe','HubSpot','Plainsight']],
 ['The reasons behind the numbers','Clear answers with the evidence behind them.',['Churn risk: Lumen & Co','Northstar renews in 21 days','Two renewals did the heavy lifting'],['Slack','HubSpot','Stripe']],
 ['A clear next step','Take the right context into your next conversation.',['Call Arcwell before Friday','Check in before renewal','Find room to grow'],['HubSpot','Xero','Plainsight']],
 ['One connected view','Your revenue, customers, and what comes next.',['Northstar · Renewal','Arcwell · Expansion','Lumen & Co · Check in'],['Stripe','Shopify','QuickBooks']]
];
export function FeatureTiles({motion}){const ref=useRef();useSceneMotion(ref,motion);return <div className="feature-scenes" ref={ref}><div className="scene-heading"><small>Less digging. More understanding.</small><h2>A brief that writes itself.</h2></div><div className="feature-tiles">{features.map(([title,body,items,sources],i)=><article className={`feature-tile feature-${i}`} key={title}><div className="feature-copy"><h3>{title}</h3><p>{body}</p></div><div className="product-stack">{items.map((item,j)=><div className={`product-card card-${j}`} key={item}><div className="product-card-meta"><span>0{j+1} / Your business</span><span className="source-chip">{sources[j]}</span></div><strong>{item}</strong><div className="card-rule"/><div className="card-rule short"/><span className="card-evidence">Source connected <span>↗</span></span></div>)}</div></article>)}</div></div>}

export function Checklist({motion}){const ref=useRef();useSceneMotion(ref,motion);return <div className="checklist-wrap" ref={ref}><div className="checklist-card"><div className="checklist-header"><span className="working-pill"><i/>Plainsight is working</span><h3>Monday brief, Week 12</h3><p>Your week, explained.</p></div><ol>{["Reading this week's revenue",'Finding what changed','Writing your next move'].map(t=><li key={t}><span className="step-icon" aria-hidden="true">✓</span><span>{t}</span></li>)}</ol><div className="checklist-footer"><span>CRM + billing + support</span><span>All connected ↗</span></div></div></div>}
