import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

const EASE = 'expo.out'
const START = 'top 85%'
const CARDS = '.feature-stats article, .reward-card, .goal-grid article, .timeline article, .questions article, .steps article, .story-note, .feature-images figure'

// Layout effect: from-states are set before first paint, so nothing flashes. No JS = no hidden content.
export function useScrollMotion(route) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ lerp: 0.12 })
      lenis.on('scroll', ScrollTrigger.update)
      const raf = t => lenis.raf(t * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)

      // Hero: fully readable by ~0.75s.
      const heroLines = document.querySelector('.hero h1') ? SplitText.create('.hero h1', { type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true }) : { lines: [] }
      gsap.timeline({ defaults: { ease: EASE } })
        .from('header', { yPercent: -100, duration: 0.5 })
        .from(heroLines.lines, { yPercent: 110, duration: 0.6, stagger: 0.07 }, 0)
        .from('.hero .eyebrow, .hero-description, .hero-actions', { y: 16, opacity: 0, duration: 0.5, stagger: 0.04 }, 0.15)
        .from('.hero-visual > img', { scale: 1.08, duration: 1.4, ease: 'power3.out' }, 0)

      // Content stays readable before and after scroll-triggered movement.
      gsap.utils.toArray('main h2, .final-cta h2').forEach(h => {
        ScrollTrigger.create({ trigger: h, start: START, once: true, onEnter: () => {
          gsap.from(h, { y: 24, duration: 0.7, ease: EASE, clearProps: 'transform' })
        } })
      })
      ScrollTrigger.batch(CARDS, { start: START, once: true, onEnter: els =>
        gsap.fromTo(els, { y: 32 }, { y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' }) })

      // Parallax through the existing `translate: 0 var(--py)` hook, so hover transforms stay free.
      gsap.utils.toArray('[data-speed]').forEach(el => {
        const d = Number(el.dataset.speed) > 0 ? 24 : -24
        gsap.fromTo(el, { '--py': `${-d}px` }, { '--py': `${d}px`, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
      })

      // Dawnkeep signature: the sun lifts toward the horizon as the morning unfolds.
      if (document.querySelector('.rising-sun')) {
        gsap.fromTo('.rising-sun', { y: 160 }, { y: -100, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 } })
        gsap.to('.clock-pulse', { scale: 1.65, opacity: 0.4, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      }

      // Counters.
      gsap.utils.toArray('[data-count]').forEach(el => {
        const to = Number(el.dataset.count), dec = Number(el.dataset.dec || 0), o = { v: 0 }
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
      document.fonts.ready.then(() => ScrollTrigger.refresh())
      // Lazy images change section heights after load; re-measure so triggers stay at top 85%.
      document.querySelectorAll('img').forEach(i => i.complete || i.addEventListener('load', () => ScrollTrigger.refresh(), { once: true }))

      return () => {
        gsap.ticker.remove(raf); gsap.ticker.remove(drift); lenis.destroy()
        document.removeEventListener('click', anchor)
        if (marquee) { ['mouseenter', 'focusin'].forEach(e => marquee.removeEventListener(e, pause)); ['mouseleave', 'focusout'].forEach(e => marquee.removeEventListener(e, resume)) }
      }
    })
    return () => mm.revert()
  }, [route])
}

