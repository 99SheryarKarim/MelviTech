<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { gsap, ScrollTrigger, reducedMotion } from '../composables/motion'
import { projects } from '../data/content'

// every tool named across MelviTech's case studies
const items = [...new Set(projects.flatMap((p) => p.stack))]
const track = ref(null)
let tween, st

onMounted(() => {
  if (reducedMotion) return
  tween = gsap.to(track.value, { xPercent: -50, ease: 'none', duration: 40, repeat: -1 })
  // scroll velocity speeds the marquee up and flips its direction
  st = ScrollTrigger.create({
    onUpdate(self) {
      const v = self.getVelocity() / 300
      gsap.to(tween, { timeScale: (self.direction === 1 ? 1 : -1) * Math.min(6, 1 + Math.abs(v)), duration: 0.3, overwrite: true })
      gsap.to(tween, { timeScale: self.direction === 1 ? 1 : -1, duration: 1.2, delay: 0.3 })
    },
  })
})
onBeforeUnmount(() => {
  tween?.kill()
  st?.kill()
})
</script>

<template>
  <div class="marquee" aria-label="Technologies we work with">
    <div ref="track" class="track">
      <ul v-for="n in 2" :key="n" :aria-hidden="n === 2">
        <li v-for="t in items" :key="t"><span>{{ t }}</span><i aria-hidden="true">✦</i></li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.marquee {
  overflow: hidden;
  border-block: 1px solid var(--line);
  padding: 26px 0;
  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
}
.track {
  display: flex;
  width: max-content;
}
ul {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
}
li {
  display: flex;
  align-items: center;
  gap: 36px;
  padding-right: 36px;
  font-family: var(--display);
  font-size: clamp(22px, 2.6vw, 40px);
  font-weight: 500;
  letter-spacing: -0.03em;
  color: var(--ink-2);
  white-space: nowrap;
}
li i {
  font-style: normal;
  font-size: 0.5em;
  color: var(--accent-2);
}
</style>
