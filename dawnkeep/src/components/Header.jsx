import React,{useEffect,useRef,useState} from 'react';
import {A} from './UI';
export default function Header({cart,onCart,brand}){
 const [open,setOpen]=useState(false);const toggle=useRef();
 useEffect(()=>{const close=e=>{if(e.key==='Escape'){setOpen(false);toggle.current?.focus()}};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close)},[]);
 useEffect(()=>setOpen(false),[brand]);
 return <><div className="announcement">A little less alarm. A little more morning. <span>MEET YOUR NEW MORNING RITUAL ↗</span></div><header><a href="#/" aria-label="Dawnkeep home"><img src={A+'dawnkeep_logo-reversed_v05b.svg'} alt="Dawnkeep"/></a><button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="main-navigation" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'} <span aria-hidden="true">{open?'×':'☰'}</span></button><nav id="main-navigation" className={open?'is-open':''} aria-label="Main navigation" onClick={e=>{if(e.target.closest('a'))setOpen(false)}}>{brand?<a href="#/">Back to Dawnkeep ↗</a>:<><a href="#story">Our story</a><a href="#how">The ritual</a><a href="#compare">Compare</a><a href="#rewards">Rewards</a><a href="#faq">FAQ</a></>}</nav><button className="bag" onClick={()=>{setOpen(false);onCart()}} aria-label={`Open reward bag, ${cart.length} rewards`}>Your sunrise <span>{cart.length}</span> ↗</button></header></>
}
