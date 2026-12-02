import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

const EASE = 'expo.out'
const START = 'top 85%'
const CARDS = '.product-card, .stats>div, .steps article, .questions details, .service-panel, .prep-card, .comparison-layout, .logo-sheets>div, .brand-rules>div, .swatches>div, .type-specimen, .mockups figure'

// Layout effect: from-states are set before first paint, so nothing flashes. No JS = no hidden content.
export function useScrollMotion(route) {
  const engine = useRef(null)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    try { mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ lerp: 0.12 }); engine.current = lenis
      lenis.on('scroll', ScrollTrigger.update)
      const raf = t => lenis.raf(t * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)

      // Hero: fully readable by ~0.75s.
      if (document.querySelector('.hero h1')) {
      const heroLines = SplitText.create('.hero h1', { type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true })
      gsap.timeline({ defaults: { ease: EASE } })
        .from('.header', { yPercent: -100, duration: 0.5 })
        .from(heroLines.lines, { yPercent: 110, duration: 0.6, stagger: 0.07 }, 0)
        .from('.hero-copy > .eyebrow, .hero-copy > p, .quote, .trust', { y: 16, opacity: 0, duration: 0.5, stagger: 0.04 }, 0.15)
        .from('.hero-img', { scale: 1.08, duration: 1.4, ease: 'power3.out' }, 0)

      }

      // Section titles by line.
      gsap.utils.toArray('main h2:not(.live-details h2)').forEach(h => {
        const split = SplitText.create(h, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: s =>
          gsap.from(s.lines, { immediateRender: false, yPercent: 110, duration: 0.7, stagger: 0.08, ease: EASE, scrollTrigger: { trigger: h, start: START, once: true } }) })
        return split
      })

      // Cards and blocks: batched stagger.
      // Keep off-screen blocks readable if scrolling or animation setup fails.
      ScrollTrigger.batch(CARDS, { start: START, once: true, onEnter: els =>
        gsap.fromTo(els, { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' }) })

      // Parallax through the existing `translate: 0 var(--py)` hook, so hover transforms stay free.
      gsap.utils.toArray('[data-speed]').forEach(el => {
        const d = Number(el.dataset.speed) > 0 ? 24 : -24
        gsap.fromTo(el, { '--py': `${-d}px` }, { '--py': `${d}px`, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
      })

      // Signature motion: the horizon settles into one continuous, level line.
      gsap.from('.horizon-line', { scaleX: 0, duration: 1.6, ease: 'power2.inOut', delay: 0.25 })

      // Counters.
      gsap.utils.toArray('[data-count]').forEach(el => {
        const to = Number(el.dataset.count), dec = Number(el.dataset.decimal || 0), o = { v: 0 }
        // Preserve the final value until the counter enters the viewport.
        gsap.to(o, { v: to, duration: el.dataset.format === 'money' ? 2.2 : 1.2, ease: 'power2.out', onUpdate: () => { el.textContent = el.dataset.format === 'money' ? Math.round(o.v).toLocaleString('en-US') : o.v.toFixed(dec) }, scrollTrigger: { trigger: el, start: START, once: true } })
      })

      // Scroll progress bar.
      gsap.to('.scroll-progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })

      // Review marquee: constant drift, speeds up with scroll velocity, pauses on hover/focus.
      const track = document.querySelector('.ticker-track'), marquee = document.querySelector('.ticker')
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
        gsap.ticker.remove(raf); gsap.ticker.remove(drift); lenis.destroy(); engine.current = null
        document.removeEventListener('click', anchor)
        if (marquee) { ['mouseenter', 'focusin'].forEach(e => marquee.removeEventListener(e, pause)); ['mouseleave', 'focusout'].forEach(e => marquee.removeEventListener(e, resume)) }
      }
    })
    } catch (error) { mm.revert(); console.warn('Motion disabled; content remains readable.', error) }
    return () => mm.revert()
  }, [route])
  return engine
}


