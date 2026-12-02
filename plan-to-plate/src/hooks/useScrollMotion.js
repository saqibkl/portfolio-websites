import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

const EASE = 'expo.out'
const START = 'top 85%'
const CARDS = '.step, .recipe, .benefit, .week-card, .note-stats > div, .live-note, .swap-picker, .swap-result, .price-grid > article, .faq details, .footer-top > div, .footer-top form, .footer-bottom'

// Layout effect: from-states are set before first paint, so nothing flashes. No JS = no hidden content.
export default function useScrollMotion(route) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    let stopMotion = () => {}
    try { mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ lerp: 0.12, prevent: node => !!node.closest('.dialog') })
      lenis.on('scroll', ScrollTrigger.update)
      const raf = t => lenis.raf(t * 1000)
      gsap.ticker.add(raf)
      stopMotion = () => { gsap.ticker.remove(raf); lenis.destroy() }
      gsap.ticker.lagSmoothing(0)

      // Hero: fully readable by ~0.75s.
      const heroLines = document.querySelector('.hero h1') ? SplitText.create('.hero h1', { type: 'lines', mask: 'lines', linesClass: 'line' }) : { lines: [] }
      gsap.timeline({ defaults: { ease: EASE } })
        .from('header', { yPercent: -100, duration: 0.5 })
        .from(heroLines.lines, { yPercent: 110, duration: 0.6, stagger: 0.05 }, 0)
        .from('.hero .eyebrow, .hero-copy > p, .hero-actions, .hero-proof', { y: 16, opacity: 0, duration: 0.5, stagger: 0.04 }, 0.15)
        .from('.image-frame > img', { scale: 1.08, duration: 1.4, ease: 'power3.out' }, 0)

      // Dinner slips arrive on the kitchen planner, with reduced motion handled by matchMedia.
      gsap.from('.dish-slip', { x: 70, y: 18, rotation: 4, opacity: 0, duration: 0.4, stagger: 0.09, ease: 'power3.out', delay: 0.2 })

      // Section titles by line.
      gsap.utils.toArray('main h2, .closing h2').forEach(h => {
        const split = SplitText.create(h, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: s =>
          gsap.from(s.lines, { yPercent: 110, duration: 0.7, stagger: 0.08, ease: EASE, scrollTrigger: { trigger: h, start: START, once: true } }) })
        return split
      })

      // Cards and blocks: batched stagger.
      gsap.set(CARDS, { y: 32, opacity: 0 })
      ScrollTrigger.batch(CARDS, { start: START, once: true, onEnter: els =>
        gsap.to(els, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' }) })

      // Parallax through the existing `translate: 0 var(--py)` hook, so hover transforms stay free.
      gsap.utils.toArray('[data-speed]').forEach(el => {
        const d = Number(el.dataset.speed) > 0 ? 24 : -24
        gsap.fromTo(el, { '--py': `${-d}px` }, { '--py': `${d}px`, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
      })

      // Counters.
      gsap.utils.toArray('[data-count]').forEach(el => {
        const to = Number(el.dataset.count), dec = Number(el.dataset.dec), o = { v: 0 }
        el.textContent = (0).toFixed(dec)
        gsap.to(o, { v: to, duration: 1.2, ease: 'power3.out', onUpdate: () => { el.textContent = o.v.toFixed(dec) }, scrollTrigger: { trigger: el, start: START, once: true } })
      })

      // Scroll progress bar.
      gsap.to('.scroll-progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })

      const anchor = e => {
        const a = e.target.closest('a[href^="#"]')
        if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
        const target = document.getElementById(a.hash.slice(1))
        if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -90 }) }
      }
      document.addEventListener('click', anchor)
      document.fonts.ready.then(() => ScrollTrigger.refresh())
      // Lazy images change section heights after load; re-measure so triggers stay at top 85%.
      document.querySelectorAll('img').forEach(i => i.complete || i.addEventListener('load', () => ScrollTrigger.refresh(), { once: true }))

      return () => {
        stopMotion()
        document.removeEventListener('click', anchor)

      }
    }) } catch (error) {
      stopMotion()
      mm.revert()
      document.querySelectorAll(CARDS).forEach(el => {
        el.style.removeProperty('opacity'); el.style.removeProperty('transform')
      })
      console.warn('Motion unavailable; showing the full page.', error)
    }
    return () => mm.revert()
  }, [route])
}


