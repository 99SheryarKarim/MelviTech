<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { gsap, isTouch, reducedMotion } from '../composables/motion'

const enabled = !isTouch && !reducedMotion
const dot = ref(null)
const ring = ref(null)
const label = ref('')
const state = ref('hidden') // '', 'hover', 'label', 'hidden'

let dx, dy, rx, ry
function move(e) {
  dx(e.clientX)
  dy(e.clientY)
  rx(e.clientX)
  ry(e.clientY)
  const t = e.target.closest?.('[data-cursor], a, button, [role="tab"], label, select')
  if (!t) {
    state.value = ''
    return
  }
  const l = t.getAttribute('data-cursor')
  label.value = l || ''
  state.value = l ? 'label' : 'hover'
}
const hide = () => (state.value = 'hidden')
const down = () => gsap.to(ring.value, { scale: 0.8, duration: 0.2 })
const up = () => gsap.to(ring.value, { scale: 1, duration: 0.5, ease: 'elastic.out(1,0.4)' })

onMounted(() => {
  if (!enabled) return
  document.documentElement.classList.add('has-cursor')
  dx = gsap.quickTo(dot.value, 'x', { duration: 0.08 })
  dy = gsap.quickTo(dot.value, 'y', { duration: 0.08 })
  rx = gsap.quickTo(ring.value, 'x', { duration: 0.5, ease: 'expo.out' })
  ry = gsap.quickTo(ring.value, 'y', { duration: 0.5, ease: 'expo.out' })
  window.addEventListener('pointermove', move, { passive: true })
  document.documentElement.addEventListener('mouseleave', hide)
  window.addEventListener('pointerdown', down)
  window.addEventListener('pointerup', up)
})
onBeforeUnmount(() => {
  window.removeEventListener('pointermove', move)
  document.documentElement.removeEventListener('mouseleave', hide)
  window.removeEventListener('pointerdown', down)
  window.removeEventListener('pointerup', up)
})
</script>

<template>
  <div v-if="enabled" class="cursor" :class="state" aria-hidden="true">
    <div ref="ring" class="ring"><span class="lbl">{{ label }}</span></div>
    <div ref="dot" class="dot"></div>
  </div>
</template>

<style scoped>
.cursor {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 100;
}
.dot,
.ring {
  position: fixed;
  left: 0;
  top: 0;
  border-radius: 50%;
  translate: -50% -50%;
}
.dot {
  width: 6px;
  height: 6px;
  background: var(--ink);
  transition: opacity 0.3s;
}
.ring {
  width: 38px;
  height: 38px;
  border: 1px solid var(--line-2);
  display: grid;
  place-items: center;
  transition: width 0.5s var(--ease), height 0.5s var(--ease), background-color 0.5s var(--ease), border-color 0.5s var(--ease), opacity 0.3s;
}
.lbl {
  font-size: 12px;
  font-weight: 500;
  color: #fff;
  opacity: 0;
  white-space: nowrap;
  transition: opacity 0.3s;
}
.hover .ring {
  width: 64px;
  height: 64px;
  border-color: var(--accent-2);
}
.label .ring {
  width: 92px;
  height: 92px;
  background: var(--accent);
  border-color: transparent;
}
.label .lbl {
  opacity: 1;
}
.label .dot,
.hover .dot {
  opacity: 0;
}
.hidden .ring,
.hidden .dot {
  opacity: 0;
}
</style>
