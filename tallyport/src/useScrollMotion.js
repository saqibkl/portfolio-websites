import { useEffect, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

const EASE = 'expo.out'
const START = 'top 85%'
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect
const CARDS = '.demo, .feat, .faq-item, .handoff-tabs button, .research li, .inc, .doc-card, .plan, .tile, .steps li, .qa, .compare-card, .stack-card, .book fieldset, footer .top > div, footer .bottom, ' +
  'main section:not(.hero) :is(.wrap, .rv) > :is(p, .eyebrow, .btn, .tags)'

// Layout effect: from-states are set before first paint, so nothing flashes. No JS = no hidden content.
export function useScrollMotion() {
  useBrowserLayoutEffect(() => {
    const mm = gsap.matchMedia()
    // Independent of GSAP: if a reveal stalls, restore readable content in view.
    const timers = new Set()
    const rescue = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return
      rescue.unobserve(entry.target)
      const timer = setTimeout(() => {
        const targets = entry.target.matches('h1,h2') ? [entry.target, ...entry.target.querySelectorAll('*')] : [entry.target]
        targets.forEach(el => { el.style.removeProperty('opacity'); el.style.removeProperty('transform') })
        timers.delete(timer)
      }, 1800)
      timers.add(timer)
    }), { threshold: 0 })
    document.querySelectorAll('h1,h2,' + CARDS).forEach(el => rescue.observe(el))
    try {
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ lerp: 0.12 })
      lenis.on('scroll', ScrollTrigger.update)
      const raf = t => lenis.raf(t * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)

      // Hero: fully readable by ~0.75s.
      const heroLines = SplitText.create('.hero h1', { type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true })
      gsap.timeline({ defaults: { ease: EASE } })
        .from('.nav', { yPercent: -100, duration: 0.5 })
        .from(heroLines.lines, { yPercent: 110, duration: 0.6, stagger: 0.07 }, 0)
        .from('.hero .eyebrow, .hero .lead, .hero .tags li, .hero-cta', { y: 16, opacity: 0, duration: 0.5, stagger: 0.04 }, 0.15)
        .from('.hero-img', { scale: 1.08, duration: 1.4, ease: 'power3.out' }, 0)

      // Section titles by line.
      gsap.utils.toArray('main h2').forEach(h => {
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

      // Dispatch scan: one finite sweep sequence, integrated with the shared motion context.
      gsap.fromTo(".scan-line", { y: 0, opacity: 0 }, {
        y: () => document.querySelector(".product-viewport").clientHeight,
        opacity: 1, duration: 2.4, repeat: 1, repeatDelay: 0.35, ease: "none",
        scrollTrigger: { trigger: ".product-viewport", start: "top 85%", once: true },
        onComplete: () => gsap.set(".scan-line", { opacity: 0 })
      })

      // Counters.
      gsap.utils.toArray('[data-count]').forEach(el => {
        const to = Number(el.dataset.count), dec = Number(el.dataset.dec || 0), o = { v: 0 }
        el.textContent = (0).toFixed(dec)
        gsap.to(o, { v: to, duration: 1.2, ease: 'power3.out', onUpdate: () => { el.textContent = o.v.toFixed(dec) }, scrollTrigger: { trigger: el, start: START, once: true } })
      })

      // Scroll progress bar.
      gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })

      // Review marquee: constant drift, speeds up with scroll velocity, pauses on hover/focus.
      const track = document.querySelector('.track'), marquee = document.querySelector('.marquee')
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
    } catch (error) {
      mm.revert()
      console.error('Motion disabled after initialization failure:', error)
    }
    return () => { rescue.disconnect(); timers.forEach(clearTimeout); mm.revert() }
  }, [])
}
