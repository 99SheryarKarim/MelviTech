<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { projects } from '../data/content'
import PageHero from '../components/PageHero.vue'
import ProjectArt from '../components/ProjectArt.vue'
import StatCounter from '../components/StatCounter.vue'
import CtaBand from '../components/CtaBand.vue'
import NotFoundView from './NotFoundView.vue'

const route = useRoute()
const i = computed(() => projects.findIndex((p) => p.id === route.params.id))
const p = computed(() => projects[i.value])
const next = computed(() => projects[(i.value + 1) % projects.length])
</script>

<template>
  <NotFoundView v-if="!p" />
  <div v-else>
    <PageHero :eyebrow="p.tag" :title="p.title" :text="p.summary" :index="p.client" />

    <section class="wrap">
      <div class="cover" v-reveal="{ now: true, delay: 0.5, y: 80 }"><ProjectArt :id="p.art || p.id" /></div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="impact">
          <StatCounter v-for="m in p.impact" :key="m.label" v-bind="m" />
        </div>

        <div class="story">
          <div class="block">
            <h2 class="eyebrow" v-reveal>The Problem</h2>
            <p class="txt" v-split>{{ p.problem }}</p>
          </div>
          <div class="block">
            <h2 class="eyebrow" v-reveal>The Solution</h2>
            <p class="txt" v-split>{{ p.solution }}</p>
          </div>
          <div class="block">
            <h2 class="eyebrow" v-reveal>Tech Stack &amp; Strategy</h2>
            <div>
              <ul class="stack" v-reveal.stagger>
                <li v-for="t in p.stack" :key="t" class="chip">{{ t }}</li>
              </ul>
              <p class="txt small" v-reveal>{{ p.strategy }}</p>
            </div>
          </div>
        </div>

        <div class="build" v-reveal>
          <RouterLink to="/contact" class="btn btn--primary" v-magnetic="0.2">
            Build something similar
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </RouterLink>
          <RouterLink to="/work" class="btn btn--ghost">All case studies</RouterLink>
        </div>
      </div>
    </section>

    <section class="section--tight">
      <div class="wrap">
        <RouterLink :to="`/work/${next.id}`" class="next" data-cursor="Next case">
          <span class="eyebrow">Next case study</span>
          <span class="nt">{{ next.title }}</span>
          <div class="thumb"><ProjectArt :id="next.art || next.id" /></div>
        </RouterLink>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
.cover {
  aspect-ratio: 16 / 8;
  border-radius: calc(var(--radius) + 6px);
  overflow: hidden;
  border: 1px solid var(--line);
}
.impact {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}
.story {
  margin-top: clamp(80px, 10vw, 140px);
}
.block {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 40px;
  padding: 48px 0;
  border-top: 1px solid var(--line);
}
.txt {
  font-family: var(--display);
  font-size: clamp(24px, 2.6vw, 40px);
  font-weight: 500;
  line-height: 1.18;
  letter-spacing: -0.03em;
}
.txt.small {
  margin-top: 28px;
  font-size: clamp(20px, 1.8vw, 26px);
  color: var(--ink-2);
}
.stack {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.build {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 48px;
}
.next {
  position: relative;
  display: grid;
  gap: 16px;
  padding: 64px 0;
  border-block: 1px solid var(--line);
}
.nt {
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(36px, 6vw, 96px);
  letter-spacing: -0.05em;
  line-height: 1;
  max-width: 14ch;
  position: relative;
  z-index: 1;
}
.thumb {
  position: absolute;
  right: 0;
  top: 50%;
  width: min(420px, 40%);
  aspect-ratio: 16 / 11;
  border-radius: var(--radius);
  overflow: hidden;
  transform: translateY(-50%) scale(0.8) rotate(4deg);
  opacity: 0;
  transition: all 0.8s var(--ease);
}
.next:hover .thumb {
  opacity: 1;
  transform: translateY(-50%) scale(1) rotate(0);
}
@media (max-width: 800px) {
  .impact {
    grid-template-columns: 1fr;
  }
  .block {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .thumb {
    display: none;
  }
}
</style>
