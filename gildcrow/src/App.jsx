import { useEffect, useRef, useState } from 'react';
import Brand from './components/Brand';
import LiveDetails from './components/LiveDetails';
import TableHome, { TableHeader, TableFooter } from './components/TableHome';
import useScrollMotion from './useScrollMotion';
export default function App() {
 const [brand,setBrand]=useState(location.hash === '#/brand');
 const root=useRef(null);
 useScrollMotion(root,brand);
 useEffect(()=>{const change=()=>setBrand(location.hash === '#/brand'); window.addEventListener('hashchange',change);return ()=>window.removeEventListener('hashchange',change)},[]);
 return <div ref={root}><div className="reading-progress" aria-hidden="true"/><a className="skip" href="#main">Skip to content</a><TableHeader brand={brand}/>{brand?<Brand/>:<main id="main" tabIndex={-1}><TableHome/><LiveDetails/></main>}<TableFooter/></div>;
}
