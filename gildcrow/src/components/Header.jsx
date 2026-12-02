import { useEffect, useRef, useState } from 'react';
export default function Header() {
 const [open, setOpen] = useState(false);
 const toggle = useRef(null);
 useEffect(() => {
  const close = event => { if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); } };
  const wide = matchMedia('(min-width: 901px)');
  const reset = () => { if (wide.matches) setOpen(false); };
  window.addEventListener('keydown', close); wide.addEventListener('change', reset);
  return () => { window.removeEventListener('keydown', close); wide.removeEventListener('change', reset); };
 }, [open]);
 return <header><a className="logo" href="#/" aria-label="Gildcrow home"><img src="/assets/gildcrow_logo-primary_v03.svg" alt="Gildcrow" /></a><button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? 'Close ×' : 'Menu ☰'}</button><nav id="main-navigation" className={open ? 'is-open' : ''} aria-label="Main navigation" onClick={event => { if (event.target.closest('a')) setOpen(false); }}><a href="#gear">The gear</a><a href="#game">The game</a><a href="#care">Gear care</a><a href="#faq">FAQ</a><a className="nav-cta" href="#kickstarter">Join the flock ↗</a></nav></header>;
}
