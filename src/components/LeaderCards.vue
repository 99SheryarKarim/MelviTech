<script setup>
import { leaders } from '../data/content'
import { gsap, isTouch, reducedMotion } from '../composables/motion'

// 3D tilt toward the pointer; photo shifts from monochrome to colour with a gradient "aura"
function tilt(e) {
  if (isTouch || reducedMotion) return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width - 0.5
  const py = (e.clientY - r.top) / r.height - 0.5
  gsap.to(el, { rotateY: px * 10, rotateX: -py * 10, duration: 0.6, ease: 'power3.out' })
  el.style.setProperty('--gx', `${(px + 0.5) * 100}%`)
  el.style.setProperty('--gy', `${(py + 0.5) * 100}%`)
}
function reset(e) {
  gsap.to(e.currentTarget, { rotateX: 0, rotateY: 0, duration: 1, ease: 'elastic.out(1, 0.5)' })
}
</script>

<template>
  <div class="leaders" v-reveal.stagger>
    <article v-for="p in leaders" :key="p.name" class="lc" @pointermove="tilt" @pointerleave="reset">
      <div class="photo">
        <img :src="p.photo" :alt="`${p.name}, ${p.role} of MelviTech`" loading="lazy" width="800" height="800" />
        <span class="aura" aria-hidden="true"></span>
      </div>
      <div class="info">
        <span class="role">{{ p.role }}</span>
        <h3>{{ p.name }}</h3>
        <p>{{ p.blurb }}</p>
        <ul v-if="p.creds" class="creds">
          <li v-for="c in p.creds" :key="c" class="chip">{{ c }}</li>
        </ul>
      </div>
    </article>
  </div>
</template>

<style scoped>
.leaders {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr));
  gap: 24px;
  perspective: 1200px;
}
.lc {
  --gx: 50%;
  --gy: 30%;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: var(--paper-2);
  overflow: hidden;
  transform-style: preserve-3d;
  will-change: transform;
}
.photo {
  position: relative;
  aspect-ratio: 1 / 1;
  overflow: hidden;
}
.photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.05);
  transform: scale(1.04);
  transition: filter 0.9s var(--ease), transform 1.4s var(--ease);
}
.lc:hover img {
  filter: grayscale(0);
  transform: scale(1);
}
.aura {
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 60% at var(--gx) var(--gy), rgba(99, 102, 241, 0.45), rgba(34, 211, 238, 0.15) 50%, transparent 75%);
  mix-blend-mode: screen;
  opacity: 0;
  transition: opacity 0.8s var(--ease);
}
.lc:hover .aura {
  opacity: 1;
}
.info {
  padding: 28px 30px 32px;
  transform: translateZ(30px);
}
.role {
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent-2);
}
h3 {
  font-size: clamp(30px, 3vw, 44px);
  margin: 10px 0 12px;
}
p {
  color: var(--ink-2);
}
.creds {
  list-style: none;
  padding: 0;
  margin: 22px 0 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.creds .chip {
  font-size: 12px;
}
</style>
