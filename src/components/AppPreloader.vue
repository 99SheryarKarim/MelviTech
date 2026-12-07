<script setup>
import { onMounted, ref } from 'vue'
import { gsap, reducedMotion, lockScroll } from '../composables/motion'

const emit = defineEmits(['done'])
const root = ref(null)
const count = ref(0)
const gone = ref(false)

onMounted(async () => {
  if (reducedMotion) {
    gone.value = true
    emit('done')
    return
  }
  lockScroll(true)
  const fonts = document.fonts?.ready ?? Promise.resolve()
  const obj = { v: 0 }
  const counting = gsap.to(obj, {
    v: 100,
    duration: 1.6,
    ease: 'power3.inOut',
    onUpdate: () => (count.value = Math.round(obj.v)),
  })
  await Promise.all([fonts, counting.then()])
  const el = root.value
  gsap
    .timeline({
      onComplete: () => {
        gone.value = true
        lockScroll(false)
      },
    })
    .to(el.querySelectorAll('.w'), { yPercent: -110, duration: 0.7, ease: 'expo.in', stagger: 0.04 })
    .to(el.querySelector('.bar'), { scaleX: 0, transformOrigin: 'right', duration: 0.5, ease: 'expo.in' }, '<')
    .add(() => emit('done'), '-=0.1')
    .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' })
})
</script>

<template>
  <div v-if="!gone" ref="root" class="pre" aria-hidden="true">
    <div class="center">
      <span class="mask"><span class="w word">Melvi<span class="grad-text">Tech</span></span></span>
      <span class="mask"><span class="w sub">Engineering · Intelligence · Growth</span></span>
    </div>
    <div class="bottom">
      <span class="mask"><span class="w num">{{ String(count).padStart(3, '0') }}</span></span>
      <span class="bar" :style="{ transform: `scaleX(${count / 100})` }"></span>
    </div>
  </div>
</template>

<style scoped>
.pre {
  position: fixed;
  inset: 0;
  z-index: 95;
  background: var(--paper);
  display: grid;
  place-items: center;
  clip-path: inset(0 0 0 0);
}
.center {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.mask {
  overflow: hidden;
  display: block;
}
.w {
  display: block;
}
.word {
  font-family: var(--display);
  font-weight: 700;
  font-size: clamp(48px, 9vw, 120px);
  letter-spacing: -0.05em;
  line-height: 1;
}
.sub {
  font-size: 12px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--ink-2);
}
.bottom {
  position: absolute;
  left: var(--pad);
  right: var(--pad);
  bottom: 32px;
}
.num {
  font-family: var(--display);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  color: var(--ink-2);
  margin-bottom: 10px;
}
.bar {
  display: block;
  height: 1px;
  background: var(--grad);
  transform-origin: left;
}
</style>
