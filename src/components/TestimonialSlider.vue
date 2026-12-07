<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { testimonials } from '../data/content'
import { gsap, reducedMotion } from '../composables/motion'

const i = ref(0)
const quote = ref(null)
const paused = ref(false)
let timer

async function go(n) {
  const next = (n + testimonials.length) % testimonials.length
  if (next === i.value) return
  if (!reducedMotion) await gsap.to(quote.value, { opacity: 0, y: -20, duration: 0.35, ease: 'power2.in' })
  i.value = next
  if (!reducedMotion) gsap.fromTo(quote.value, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' })
}
onMounted(() => {
  timer = setInterval(() => !paused.value && go(i.value + 1), 7000)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="ts" @mouseenter="paused = true" @mouseleave="paused = false" @focusin="paused = true" @focusout="paused = false">
    <div ref="quote" class="q" aria-live="polite">
      <blockquote :class="{ long: testimonials[i].quote.length > 110 }">“{{ testimonials[i].quote }}”</blockquote>
      <div class="who">
        <span class="av">{{ testimonials[i].name.split(' ').map((w) => w[0]).join('').slice(0, 2) }}</span>
        <div>
          <strong>{{ testimonials[i].name }}</strong>
          <span>{{ testimonials[i].role }}</span>
        </div>
        <span class="out">{{ testimonials[i].outcome }}</span>
      </div>
    </div>
    <div class="ctrl">
      <div class="dots" role="tablist" aria-label="Choose testimonial">
        <button v-for="(t, n) in testimonials" :key="n" role="tab" :aria-selected="n === i" :aria-label="`Show testimonial ${n + 1}`" @click="go(n)">
          <span :class="{ on: n === i && !paused }"></span>
        </button>
      </div>
      <div class="arrows">
        <button aria-label="Previous testimonial" @click="go(i - 1)" v-magnetic>←</button>
        <button aria-label="Next testimonial" @click="go(i + 1)" v-magnetic>→</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ts {
  margin-top: 64px;
}
.q {
  min-height: 330px;
}
blockquote {
  margin: 0;
  font-family: var(--display);
  font-weight: 500;
  font-size: clamp(28px, 3.6vw, 56px);
  line-height: 1.12;
  letter-spacing: -0.035em;
  max-width: 24ch;
}
blockquote.long {
  font-size: clamp(24px, 2.7vw, 42px);
  max-width: 32ch;
}
.who {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 40px;
}
.av {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--grad);
  color: #fff;
  font-weight: 600;
}
.who strong {
  display: block;
}
.who span {
  font-size: 14px;
  color: var(--ink-2);
}
.out {
  margin-left: auto;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--line-2);
  font-size: 14px;
  color: var(--ink) !important;
}
.ctrl {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
}
.dots {
  display: flex;
  gap: 8px;
}
.dots button {
  width: 48px;
  height: 20px;
  display: grid;
  align-items: center;
}
.dots button span {
  display: block;
  height: 2px;
  background: var(--line-2);
  position: relative;
  overflow: hidden;
}
.dots button span::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--grad);
  transform: scaleX(0);
  transform-origin: left;
}
.dots button[aria-selected='true'] span::after {
  transform: scaleX(1);
}
.dots button span.on::after {
  animation: fill 7s linear;
}
@keyframes fill {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}
.arrows {
  display: flex;
  gap: 10px;
}
.arrows button {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  border: 1px solid var(--line-2);
  font-size: 18px;
  transition: background 0.4s, color 0.4s;
}
.arrows button:hover {
  background: var(--ink);
  color: var(--paper);
}
</style>
