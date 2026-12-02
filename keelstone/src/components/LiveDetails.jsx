import {useEffect,useState} from 'react';
const stories=[['First keys. A new chapter.','Home cover for the place you make your own.'],['Open roads. A clearer horizon.','Auto cover that moves with your plans.'],['Big adventures. Solid backup.','Travel cover for wherever life takes you.']];
export default function LiveDetails({onClaim,onSaved,count}){
 const [index,setIndex]=useState(0);const [paused,setPaused]=useState(false);
 useEffect(()=>{if(paused||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const id=setInterval(()=>setIndex(v=>(v+1)%stories.length),6000);return()=>clearInterval(id)},[paused]);
 return <section className="live-details section"><div><span className="eyebrow"><span className="status-dot"/> YOUR NEXT CHAPTER</span><h2 key={index}>{stories[index][0]}</h2><p>{stories[index][1]}</p><div className="story-controls">{stories.map((_,i)=><button key={i} aria-label={`Show story ${i+1}`} aria-pressed={index===i} onClick={()=>setIndex(i)}>{String(i+1).padStart(2,'0')}</button>)}<button onClick={()=>setPaused(v=>!v)}>{paused?'Play':'Pause'}</button></div></div><div className="service-panel"><span className="eyebrow">A CLEARER WAY FORWARD</span><h3>Everything in its place.</h3><p>Explore your cover or walk through the first step of a claim.</p><button className="button" onClick={onSaved}>My shortlist <span>{count}</span></button><button className="text-action" onClick={onClaim}>Start a claim preview &#8599;</button><small>Interactive demos. No information is sent.</small></div></section>
}

