import React, {useState} from 'react';

const steps = [
  {title:'Notice something small', label:'Look', time:'01 / GET CURIOUS', copy:'Start with a fern, a beetle or a leaf. Say its name together and listen for the sounds hiding inside.', prompt:'Try asking: “What sound comes first in fern?”', icon:'◎'},
  {title:'Give each sound a letter', label:'Spell', time:'02 / HAVE A GO', copy:'Tap the letters and build the word. Leave a little thinking space. A fresh try is part of the adventure.', prompt:'Try asking: “Can you stretch the word out slowly?”', icon:'Aa'},
  {title:'Take the word with you', label:'Grow', time:'03 / HEAD OUTSIDE', copy:'Finish at a gentle stopping point, then look for the same word in the real world. A little discovery can travel a long way.', prompt:'Try asking: “Where might we find a fern on our next walk?”', icon:'✳'}
];
export function FirstWalk(){
  const [step,setStep]=useState(0);
  const current=steps[step];
  return <section className="section first-walk" id="first-walk" aria-labelledby="walk-title">
    <div className="section-heading reveal"><div><p className="eyebrow">A LITTLE GUIDE FOR YOUR FIRST GO</p><h2 id="walk-title">One small walk.<br/>{' '}<i>Three lovely moments.</i></h2></div><p>No big instructions to remember. Just a little curiosity, shared at their pace.</p></div>
    <div className="walk-layout reveal">
      <div className="walk-steps" role="tablist" aria-label="Your first walk">{steps.map((item,i)=><button key={item.label} id={'walk-tab-'+i} role="tab" aria-selected={step===i} aria-controls="walk-panel" tabIndex={step===i?0:-1} onClick={()=>setStep(i)} onKeyDown={e=>{let next;if(e.key==='ArrowRight'||e.key==='ArrowDown')next=(i+1)%3;if(e.key==='ArrowLeft'||e.key==='ArrowUp')next=(i+2)%3;if(e.key==='Home')next=0;if(e.key==='End')next=2;if(next!==undefined){e.preventDefault();setStep(next);document.getElementById('walk-tab-'+next)?.focus()}}} className={step===i?'selected':''}><span>0{i+1}</span><b>{item.label}</b><span aria-hidden="true">↗</span></button>)}</div>
      <div className="walk-panel" role="tabpanel" id="walk-panel" aria-labelledby={'walk-tab-'+step} tabIndex="0"><div key={step} className="walk-content"><span className="walk-icon" aria-hidden="true">{current.icon}</span><p className="eyebrow">{current.time}</p><h3>{current.title}</h3><p>{current.copy}</p><div className="walk-prompt">{current.prompt}</div></div><button className="text-link" onClick={()=>setStep((step+1)%3)}>{step===2?'Walk through again ↻':'Next little moment →'}</button></div>
    </div>
  </section>
}

const activities=[
  {word:'LEAF', category:'LOOK CLOSELY', title:'A tiny treasure hunt', copy:'Find a fallen leaf. Look at its edges, trace its shape in the air and think of three words to describe it.', tip:'Leave living plants where they grow.', time:'5 minutes', icon:'❧'},
  {word:'BIRD', category:'LISTEN A LITTLE', title:'The quietest concert', copy:'Pause by a window or on a walk. Listen for a bird, then take turns making up a word for the sound you heard.', tip:'No bird today? Listen for the wind instead.', time:'3 minutes', icon:'♫'},
  {word:'SEED', category:'MAKE SOMETHING', title:'Grow a word on paper', copy:'Draw an imaginary seed. Add a leaf for every nature word you can think of together. How wild will your plant become?', tip:'All you need is scrap paper and a pencil.', time:'10 minutes', icon:'✳'}
];
export function OutsideIdeas(){
  const [index,setIndex]=useState(0);
  const move=amount=>setIndex(i=>(i+amount+activities.length)%activities.length);
  return <section className="section outside-ideas" id="outside" aria-labelledby="outside-title"><div className="section-heading reveal"><div><p className="eyebrow">LESS SCREEN. MORE GREEN.</p><h2 id="outside-title">Let the adventure<br/>{' '}<i>spill outside.</i></h2></div><p>Little things to try together after play. No app, special kit or perfect weather required.</p></div>
    <div className="activity-carousel reveal" role="region" aria-roledescription="carousel" aria-label="Screen-free activity ideas"><div className="activity-window"><div className="activity-track" style={{transform:`translateX(-${index*100}%)`}}>{activities.map((item,i)=><article key={item.word} className="activity-slide" inert={i!==index?'':undefined} aria-hidden={i!==index} aria-roledescription="slide" aria-label={`${i+1} of ${activities.length}`}><div className="activity-art" aria-hidden="true"><span>{item.icon}</span><b>{item.word}</b><small>A WORD TO TAKE WITH YOU</small></div><div className="activity-copy"><p className="eyebrow">{item.category} · {item.time}</p><h3>{item.title}</h3><p>{item.copy}</p><p className="activity-tip">↳ {item.tip}</p></div></article>)}</div></div><div className="activity-controls"><span className="activity-count" aria-live="polite" aria-atomic="true">0{index+1} / 03 · {activities[index].word.toLowerCase()}</span><div className="activity-dots">{activities.map((item,i)=><button key={item.word} aria-label={'Show '+item.title} aria-current={i===index?'true':undefined} onClick={()=>setIndex(i)}/>)}</div><div className="activity-arrows"><button onClick={()=>move(-1)} aria-label="Previous activity">←</button><button onClick={()=>move(1)} aria-label="Next activity">→</button></div></div></div>
  </section>
}
