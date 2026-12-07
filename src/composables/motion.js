import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

export const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches

export const EASE = 'expo.out'

let lenis = null

/** Smooth scrolling with Lenis, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export function initSmoothScroll() {
  if (reducedMotion || lenis) return lenis
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
  document.documentElement.classList.add('lenis')
  return lenis
}

export function getLenis() {
  return lenis
}

export function lockScroll(lock) {
  if (lenis) lock ? lenis.stop() : lenis.start()
  document.documentElement.style.overflow = lock ? 'hidden' : ''
}

export function scrollTo(target, opts = {}) {
  if (lenis) lenis.scrollTo(target, { duration: 1.4, ...opts })
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: opts.immediate ? 'auto' : 'smooth' })
  else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
}

/**
 * Scroll-in reveal for a filterable grid. Owned by the grid (not by per-card directives) so a
 * filter change can cancel it cleanly. Returns a function that cancels any reveals still pending.
 */
export function revealBatch(els) {
  if (reducedMotion) return () => {}
  gsap.set(els, { opacity: 0, y: 48 })
  const triggers = ScrollTrigger.batch(els, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1.2, ease: EASE, stagger: 0.08, overwrite: true }),
  })
  return () => triggers.forEach((t) => t.kill())
}

/** Fade a set of elements out and resolve when finished (used by the filters). */
export function fadeOut(targets, vars = {}) {
  return new Promise((resolve) => {
    gsap.to(targets, { opacity: 0, y: 20, duration: 0.25, stagger: 0.02, overwrite: true, ...vars, onComplete: resolve })
  })
}

export { gsap, ScrollTrigger, SplitText }
