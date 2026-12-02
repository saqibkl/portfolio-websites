import {useState} from 'react';
const activities = [
 {name:'Rainy afternoon',title:'Make a tiny rain orchestra.',time:'5 minutes',kit:'Just your hands and a little imagination.',steps:['Listen together. Can you hear a drip, a patter or a splash?','Tap your knees softly for drizzle, then clap for a big rain shower.','Take turns being the conductor. Raise a hand to get louder, lower it for quiet.']},
 {name:'Cosy storytime',title:'Give the story a new ending.',time:'10 minutes',kit:'Your favourite picture book and a comfy spot.',steps:['Read a page together and pause before you turn it.','Ask: what might our little hero do next? Try a silly voice for the answer.','Finish the book, then tell your own ending. Every idea gets a turn.']},
 {name:'Little makers',title:'Build a pocket-sized adventure.',time:'15 minutes',kit:'Paper, crayons and your free Pip sticker sheet.',steps:['Fold a sheet of paper in half to make a little adventure book.','Draw somewhere Pip could explore. A garden? The moon? Your kitchen?','Add a sticker, give your story a name and share it with your grown-up.']}
];
export default function Playtime(){
 const [active,setActive]=useState(0),[step,setStep]=useState(0);
 const activity=activities[active];
 function select(index){setActive(index);setStep(0)}
 return <section className="section playtime wave" id="playtime" aria-labelledby="playtime-title">
  <div className="section-heading reveal"><div><div className="eyebrow">SMALL MOMENTS / BIG IMAGINATIONS</div><h2 id="playtime-title">A little plan.<br/>A lot of play.</h2></div><p>No fancy kit needed. Pick your kind of day and try a tiny adventure together.</p></div>
  <div className="play-tabs" role="tablist" aria-label="Choose an activity">{activities.map((item,i)=><button key={item.name} id={`play-tab-${i}`} role="tab" aria-selected={active===i} aria-controls="play-panel" tabIndex={active===i?0:-1} onClick={()=>select(i)} onKeyDown={e=>{let next;if(e.key==='ArrowRight')next=(i+1)%activities.length;if(e.key==='ArrowLeft')next=(i+activities.length-1)%activities.length;if(e.key==='Home')next=0;if(e.key==='End')next=activities.length-1;if(next!==undefined){e.preventDefault();select(next);document.getElementById(`play-tab-${next}`)?.focus()}}}>{item.name}</button>)}</div>
  <div className="play-panel" id="play-panel" role="tabpanel" aria-labelledby={`play-tab-${active}`} tabIndex={0}>
   <div className="play-intro" key={active}><span className="play-time">{activity.time} together</span><h3>{activity.title}</h3><p>{activity.kit}</p><a className="text-link" href="#club">Pick up your free stickers +</a></div>
   <div className="play-instructions"><div className="play-progress" aria-label={`Step ${step+1} of 3`}>{activity.steps.map((_,i)=><button key={i} onClick={()=>setStep(i)} aria-label={`Go to step ${i+1}`} aria-pressed={step===i}>{i+1}</button>)}</div><p key={`${active}-${step}`} aria-live="polite">{activity.steps[step]}</p><button className="button" onClick={()=>setStep(s=>(s+1)%3)}>{step===2?'Try it again':'Next little step'} <span aria-hidden="true">&rarr;</span></button></div>
  </div>
 </section>
}
