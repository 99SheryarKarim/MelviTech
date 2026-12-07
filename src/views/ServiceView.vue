<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { services, projects, process } from '../data/content'
import PageHero from '../components/PageHero.vue'
import AppIcon from '../components/AppIcon.vue'
import ProjectCard from '../components/ProjectCard.vue'
import CtaBand from '../components/CtaBand.vue'
import NotFoundView from './NotFoundView.vue'

const route = useRoute()
const i = computed(() => services.findIndex((s) => s.id === route.params.id))
const s = computed(() => services[i.value])
const next = computed(() => services[(i.value + 1) % services.length])

// related case studies, matched on the service's area
const map = {
  fullstack: ['Full-Stack SaaS'],
  design: ['Full-Stack SaaS'],
  ai: ['AI Automation'],
  automation: ['AI Automation'],
  cloud: ['Cloud & DevOps'],
  sales: ['B2B Growth'],
  pm: ['Full-Stack SaaS', 'Cloud & DevOps'],
  consulting: ['Cloud & DevOps', 'AI Automation'],
}
const related = computed(() => projects.filter((p) => map[s.value?.id]?.includes(p.tag)).slice(0, 2))
</script>

<template>
  <NotFoundView v-if="!s" />
  <div v-else>
    <PageHero :eyebrow="`Expertise · ${s.category}`" :title="s.title" :text="s.text" :index="`${String(i + 1).padStart(2, '0')} / ${String(services.length).padStart(2, '0')}`">
      <span class="big-ic" v-reveal="{ now: true, delay: 0.6 }"><AppIcon :name="s.icon" /></span>
    </PageHero>

    <section class="section--tight">
      <div class="wrap grid">
        <h2 class="eyebrow" v-reveal>What's included</h2>
        <ul class="points" v-reveal.stagger>
          <li v-for="(p, n) in s.points" :key="p">
            <span>{{ String(n + 1).padStart(2, '0') }}</span>
            {{ p }}
          </li>
        </ul>
      </div>
    </section>

    <section class="section--tight">
      <div class="wrap grid">
        <h2 class="eyebrow" v-reveal>How we deliver it</h2>
        <ol class="steps" v-reveal.stagger>
          <li v-for="st in process" :key="st.n">
            <strong>{{ st.n }} · {{ st.title }}</strong>
            <p>{{ st.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section v-if="related.length" class="section--tight">
      <div class="wrap">
        <h2 class="eyebrow" v-reveal>Related work</h2>
        <div class="rel">
          <ProjectCard v-for="p in related" :key="p.id" :project="p" v-reveal />
        </div>
      </div>
    </section>

    <section class="section--tight">
      <div class="wrap">
        <RouterLink :to="`/expertise/${next.id}`" class="next" data-cursor="Next">
          <span class="eyebrow">Next capability</span>
          <span class="nt">{{ next.title }} →</span>
        </RouterLink>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
.big-ic {
  width: 88px;
  height: 88px;
  border-radius: 24px;
  display: grid;
  place-items: center;
  background: var(--grad);
  color: #fff;
  box-shadow: 0 20px 60px -20px var(--accent);
}
.big-ic svg {
  width: 38px;
  height: 38px;
}
.grid {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 40px;
}
.points {
  list-style: none;
  margin: 0;
  padding: 0;
}
.points li {
  display: flex;
  align-items: baseline;
  gap: 24px;
  padding: 26px 0;
  border-bottom: 1px solid var(--line);
  font-family: var(--display);
  font-size: clamp(26px, 3.4vw, 48px);
  font-weight: 500;
  letter-spacing: -0.035em;
}
.points span {
  font-family: var(--sans);
  font-size: 13px;
  color: var(--accent-2);
}
.steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
}
.steps strong {
  font-family: var(--display);
  font-size: 22px;
  letter-spacing: -0.02em;
}
.steps p {
  margin-top: 8px;
  color: var(--ink-2);
}
.rel {
  margin-top: 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
}
.next {
  display: grid;
  gap: 14px;
  padding: 56px 0;
  border-block: 1px solid var(--line);
}
.nt {
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(36px, 6vw, 96px);
  letter-spacing: -0.05em;
  line-height: 1;
  transition: transform 0.7s var(--ease);
}
.next:hover .nt {
  transform: translateX(20px);
  background: var(--grad);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
@media (max-width: 800px) {
  .grid,
  .steps,
  .rel {
    grid-template-columns: 1fr;
  }
}
</style>
