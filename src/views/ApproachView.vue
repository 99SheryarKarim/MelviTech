<script setup>
import { sections, process, stats } from '../data/content'
import PageHero from '../components/PageHero.vue'
import StatCounter from '../components/StatCounter.vue'
import CtaBand from '../components/CtaBand.vue'
</script>

<template>
  <div>
    <PageHero :eyebrow="sections.process.eyebrow" :title="sections.process.title" :highlight="sections.process.highlight" :text="sections.process.text" />

    <section class="section" style="padding-top: 0">
      <div class="wrap">
        <article v-for="(s, i) in process" :key="s.n" class="phase" :class="{ alt: i % 2 }">
          <span class="num" v-reveal>{{ s.n }}</span>
          <div class="body">
            <h2 class="display-m" v-split>{{ s.title }}</h2>
            <p class="lead" v-reveal="{ delay: 0.15 }">{{ s.text }}</p>
            <ul v-reveal.stagger="{ delay: 0.2 }">
              <li v-for="it in s.items" :key="it" class="chip">{{ it }}</li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    <section class="section--tight">
      <div class="wrap stats">
        <StatCounter v-for="s in stats" :key="s.label" v-bind="s" />
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
.phase {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 40px;
  padding: clamp(48px, 7vw, 96px) 0;
  border-top: 1px solid var(--line);
}
.num {
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(110px, 18vw, 280px);
  line-height: 0.8;
  letter-spacing: -0.07em;
  background: var(--grad);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.alt .num {
  order: 2;
  text-align: right;
}
.body {
  display: grid;
  gap: 22px;
  align-content: center;
}
ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
}
@media (max-width: 800px) {
  .phase {
    grid-template-columns: 1fr;
  }
  .alt .num {
    order: 0;
    text-align: left;
  }
  .stats {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
