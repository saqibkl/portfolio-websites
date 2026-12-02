import {useEffect, useRef, useState} from 'react';
export default function Header() {
 const [open,setOpen]=useState(false);const toggle=useRef(null);
 useEffect(()=>{const close=e=>{if(e.key==='Escape'){setOpen(false);toggle.current?.focus()}};const reset=()=>setOpen(false);addEventListener('keydown',close);addEventListener('hashchange',reset);return()=>{removeEventListener('keydown',close);removeEventListener('hashchange',reset)}},[]);
 return <header className="header"><a href="#/" aria-label="Keelstone home"><img className="logo" src="/assets/parent-white.svg" alt="Keelstone" /></a><button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" onClick={()=>setOpen(v=>!v)}>{open?'Close':'Menu'} <span aria-hidden="true">{open?'×':'?'}</span></button><nav id="main-navigation" className={open?'is-open':''} aria-label="Main navigation" onClick={()=>setOpen(false)}><a href="#coverage">Our cover</a><a href="#compare">Compare</a><a href="#prepare">Get ready</a><a href="#why">Why Keelstone</a><a href="#claims">Claims</a></nav><a className="button small" href="#quote">Find my cover <span>&#8599;</span></a></header>
}
