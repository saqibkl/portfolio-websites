import React,{useState} from 'react';
import {A} from './UI';

const options=[
  {label:'Phone alarm',title:'Your phone does a lot.',intro:'An alarm may already be one of them. Keep what works for you, or give your bedside a different role.',image:'app.jpg',alt:'Dawnkeep companion app displayed on a phone',rows:[['Wake-up cue','Usually a sound or vibration at your chosen time.'],['Bedside setup','Your alarm lives alongside your messages, apps and notifications.'],['Your routine','Use the alarm settings available on your phone.']],note:'Phone features vary by device and alarm app.'},
  {label:'Dawnkeep',title:'One little job. A softer start.',intro:'A dedicated place for your wake-up routine, with gradual light before your alarm and a dial within reach.',image:'nightstand.jpg',alt:'Dawnkeep sunrise clock on a bedside table',rows:[['Wake-up cue','A 30-minute sunrise, with optional birdsong at wake time.'],['Bedside setup','Set your alarm on the clock. Your phone can charge elsewhere.'],['Your routine','Use the dial on its own, or the optional app for schedules.']],note:'Dawnkeep is a planned product. Explore the roadmap and campaign details before choosing a reward.'}
];
export default function Comparison(){
  const [active,setActive]=useState(1);
  const item=options[active];
  function navigate(e){if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?1:1-active;setActive(next);document.getElementById(`bedside-tab-${next}`)?.focus()}
  return <section id="compare" className="comparison section-pad" aria-labelledby="comparison-title">
    <div className="section-heading "><div><p className="eyebrow">A LITTLE BEDSIDE PERSPECTIVE</p><h2 id="comparison-title">Same wake-up time.<br/><em>A different beginning.</em></h2></div><p>There is more than one way to meet the morning.<br/>Find the setup that feels right for you.</p></div>
    <div className="bedside-tabs" role="tablist" aria-label="Compare your bedside setup">{options.map((option,i)=><button key={option.label} id={`bedside-tab-${i}`} role="tab" aria-selected={active===i} aria-controls="bedside-panel" tabIndex={active===i?0:-1} onKeyDown={navigate} onClick={()=>setActive(i)}><span>0{i+1}</span>{option.label}<span aria-hidden="true">{active===i?'↗':'+'}</span></button>)}</div>
    <div id="bedside-panel" role="tabpanel" aria-labelledby={`bedside-tab-${active}`} tabIndex={0} className="bedside-panel">
      <div className="bedside-photo"><img key={item.image} src={A+item.image} alt={item.alt} loading="lazy"/><span className="bedside-caption">YOUR NIGHTSTAND / YOUR CHOICE</span></div>
      <div key={active} className="bedside-details"><h3>{item.title}</h3><p>{item.intro}</p><dl>{item.rows.map(([label,description],i)=><div key={label} style={{'--row-delay':`${i*75}ms`}}><dt>{label}</dt><dd>{description}</dd></div>)}</dl><p className="bedside-note">{item.note}</p><a className="bedside-link" href={active===1?'#rewards':'#how'}>{active===1?'Find your Dawnkeep':'Try the sunrise preview'} <span aria-hidden="true">↗</span></a></div>
    </div>
  </section>
}
