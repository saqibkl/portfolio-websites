import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

const EASE = 'expo.out'
const START = 'top 85%'
const CARDS = '.learning-card, .game-card, .walk-layout, .screens-layout, .parent-dashboard, .faq > div, .photo-wrap, .friend-copy, .activity-carousel, .brand-logos, .swatches button, .type-grid article'

// Animate visible content so failed scroll triggers cannot leave a section hidden.
export default function useScrollMotion(route) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ lerp: 0.12 })
      lenis.on('scroll', ScrollTrigger.update)
      const raf = t => lenis.raf(t * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)

      // Hero: fully readable by ~0.75s.
      const heroLines = SplitText.create('.hero h1', { type: 'lines', linesClass: 'line', autoSplit: true })
      gsap.timeline({ defaults: { ease: EASE } })
        .from('.header', { yPercent: -100, duration: 0.5 })
        .from(heroLines.lines, { y: 20, duration: 0.6, stagger: 0.07 }, 0)
        .from('.hero .eyebrow, .hero .intro, .hero .hero-foot, .hero-actions', { y: 16, duration: 0.5, stagger: 0.04 }, 0.15)
        .from('.hero-photo', { scale: 1.08, duration: 1.4, ease: 'power3.out' }, 0)

      // Section titles by line.
      gsap.utils.toArray('main h2').forEach(h => {
        // Keep native balanced wrapping on small screens; splitting can strand words.
        if (window.matchMedia('(max-width: 1000px)').matches) {
          gsap.from(h, { y: 20, duration: 0.7, ease: EASE, scrollTrigger: { trigger: h, start: START, once: true } })
          return
        }
        const split = SplitText.create(h, { type: 'lines', autoSplit: true, onSplit: s =>
          gsap.from(s.lines, { y: 20, duration: 0.7, stagger: 0.08, ease: EASE, scrollTrigger: { trigger: h, start: START, once: true } }) })
        return split
      })

      // Cards and blocks: batched stagger.
      gsap.set(CARDS, { y: 32 })
      ScrollTrigger.batch(CARDS, { start: START, once: true, onEnter: els =>
        gsap.to(els, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' }) })

      // Parallax through the existing `translate: 0 var(--py)` hook, so hover transforms stay free.
      gsap.utils.toArray('[data-speed]').forEach(el => {
        const d = Number(el.dataset.speed) > 0 ? 24 : -24
        gsap.fromTo(el, { '--py': `${-d}px` }, { '--py': `${d}px`, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
      })

      // Mossling signatures: a growing quest trail and a brief woodland greeting.
      gsap.utils.toArray('.quest-ink').forEach(path => {
        gsap.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.learning-grid', start: 'top 80%', end: 'bottom 55%', scrub: 0.6 } })
      })
      gsap.fromTo('.forest-leaves span', { y: -28, rotation: -15, opacity: 0 }, { y: 0, rotation: 12, opacity: 1, duration: 1.6, stagger: 0.16, ease: 'sine.out' })

      // Counters.
      gsap.utils.toArray('[data-count]').forEach(el => {
        const to = Number(el.dataset.count), dec = Number(el.dataset.dec || 0), o = { v: 0 }
        el.textContent = (0).toFixed(dec)
        gsap.to(o, { v: to, duration: 1.2, ease: 'power3.out', onUpdate: () => { el.textContent = o.v.toFixed(dec) }, scrollTrigger: { trigger: el, start: START, once: true } })
      })

      // Scroll progress bar.
      gsap.to('.scroll-progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })

      // Review marquee: constant drift, speeds up with scroll velocity, pauses on hover/focus.
      const track = document.querySelector('.ticker > div'), marquee = document.querySelector('.ticker')
      let offset = 0, paused = false
      const pause = () => { paused = true }, resume = () => { paused = false }
      const drift = (t, dt) => {
        const w = (track.scrollWidth + 16) / 2
        if (paused || !w || !ScrollTrigger.isInViewport(marquee)) return
        offset = (offset + Math.min(dt, 48) * (0.026 + Math.min(Math.abs(lenis.velocity), 35) * 0.006)) % w
        gsap.set(track, { x: -offset })
      }
      if (track) {
        gsap.ticker.add(drift)
        ;['mouseenter', 'focusin'].forEach(e => marquee.addEventListener(e, pause))
        ;['mouseleave', 'focusout'].forEach(e => marquee.addEventListener(e, resume))
      }

      const anchor = e => {
        const a = e.target.closest('a[href^="#"]')
        if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
        const target = document.getElementById(a.hash.slice(1))
        if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -90 }) }
      }
      document.addEventListener('click', anchor)
      let active = true
      const refresh = () => { if (active) ScrollTrigger.refresh() }
      document.fonts.ready.then(refresh)
      // Lazy images change section heights after load; re-measure so triggers stay at top 85%.
      const images = [...document.querySelectorAll('img')]
      images.forEach(i => i.complete || i.addEventListener('load', refresh, { once: true }))

      return () => {
        active = false
        images.forEach(i => i.removeEventListener('load', refresh))
        document.querySelectorAll('[data-count]').forEach(el => { el.textContent = el.dataset.count })
        gsap.ticker.remove(raf); gsap.ticker.remove(drift); lenis.destroy()
        document.removeEventListener('click', anchor)
        if (marquee) { ['mouseenter', 'focusin'].forEach(e => marquee.removeEventListener(e, pause)); ['mouseleave', 'focusout'].forEach(e => marquee.removeEventListener(e, resume)) }
      }
    })
    return () => mm.revert()
  }, [route])
}

