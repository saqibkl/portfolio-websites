import { SplitText } from './ui/Alive';
﻿import { useState } from 'react';

const guides = [
  { name: 'Deck boxes', image: 'leather-box.png', alt: 'Engraved leather Gildcrow deck box', title: 'A little care. A proper roost.', intro: 'Keep your favourite deck ready for its next outing.', steps: ['Clear loose dust with a soft, dry cloth before putting your cards away.', 'Keep your box away from damp surfaces and prolonged direct sunlight.', 'Check the final launch dimensions against your sleeved deck before choosing your box.'] },
  { name: 'Leather playmats', image: 'playmat.png', alt: 'Gildcrow leather playmat', title: 'Make room for the next hand.', intro: 'A few simple habits for a table worth coming back to.', steps: ['Start with a clean, dry table and keep drinks outside your playing area.', 'Use a soft, dry cloth for surface dust. Avoid soaking or harsh household cleaners.', 'Store flat when possible, away from heat. Follow the supplied care instructions when your mat arrives.'] },
  { name: 'Card sleeves', image: 'sleeves.png', alt: 'Gildcrow card sleeves and packaging', title: 'Keep every shuffle feeling good.', intro: 'Look after the layer that looks after your cards.', steps: ['Check sleeve dimensions against your cards before choosing a pack at launch.', 'Sleeve cards with clean, dry hands and avoid forcing a tight fit.', 'Replace split or visibly marked sleeves so your deck stays consistent at the table.'] },
];

export function CareGuide() {
  const [active, setActive] = useState(0);
  function selectWithKeys(event, index) {
    const next = event.key === 'ArrowRight' ? (index + 1) % guides.length : event.key === 'ArrowLeft' ? (index + guides.length - 1) % guides.length : event.key === 'Home' ? 0 : event.key === 'End' ? guides.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`care-tab-${next}`)?.focus();
  }
  return <section className="section care-guide" id="care" aria-labelledby="care-heading">
    <div className="section-top"><p className="eyebrow">03 / THE LONG GAME / GEAR CARE</p><p>Good habits for the gear<br />you bring to every table.</p></div>
    <SplitText id="care-heading" className="content-block">KEEP IT IN PLAY.</SplitText>
    <div className="care-tabs" role="tablist" aria-label="Choose your gear">{guides.map((guide, index) => <button key={guide.name} id={`care-tab-${index}`} role="tab" aria-selected={active === index} aria-controls={`care-panel-${index}`} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => selectWithKeys(event, index)}><span>0{index + 1}</span>{guide.name}</button>)}</div>
    {guides.map((guide, index) => <div key={guide.name} id={`care-panel-${index}`} role="tabpanel" aria-labelledby={`care-tab-${index}`} hidden={active !== index} tabIndex={0} className="care-panel">
      <div className="care-photo"><img src={`/assets/${guide.image}`} alt={guide.alt} loading="lazy" /><span>HANDLE WITH CHARACTER.</span></div>
      <div className="care-copy"><h3>{guide.title}</h3><p>{guide.intro}</p><ol>{guide.steps.map(step => <li key={step}>{step}</li>)}</ol><a className="text-link" href="#gear">Find your next favourite <span aria-hidden="true">↗</span></a></div>
    </div>)}
  </section>;
}

const questions = [
  ['Can I buy Gildcrow gear right now?', 'This is a launch preview. Explore the collection and save your favourites to Your table. Final prices, rewards, and ordering details will be revealed at launch.'],
  ['Will the boxes and sleeves fit my cards?', 'Final dimensions and capacities are still to come. Before pledging, compare the published measurements with your cards, including sleeves. Join the launch list to hear when those details are available.'],
  ['Is the original game part of the accessories?', 'The original card game is a separate part of the Gildcrow collection. The campaign previews both accessories and a game + gear option. Final reward contents will be confirmed at launch.'],
  ['Does saving gear reserve it for me?', 'Your table is a personal shortlist stored in this browser. It helps you remember your favourites, but does not place an order, reserve stock, or create a pledge. You can remove items at any time.'],
  ['Where can I find shipping and delivery details?', 'Shipping destinations, costs, and delivery estimates have not been announced here yet. Check the final campaign details before making a pledge.'],
];

export function Faq() {
  const [open, setOpen] = useState(0);
  return <section className="section flock-faq" id="faq" aria-labelledby="faq-heading">
    <div className="faq-intro"><p className="eyebrow">06 / BEFORE YOU TAKE A SEAT</p><SplitText id="faq-heading">HOUSE<br /><em>RULES.</em></SplitText><p>A few things to know before the first flock takes flight.</p><a className="text-link" href="#signup">Keep me in the loop <span aria-hidden="true">↗</span></a></div>
    <div className="faq-list">{questions.map(([question, answer], index) => <article className={`faq-item ${open === index ? 'is-open' : ''}`} key={question}><h3><button id={`faq-question-${index}`} aria-expanded={open === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(open === index ? null : index)}><span className="faq-number">0{index + 1}</span><span>{question}</span><span className="faq-plus" aria-hidden="true">+</span></button></h3><div className="faq-answer" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} inert={open !== index ? '' : undefined}><div><p>{answer}</p></div></div></article>)}</div>
  </section>;
}


