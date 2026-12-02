import { useEffect, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

const EASE = 'expo.out'
const START = 'top 85%'
const CARDS = '.package, .stats > div, .faq article, .service-list article, .process-layout, .care-layout, .service-photo, .comparison, .studio-image, .footer-top, .footer-bottom'

// Layout effect: from-states are set before first paint, so nothing flashes. No JS = no hidden content.
export function useScrollMotion(route) {
  const useMotionEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect
  useMotionEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ lerp: 0.12 })
      lenis.on('scroll', ScrollTrigger.update)
      const raf = t => lenis.raf(t * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)

      // Independent safety net: content in view must never stay masked.
      const pending = new Map()
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting || pending.has(entry.target)) return
        const timer = setTimeout(() => {
          const el = entry.target
          el.style.opacity = '1'
          el.style.transform = 'none'
          el.querySelectorAll('.line, .line-mask').forEach(line => {
            line.style.transform = 'none'
            line.style.opacity = '1'
            line.style.overflow = 'visible'
          })
          observer.unobserve(el)
          pending.delete(el)
        }, 2200)
        pending.set(entry.target, timer)
      }), { threshold: 0.01 })
      document.querySelectorAll(CARDS + ', main h2').forEach(el => observer.observe(el))
      const splits = []
      let anchor
      try {
      // Hero: fully readable by ~0.75s.
      const hero = document.querySelector('.hero h1')
      const heroLines = hero ? SplitText.create(hero, { type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true }) : null
      if (heroLines) splits.push(heroLines)
      gsap.timeline({ defaults: { ease: EASE } })
        .from('.nav', { yPercent: -100, duration: 0.5 })
        .from(heroLines?.lines || [], { yPercent: 110, duration: 0.6, stagger: 0.07 }, 0)
        .from('.hero .eyebrow, .hero-cta', { y: 16, opacity: 0, duration: 0.5, stagger: 0.04 }, 0.15)
        .from('.hero-img', { scale: 1.08, duration: 1.4, ease: 'power3.out' }, 0)

      // A single inspection-light pass over the paint. Flat strip, no gradient.
      gsap.fromTo('.light-sweep', { x: '-200%', opacity: 0 }, { x: '3600%', opacity: 0.5, duration: 1.8, delay: 0.6, ease: 'power2.inOut', onComplete: () => gsap.set('.light-sweep', { opacity: 0 }) })

      // Section titles by line.
      gsap.utils.toArray('main h2').forEach(h => {
        const split = SplitText.create(h, { type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true, onSplit: s =>
          gsap.from(s.lines, { yPercent: 110, duration: 0.7, stagger: 0.08, ease: EASE, scrollTrigger: { trigger: h, start: START, once: true } }) })
        splits.push(split)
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
        const to = Number(el.dataset.count), dec = Number(el.dataset.dec || 0), o = { v: 0 }
        el.textContent = (0).toFixed(dec) + (el.dataset.suffix || '')
        gsap.to(o, { v: to, duration: 1.2, ease: 'power3.out', onUpdate: () => { el.textContent = o.v.toFixed(dec) + (el.dataset.suffix || '') }, scrollTrigger: { trigger: el, start: START, once: true } })
      })

      // Scroll progress bar.
      gsap.to('.scroll-progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })

      anchor = e => {
        const a = e.target.closest('a[href^="#"]')
        if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
        if (!a.hash || a.hash.startsWith('#/')) return
        const target = document.getElementById(a.hash.slice(1))
        if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -90 }) }
      }
      document.addEventListener('click', anchor)
      document.fonts.ready.then(() => ScrollTrigger.refresh())
      // Lazy images change section heights after load; re-measure so triggers stay at top 85%.
      document.querySelectorAll('img').forEach(i => i.complete || i.addEventListener('load', () => ScrollTrigger.refresh(), { once: true }))

      } catch (error) {
        // Revert any partially installed masks and hidden states.
        splits.forEach(split => split.revert())
        gsap.set(CARDS + ', .nav, .hero .eyebrow, .hero-cta', { clearProps: 'all' })
        console.error('Motion setup failed; content remains visible.', error)
      }

      return () => {
        observer.disconnect(); pending.forEach(timer => clearTimeout(timer))
        gsap.ticker.remove(raf); lenis.destroy()
        splits.forEach(split => split.revert())
        if (anchor) document.removeEventListener('click', anchor)
      }
    })
    return () => mm.revert()
  }, [route])
}

