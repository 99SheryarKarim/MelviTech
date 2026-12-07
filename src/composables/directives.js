import { gsap, ScrollTrigger, SplitText, reducedMotion, isTouch, EASE } from './motion'
import { transitionState } from './transition'

// when a page mounts underneath the transition curtain, hold its intro until the curtain lifts
const hold = () => (transitionState.active ? 0.75 : 0)

/*
  v-reveal            → fade + rise when scrolled into view
  v-reveal.stagger    → same, for each child
  v-reveal="{ delay: 0.2, y: 60, now: true }"
*/
export const reveal = {
  mounted(el, binding) {
    if (reducedMotion) return
    const opts = binding.value || {}
    const targets = binding.modifiers.stagger ? el.children : el
    el._revealTween = gsap.from(targets, {
      y: opts.y ?? 48,
      opacity: 0,
      duration: opts.duration ?? 1.2,
      ease: EASE,
      delay: (opts.delay ?? 0) + (opts.now ? hold() : 0),
      stagger: binding.modifiers.stagger ? opts.stagger ?? 0.08 : 0,
      scrollTrigger: opts.now ? undefined : { trigger: el, start: opts.start ?? 'top 88%', once: true },
    })
  },
  unmounted(el) {
    el._revealTween?.scrollTrigger?.kill()
    el._revealTween?.kill()
  },
}

/*
  v-split        → headline lines rise from behind a mask, word by word, on scroll
  v-split.now    → plays immediately (hero headlines)
  v-split.chars  → per-character
*/
export const split = {
  mounted(el, binding) {
    if (reducedMotion) return
    const opts = binding.value || {}
    const byChars = binding.modifiers.chars
    // gradient headlines animate per line so the gradient runs unbroken across the words
    const byLines = el.classList.contains('grad-text')
    if (byLines) el.classList.add('is-split')
    const wait = binding.modifiers.now ? hold() : 0
    el._split = SplitText.create(el, {
      type: byLines ? 'lines' : byChars ? 'lines,words,chars' : 'lines,words',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit(self) {
        const t = gsap.from(byLines ? self.lines : byChars ? self.chars : self.words, {
          yPercent: 110,
          rotate: byLines ? 0 : 4,
          duration: 1.1,
          ease: EASE,
          stagger: byChars ? 0.018 : 0.05,
          delay: (opts.delay ?? 0) + wait,
          scrollTrigger: binding.modifiers.now ? undefined : { trigger: el, start: 'top 90%', once: true },
        })
        el._splitTween = t
        return t
      },
    })
  },
  unmounted(el) {
    el._splitTween?.scrollTrigger?.kill()
    el._split?.revert()
  },
}

/* v-fill → words light up one by one as the paragraph scrolls through the viewport */
export const fill = {
  mounted(el) {
    if (reducedMotion) return
    el._split = SplitText.create(el, {
      type: 'words',
      autoSplit: true,
      onSplit(self) {
        const t = gsap.fromTo(
          self.words,
          { opacity: 0.14 },
          { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 55%', scrub: 0.6 } },
        )
        el._splitTween = t
        return t
      },
    })
  },
  unmounted(el) {
    el._splitTween?.scrollTrigger?.kill()
    el._split?.revert()
  },
}

/* v-magnetic → element leans toward the pointer while hovered */
export const magnetic = {
  mounted(el, binding) {
    if (reducedMotion || isTouch) return
    const strength = binding.value ?? 0.35
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    el._mm = (e) => {
      const r = el.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * strength)
      yTo((e.clientY - (r.top + r.height / 2)) * strength)
    }
    el._ml = () => {
      xTo(0)
      yTo(0)
    }
    el.addEventListener('pointermove', el._mm)
    el.addEventListener('pointerleave', el._ml)
  },
  unmounted(el) {
    el.removeEventListener('pointermove', el._mm)
    el.removeEventListener('pointerleave', el._ml)
  },
}

export { ScrollTrigger }
