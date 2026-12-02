import { useEffect } from 'react';
export default function usePuddleMotion(route) {
 useEffect(() => {
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const splash = e => {
   if (media.matches || !e.target.closest('a,button,.friend')) return;
   const ripple = document.createElement('span');
   ripple.className = 'click-splash';
   ripple.setAttribute('aria-hidden','true');
   const target = e.target.closest('a,button,.friend').getBoundingClientRect();
   ripple.style.left = `${e.detail ? e.clientX : target.left + target.width / 2}px`;
   ripple.style.top = `${e.detail ? e.clientY : target.top + target.height / 2}px`;
   document.body.appendChild(ripple);
   const animation = ripple.animate([{transform:'translate(-50%,-50%) scale(.15)',opacity:1},{transform:'translate(-50%,-50%) scale(1.7)',opacity:0}],{duration:480,easing:'cubic-bezier(.16,1,.3,1)'});
   animation.onfinish = () => ripple.remove();
  };
  document.addEventListener('click',splash);
  return () => {document.removeEventListener('click',splash);document.querySelectorAll('.click-splash').forEach(el=>el.remove());};
 },[route]);
}
