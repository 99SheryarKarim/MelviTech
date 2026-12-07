<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { process } from '../data/content'
import { gsap, ScrollTrigger, reducedMotion } from '../composables/motion'

// Desktop: the section pins and the four phases slide sideways as you scroll.
// Mobile / reduced motion: a simple vertical list.
const root = ref(null)
const track = ref(null)
const progress = ref(null)
let mm

onMounted(() => {
  if (reducedMotion) return
  mm = gsap.matchMedia()
  mm.add('(min-width: 1000px)', () => {
    const distance = () => track.value.scrollWidth - window.innerWidth + 80
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root.value,
        start: 'top top',
        end: () => `+=${distance()}`,
        scrub: 0.8,
        pin: true,
        invalidateOnRefresh: true,
      },
    })
    tl.to(track.value, { x: () => -distance(), ease: 'none' }, 0).fromTo(progress.value, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
  })
})
onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <section ref="root" class="proc">
    <div class="wrap top">
      <slot />
      <div class="bar"><span ref="progress"></span></div>
    </div>
    <div ref="track" class="track">
      <article v-for="s in process" :key="s.n" class="step">
        <span class="n">{{ s.n }}</span>
        <h3>{{ s.title }}</h3>
        <p>{{ s.text }}</p>
        <ul>
          <li v-for="it in s.items" :key="it">{{ it }}</li>
        </ul>
      </article>
    </div>
  </section>
</template>

<style scoped>
.proc {
  min-height: 100vh;
  padding: clamp(96px, 10vw, 140px) 0 80px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.bar {
  margin-top: 48px;
  height: 1px;
  background: var(--line);
}
.bar span {
  display: block;
  height: 100%;
  background: var(--grad);
  transform-origin: left;
  transform: scaleX(0);
}
.track {
  display: flex;
  gap: 24px;
  padding: 48px var(--pad) 0;
  width: max-content;
}
.step {
  width: min(520px, 80vw);
  min-height: 380px;
  padding: 36px;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: linear-gradient(160deg, var(--paper-2), var(--paper));
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.n {
  font-family: var(--display);
  font-size: 96px;
  font-weight: 600;
  line-height: 0.8;
  letter-spacing: -0.06em;
  background: var(--grad);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  opacity: 0.9;
}
h3 {
  font-size: 32px;
  margin-top: 20px;
}
p {
  color: var(--ink-2);
}
ul {
  margin: auto 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 8px;
}
li {
  display: flex;
  gap: 10px;
  align-items: center;
  font-size: 15px;
}
li::before {
  content: '';
  width: 14px;
  height: 1px;
  background: var(--accent-2);
}
@media (max-width: 999px) {
  .track {
    width: auto;
    flex-direction: column;
  }
  .step {
    width: auto;
    min-height: 0;
  }
  .bar {
    display: none;
  }
}
</style>
