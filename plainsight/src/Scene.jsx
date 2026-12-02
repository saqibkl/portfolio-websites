import React,{useRef,useEffect,useLayoutEffect,useState} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import gsap from 'gsap';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const hero='/img/brand-v2/ptp_hero-sculpture_v01.png';
const images={0:'connect',1:'read',2:'explain',4:'act'};
const available=import.meta.glob('/public/img/brand-v2/*.png',{query:'?url',import:'default'});
export function ChapterImage({chapter}){const src=`/img/brand-v2/ptp_chapter-${images[chapter]}_v01.png`;return available['/public'+src]?<figure className={`chapter-art art-${chapter}`}><img src={src} loading="lazy" alt={`A new perspective on ${images[chapter]}`}/></figure>:null}
function useScene(host,motion,kind,shape){
 const morph=useRef({value:shape||0});
 useEffect(()=>{const tween=gsap.to(morph.current,{value:shape||0,duration:.8,ease:'power3.out'});return()=>tween.kill()},[shape]);
 const [ready,setReady]=useState(false),[mediaVersion,setMediaVersion]=useState(0);
 useEffect(()=>{const mq=matchMedia('(min-width: 769px) and (prefers-reduced-motion: no-preference)');const change=()=>setMediaVersion(n=>n+1);mq.addEventListener('change',change);return()=>mq.removeEventListener('change',change)},[]);
 useEffect(()=>{
  const el=host.current;setReady(false);
  const mq=matchMedia('(min-width: 769px) and (prefers-reduced-motion: no-preference)');
  if(!motion||!mq.matches)return;
  let renderer,environment,pmrem,room,observer,resize,ctx,raf=0,visible=false,disposed=false;
  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(35,1,.1,60),group=new THREE.Group();camera.position.set(0,0,8);scene.add(group);
  const pointer={x:0,y:0},scroll={value:0,velocity:0};
  const onPointer=e=>{const r=el.closest('section').getBoundingClientRect();pointer.x=(e.clientX-r.left)/r.width-.5;pointer.y=(e.clientY-r.top)/r.height-.5};
  const stop=()=>{cancelAnimationFrame(raf);raf=0};
  const release=()=>{if(disposed)return;disposed=true;stop();observer?.disconnect();resize?.disconnect();ctx?.revert();el.closest('section')?.removeEventListener('pointermove',onPointer);document.removeEventListener('visibilitychange',visibility);scene.traverse(o=>{o.geometry?.dispose();if(o.material)[o.material].flat().forEach(m=>m.dispose())});environment?.dispose();room?.dispose();pmrem?.dispose();renderer?.dispose();renderer?.domElement.remove()};
  
  function visibility(){stop();if(!document.hidden&&visible&&!disposed)render()}
  let positions,points;
  function render(){if(disposed||!visible||document.hidden)return;const t=performance.now()*.001;scroll.velocity*=.94;
   if(kind==='planes'){group.rotation.set(-.32+Math.sin(t*.4)*.06+pointer.y*.13,Math.sin(t*.25)*.18+morph.current.value*.16+pointer.x*.25+scroll.value*.8,-.22+scroll.value*.35);group.position.y=Math.sin(t*.7)*.12;group.children.filter(o=>o.isMesh).forEach((p,i)=>{p.position.y=(i?1:-1)*(.62+morph.current.value*.3);p.position.x=(i?.35:-.35);p.position.z=(i?.25:-.25);p.rotation.z=(i?1:-1)*(.12+morph.current.value*.19)})}
   else{for(let i=0;i<positions.length/3;i++){const col=i%100,row=Math.floor(i/100),x=(col/99-.5)*14,wave=Math.sin(x*.9+t*.35+row*.15)*( .45+scroll.velocity*.65)+(row-9)*.055,line=x*.19+Math.sin(col*.16)*.08+(row-9)*.012;positions[i*3+1]=THREE.MathUtils.lerp(wave,line,scroll.value)}points.geometry.attributes.position.needsUpdate=true}
   renderer.render(scene,camera);raf=requestAnimationFrame(render)
  }
  try{
   renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setClearColor(0,0);el.appendChild(renderer.domElement);
   if(kind==='planes'){
    pmrem=new THREE.PMREMGenerator(renderer);room=new RoomEnvironment();environment=pmrem.fromScene(room,.04).texture;scene.environment=environment;scene.add(new THREE.HemisphereLight(0xeaebff,0x181439,3));const light=new THREE.DirectionalLight(0xc3d989,5);light.position.set(2,4,3);scene.add(light);
    const rim=new THREE.DirectionalLight(0xc3d989,3);rim.position.set(-3,1,2);scene.add(rim);const back=new THREE.PointLight(0xaaa8e1,35,15);back.position.set(1,2,-2);scene.add(back);group.scale.setScalar(el.closest('.hero')?1.06:1.25);const geometry=new RoundedBoxGeometry(3.4,1.5,.26,5,.12);for(let i=0;i<2;i++){const material=new THREE.MeshPhysicalMaterial({color:0xeaebff,metalness:0,roughness:.08,transmission:1,thickness:.6,clearcoat:1,iridescence:.2,attenuationColor:new THREE.Color(0x7c7ac0),attenuationDistance:1.8,ior:1.46,transparent:true,opacity:1,envMapIntensity:1.8});const plane=new THREE.Mesh(geometry,material);plane.rotation.x=-.25;group.add(plane);}
   }else{
    positions=new Float32Array(100*18*3);for(let i=0;i<1800;i++){positions[i*3]=(i%100/99-.5)*14;positions[i*3+2]=(Math.floor(i/100)-9)*.05}const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));points=new THREE.Points(geometry,new THREE.PointsMaterial({color:0xaaa8e1,size:.025,transparent:true,opacity:.65,depthWrite:false}));group.add(points);camera.position.z=10;
    
   }
   ctx=gsap.context(()=>{gsap.to(scroll,{value:1,ease:'none',scrollTrigger:{trigger:el.closest('section'),start:'top bottom',end:'bottom top',scrub:1,onUpdate:self=>{scroll.velocity=Math.min(2,Math.abs(self.getVelocity())/1800)}}})},el);
   resize=new ResizeObserver(()=>{const {width,height}=el.getBoundingClientRect();renderer.setSize(width,height);camera.aspect=width/Math.max(height,1);camera.updateProjectionMatrix()});resize.observe(el);
   observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;stop();if(visible)render()},{rootMargin:'80px'});observer.observe(el);
   el.closest('section').addEventListener('pointermove',onPointer,{passive:true});document.addEventListener('visibilitychange',visibility);setReady(true);
  }catch{release();setReady(false)}
  return release;
 },[motion,kind,mediaVersion]);return ready;
}
export function Planes({motion,shape=0,compact=false}){const ref=useRef();const ready=useScene(ref,motion,'planes',shape);return <div className={`sculpture ${compact?'compact':''}`} aria-hidden="true"><div className="webgl-host" ref={ref}/>{!ready&&(compact?<svg viewBox="0 0 400 320" className="static-planes"><g fill="#7C7AC0" stroke="#C3D989" strokeWidth="1"><path d="M40 125 240 35 365 115 165 210Z"/><path opacity=".7" d="M40 210 240 120 365 200 165 295Z"/></g></svg>:available['/public'+hero]?<img className="scene-fallback" src={hero} alt="" onError={e=>e.currentTarget.style.display='none'}/>:null)}</div>}
export function DataField({motion}){const ref=useRef();useScene(ref,motion,'field',0);return <div className="data-field" ref={ref} aria-hidden="true"/>}
export function useChapterMotion(root,motion,page){useLayoutEffect(()=>{if(!motion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=gsap.context(()=>{
 const mm=gsap.matchMedia();mm.add('(min-width:769px)',()=>{
  gsap.utils.toArray('.chapter-art').forEach((el,i)=>{const modes=[{clipPath:'inset(0 100% 0 0)'},{scale:.86,filter:'blur(16px)',opacity:0},{clipPath:'polygon(0 0,0 0,0 100%,0 100%)'},{rotationX:35,y:70,opacity:0}];gsap.from(el,{...modes[i%4],ease:'none',scrollTrigger:{trigger:el,start:'top 95%',end:'top 40%',scrub:1}})});
  gsap.utils.toArray('.moment h2').forEach(el=>{const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(node=>{const frag=document.createDocumentFragment();[...node.textContent].forEach(c=>{const span=document.createElement('span');span.className='chapter-letter';span.textContent=c;frag.appendChild(span)});node.replaceWith(frag)});gsap.from(el.querySelectorAll('.chapter-letter'),{opacity:.15,y:18,stagger:.018,scrollTrigger:{trigger:el,start:'top 90%',end:'top 40%',scrub:1}})});
  gsap.utils.toArray('.moment-content').forEach(el=>gsap.to(el,{y:-30,ease:'none',scrollTrigger:{trigger:el.closest('.moment'),start:'top bottom',end:'bottom top',scrub:1}}));
 });
 gsap.utils.toArray('.reading h2,.reading p').forEach(el=>gsap.from(el,{y:24,opacity:0,duration:.6,scrollTrigger:{trigger:el,start:'top 94%',once:true}}));
 gsap.utils.toArray('.brief-row').forEach(el=>gsap.fromTo(el,{'--rule':'0'},{'--rule':'1',duration:.8,scrollTrigger:{trigger:el,start:'top 95%',once:true}}));
 gsap.from('.plan',{y:65,opacity:0,stagger:.14,duration:.8,scrollTrigger:{trigger:'.plans',start:'top 90%',once:true}});
 gsap.utils.toArray('.chapter-count').forEach(el=>{const count={value:0};gsap.to(count,{value:+el.dataset.value,duration:1.2,snap:{value:1},onUpdate:()=>{el.textContent=String(count.value).padStart(2,'0')},scrollTrigger:{trigger:el,start:'top 95%',once:true}})});
 },root);return()=>{ctx.revert();root.current?.querySelectorAll('.chapter-letter').forEach(span=>span.replaceWith(document.createTextNode(span.textContent)));root.current?.normalize()}},[motion,page])}
