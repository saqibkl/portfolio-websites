import React,{useEffect,useRef,useState} from 'react';
import {Button} from '../App';
export default function Header({brand,open}){
 const [expanded,setExpanded]=useState(false);const toggle=useRef(null);
 useEffect(()=>{setExpanded(false)},[brand]);
 useEffect(()=>{if(!expanded)return;const close=e=>{if(e.key==='Escape'){setExpanded(false);toggle.current?.focus()}};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close)},[expanded]);
 return <header className="header"><a className="logo" href="#/" aria-label="Mossling home"><img src="/assets/mossling-wordmark.svg" alt="Mossling"/></a><button ref={toggle} className="menu-toggle" aria-expanded={expanded} aria-controls="main-navigation" onClick={()=>setExpanded(!expanded)}>{expanded?'Close ×':'Menu ☰'}</button><nav id="main-navigation" className={expanded?'is-open':''} aria-label="Main navigation" onClick={()=>setExpanded(false)}>{brand?<a href="#/">Back to the forest ↗</a>:<><a href="#play">Let's play</a><a href="#inside">The little world</a><a href="#parents">For grown-ups</a><a href="#first-walk">First walk</a><a href="#outside">Outside ideas</a></>}</nav><Button className="small" onClick={()=>open()}>Meet your Mossling <span>↗</span></Button></header>
}
