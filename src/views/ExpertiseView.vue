<script setup>
import { sections, services } from '../data/content'
import PageHero from '../components/PageHero.vue'
import ServiceGrid from '../components/ServiceGrid.vue'
import AppIcon from '../components/AppIcon.vue'
import CtaBand from '../components/CtaBand.vue'
import { ref, onMounted } from 'vue'
import { gsap, isTouch, reducedMotion } from '../composables/motion'

const float = ref(null)
const active = ref(null)
const follow = !isTouch && !reducedMotion
let xTo, yTo, rTo, lastX = 0
onMounted(() => {
  if (!follow) return
  xTo = gsap.quickTo(float.value, 'x', { duration: 0.6, ease: 'expo.out' })
  yTo = gsap.quickTo(float.value, 'y', { duration: 0.6, ease: 'expo.out' })
  rTo = gsap.quickTo(float.value, 'rotate', { duration: 0.8, ease: 'expo.out' })
})
function track(e) {
  if (!follow) return
  xTo(e.clientX)
  yTo(e.clientY)
  // the card tilts with the direction of travel
  rTo(Math.max(-12, Math.min(12, (e.clientX - lastX) * 0.6)))
  lastX = e.clientX
}
</script>

<template>
  <div>
    <PageHero eyebrow="Expertise" :title="sections.services.title" :highlight="sections.services.highlight" :text="sections.services.text" />

    <!-- big list, Artilect-style index of capabilities -->
    <section class="section--tight">
      <div class="wrap">
        <ol class="index" @pointermove="track" @pointerleave="active = null">
          <li v-for="(s, i) in services" :key="s.id" v-reveal @pointerenter="active = s">
            <RouterLink :to="`/expertise/${s.id}`" class="row">
              <span class="n">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="t">{{ s.title }}</span>
              <span class="c">{{ s.category }}</span>
              <span class="ic"><AppIcon :name="s.icon" /></span>
            </RouterLink>
          </li>
        </ol>
      </div>
      <div v-if="follow" ref="float" class="float" :class="{ on: active }" aria-hidden="true">
        <div class="fc">
          <span class="fi"><AppIcon v-if="active" :name="active.icon" /></span>
          <span class="fcat">{{ active?.category }}</span>
          <ul>
            <li v-for="p in active?.points" :key="p">{{ p }}</li>
          </ul>
          <span class="fgo">Explore →</span>
        </div>
      </div>
    </section>

    <section class="section--tight">
      <div class="wrap"><ServiceGrid /></div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
.index {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--line);
}
.row {
  position: relative;
  display: grid;
  grid-template-columns: 70px 1fr auto 60px;
  align-items: center;
  gap: 24px;
  padding: 28px 0;
  border-bottom: 1px solid var(--line);
  overflow: hidden;
}
.row::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--grad);
  transform: scaleY(0);
  transform-origin: bottom;
  transition: transform 0.6s var(--ease);
  z-index: -1;
  opacity: 0.12;
}
.row:hover::before {
  transform: scaleY(1);
}
.n {
  font-size: 13px;
  color: var(--ink-3);
}
.t {
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(26px, 4vw, 60px);
  letter-spacing: -0.04em;
  line-height: 1;
  transition: transform 0.7s var(--ease);
}
.row:hover .t {
  transform: translateX(16px);
}
.c {
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-3);
}
.ic {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 1px solid var(--line-2);
  display: grid;
  place-items: center;
  transition: all 0.5s var(--ease);
}
.ic svg {
  width: 20px;
  height: 20px;
}
.row:hover .ic {
  background: var(--ink);
  color: var(--paper);
  transform: rotate(-45deg);
}
.float {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 40;
  pointer-events: none;
}
.fc {
  width: 270px;
  translate: 28px -50%;
  padding: 24px;
  border-radius: 20px;
  background: var(--grad);
  color: #fff;
  display: grid;
  gap: 14px;
  box-shadow: 0 30px 80px -20px var(--accent);
  opacity: 0;
  scale: 0.6;
  transform-origin: 0 50%;
  transition: opacity 0.4s var(--ease), scale 0.6s var(--ease);
}
.float.on .fc {
  opacity: 1;
  scale: 1;
}
.fi {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.18);
}
.fi svg {
  width: 22px;
  height: 22px;
}
.fcat {
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  opacity: 0.8;
}
.fc ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 6px;
  font-family: var(--display);
  font-size: 19px;
  letter-spacing: -0.02em;
  line-height: 1.15;
}
.fgo {
  font-size: 13px;
  opacity: 0.85;
}
@media (max-width: 700px) {
  .row {
    grid-template-columns: 40px 1fr 52px;
  }
  .c {
    display: none;
  }
}
</style>
