<script setup>
import { company, heroChips, stats, sections, projects } from '../data/content'
import HeroCanvas from '../components/HeroCanvas.vue'
import SectionHead from '../components/SectionHead.vue'
import StatCounter from '../components/StatCounter.vue'
import TechMarquee from '../components/TechMarquee.vue'
import ServiceGrid from '../components/ServiceGrid.vue'
import ProjectCard from '../components/ProjectCard.vue'
import ProcessSteps from '../components/ProcessSteps.vue'
import TestimonialSlider from '../components/TestimonialSlider.vue'
import LeaderCards from '../components/LeaderCards.vue'
import CtaBand from '../components/CtaBand.vue'
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'
import { scrollTo, gsap, reducedMotion } from '../composables/motion'

const props = defineProps({ ready: Boolean })
const hero = ref(null)
let ctx

// as you scroll, the hero copy lifts and fades while the 3D scene sinks behind it
async function heroScroll() {
  if (reducedMotion || !props.ready) return
  await nextTick()
  ctx = gsap.context(() => {
    gsap.to('.hero-in', { yPercent: -14, opacity: 0, ease: 'none', scrollTrigger: { trigger: hero.value, start: 'top top', end: '75% top', scrub: true } })
    gsap.to('.scroll-cue, .hint', { opacity: 0, ease: 'none', scrollTrigger: { trigger: hero.value, start: 'top top', end: '20% top', scrub: true } })
  }, hero.value)
}
watch(() => props.ready, heroScroll, { immediate: true })
onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <div>
    <!-- HERO -->
    <section ref="hero" class="hero">
      <HeroCanvas :ready="ready" />
      <div class="veil" aria-hidden="true"></div>
      <div v-if="ready" class="wrap hero-in">
        <span class="chip" v-reveal="{ now: true, delay: 0.2, y: 20 }"><span class="dot"></span>{{ company.booking }}</span>
        <h1 class="display-xl">
          <span v-split.now="{ delay: 0.3 }" class="l">{{ company.taglineLead }}</span>
          <span v-split.now="{ delay: 0.5 }" class="l grad-text">{{ company.taglineAccent }}</span>
        </h1>
        <div class="hero-foot">
          <p class="lead" v-reveal="{ now: true, delay: 0.8 }">{{ company.intro }}</p>
          <div class="btns" v-reveal="{ now: true, delay: 0.95 }">
            <RouterLink to="/contact" class="btn btn--primary" v-magnetic="0.2">
              Start a Project
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </RouterLink>
            <RouterLink to="/work" class="btn btn--ghost">Explore our work</RouterLink>
          </div>
        </div>
        <ul class="chips" v-reveal.stagger="{ now: true, delay: 1.1, y: 14 }">
          <li v-for="c in heroChips" :key="c" class="chip">{{ c }}</li>
        </ul>
      </div>
      <button class="scroll-cue" aria-label="Scroll to content" @click="scrollTo('#intro')">
        <span>Scroll</span><i></i>
      </button>
      <p class="hint" aria-hidden="true">Move to shape · Click to ripple</p>
    </section>

    <!-- INTRO + STATS -->
    <section id="intro" class="section">
      <div class="wrap">
        <div class="intro">
          <p class="eyebrow" v-reveal>MelviTech</p>
          <p class="statement" v-fill>{{ company.short }}</p>
        </div>
        <div class="stats">
          <StatCounter v-for="s in stats" :key="s.label" v-bind="s" />
        </div>
      </div>
    </section>

    <TechMarquee />

    <!-- SERVICES -->
    <section class="section">
      <div class="wrap">
        <div class="split-head">
          <SectionHead v-bind="sections.services" />
          <RouterLink to="/expertise" class="more link-u" v-reveal>All expertise →</RouterLink>
        </div>
        <div style="margin-top: 64px"><ServiceGrid /></div>
      </div>
    </section>

    <!-- WORK -->
    <section class="section" style="padding-top: 0">
      <div class="wrap">
        <div class="split-head">
          <SectionHead v-bind="sections.work" />
          <RouterLink to="/work" class="more link-u" v-reveal>All case studies →</RouterLink>
        </div>
        <div class="work">
          <ProjectCard :project="projects[0]" :index="0" large class="w-a" v-reveal />
          <ProjectCard :project="projects[1]" :index="1" class="w-b" v-reveal />
          <ProjectCard :project="projects[2]" :index="2" class="w-c" v-reveal />
        </div>
      </div>
    </section>

    <!-- PROCESS (pinned horizontal) -->
    <ProcessSteps>
      <SectionHead v-bind="sections.process" />
    </ProcessSteps>

    <!-- TESTIMONIALS -->
    <section class="section">
      <div class="wrap">
        <SectionHead v-bind="sections.testimonials" />
        <TestimonialSlider />
      </div>
    </section>

    <!-- LEADERSHIP -->
    <section class="section" style="padding-top: 0">
      <div class="wrap">
        <div class="split-head">
          <SectionHead v-bind="sections.leadership" />
        </div>
        <div style="margin-top: 64px"><LeaderCards /></div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  padding: 140px 0 110px;
}
.veil {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(90deg, var(--paper) 0%, color-mix(in srgb, var(--paper) 70%, transparent) 30%, transparent 62%),
    linear-gradient(0deg, var(--paper) 0%, transparent 30%);
}
.hero-in {
  position: relative;
  z-index: 2;
  display: grid;
  gap: 28px;
  justify-items: start;
  pointer-events: none;
}
.hero-in a,
.hero-in button {
  pointer-events: auto;
}
.l {
  display: block;
}
h1 {
  max-width: 13ch;
}
.hero-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 28px 56px;
}
.btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
  padding: 0;
  margin: 8px 0 0;
}
.scroll-cue {
  position: absolute;
  z-index: 2;
  right: var(--pad);
  bottom: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--ink-2);
}
.scroll-cue i {
  width: 1px;
  height: 56px;
  background: var(--line-2);
  position: relative;
  overflow: hidden;
}
.scroll-cue i::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--accent-2);
  animation: cue 2s var(--ease) infinite;
}
@keyframes cue {
  from {
    transform: translateY(-100%);
  }
  to {
    transform: translateY(100%);
  }
}
.hint {
  position: absolute;
  z-index: 2;
  right: var(--pad);
  top: 50%;
  writing-mode: vertical-rl;
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--ink-3);
}
.intro {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 40px;
}
.statement {
  font-family: var(--display);
  font-weight: 500;
  font-size: clamp(28px, 3.6vw, 56px);
  line-height: 1.12;
  letter-spacing: -0.035em;
}
.stats {
  margin-top: clamp(72px, 10vw, 140px);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
}
.split-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 32px;
  flex-wrap: wrap;
}
.more {
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
}
.work {
  margin-top: 64px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px 32px;
}
.w-a {
  grid-column: 1 / -1;
}
.w-c {
  margin-top: 120px;
}
@media (max-width: 900px) {
  .intro {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .stats {
    grid-template-columns: 1fr 1fr;
  }
  .work {
    grid-template-columns: 1fr;
  }
  .w-c {
    margin-top: 0;
  }
  .hint {
    display: none;
  }
  .veil {
    background: linear-gradient(0deg, var(--paper) 10%, color-mix(in srgb, var(--paper) 55%, transparent) 60%, transparent);
  }
}
</style>
