import React, {useEffect, useRef} from 'react';
import {PressedButton, SplitText, NumberTicker} from './ui/index.jsx';
export default function Hero(){
 const clock=useRef(null);
 useEffect(()=>{const update=()=>{if(clock.current)clock.current.textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})};update();const timer=setInterval(update,1000);return()=>clearInterval(timer)},[]);
 return <section className="hero night cinematic-hero" id="top">
 <div className="container hero-shell"><div className="hero-grid">
 <div className="hero-copy hero-intro"><p className="eyebrow">A SUNRISE ALARM CLOCK + SLEEP LIGHT</p><SplitText as="h1" hero>Wake up to the <em>sun,</em> not the siren.</SplitText><p className="lead">A little light. A softer start. Dawnkeep fills your room with a slow, warm sunrise before you open your eyes.</p><PressedButton href="#rewards">Back a better morning from $79</PressedButton><div className="hero-clock"><span ref={clock} aria-label="Current local time">05:30</span><div>Sunrise in 30 min<small>YOUR MORNING, GENTLY.</small></div></div></div>
 <div className="hero-product hero-intro"><figure><img src="/assets/nightstand.jpg" alt="The glowing Dawnkeep sunrise lamp on a bedside table" loading="eager" fetchPriority="high"/></figure><div className="photo-caption"><span>YOUR OWN LITTLE PIECE OF SUNRISE.</span><span>01 / NIGHT TO LIGHT</span></div></div>
 </div><div className="kickstarter-bar hero-intro"><div className="campaign-label"><span className="campaign-dot"/>KICKSTARTER<small>Launching November 2026</small></div><div><strong><NumberTicker value={0} suffix="%"/></strong><div className="campaign-progress" role="progressbar" aria-label="Campaign funding" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}><span/></div><small>FUNDED</small></div><div><strong><NumberTicker value={0}/></strong><small>BACKERS</small></div><div><strong>Coming soon</strong><small>DAYS LEFT / OPENS AT LAUNCH</small></div></div></div></section>
}
