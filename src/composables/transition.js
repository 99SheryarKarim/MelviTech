import { gsap, ScrollTrigger, reducedMotion, scrollTo } from './motion'

// Page transition: two stacked panels wipe up over the page, the route swaps,
// then they wipe away. The markup lives in App.vue (#curtain).

export const transitionState = { active: false }

export function cover() {
  transitionState.active = true
  const el = document.getElementById('curtain')
  if (!el || reducedMotion) return Promise.resolve()
  const panels = el.querySelectorAll('.curtain-panel')
  const label = el.querySelector('.curtain-label')
  return new Promise((resolve) => {
    gsap.set(el, { visibility: 'visible' })
    gsap
      .timeline({ onComplete: resolve })
      .set(panels, { transformOrigin: '50% 100%' })
      .fromTo(panels, { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: 'expo.inOut', stagger: 0.08 })
      .fromTo(label, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.4, ease: 'expo.out' }, '-=0.25')
  })
}

export function uncover() {
  scrollTo(0, { immediate: true })
  ScrollTrigger.sort()
  ScrollTrigger.refresh()
  const el = document.getElementById('curtain')
  if (!el || reducedMotion) {
    transitionState.active = false
    return
  }
  const panels = [...el.querySelectorAll('.curtain-panel')].reverse()
  const label = el.querySelector('.curtain-label')
  gsap
    .timeline({
      onComplete: () => {
        transitionState.active = false
        gsap.set(el, { visibility: 'hidden' })
        ScrollTrigger.refresh()
      },
    })
    .to(label, { yPercent: -100, opacity: 0, duration: 0.3, ease: 'expo.in' })
    .set(panels, { transformOrigin: '50% 0%' })
    .to(panels, { scaleY: 0, duration: 0.7, ease: 'expo.inOut', stagger: 0.08 })
}
