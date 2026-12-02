import {useEffect,useRef,useState} from 'react';
export default function Header(){
 const [open,setOpen]=useState(false),toggle=useRef(null);
 useEffect(()=>{const close=e=>{if(e.key==='Escape'&&open){setOpen(false);toggle.current?.focus()}};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close)},[open]);
 return <header className="header"><a href="#/" aria-label="Puddle and Pip home"><img className="logo" src="/assets/logo.svg" alt="Puddle and Pip" /></a><button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={()=>setOpen(!open)}>{open?'Close menu':'Menu'} <span aria-hidden="true">{open?'×':'?'}</span></button><nav id="main-nav" className={open?'is-open':''} aria-label="Main navigation" onClick={()=>setOpen(false)}><a href="#books">Our books</a><a href="#snacks">Our snacks</a><a href="#parents">For grown-ups</a><a href="#playtime">Playtime</a><a href="#questions">Questions</a></nav><a className="button small" href="#club">Join the puddle club <span aria-hidden="true">&rarr;</span></a></header>
}
