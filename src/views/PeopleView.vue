<script setup>
import { sections, stats, company } from '../data/content'
import PageHero from '../components/PageHero.vue'
import LeaderCards from '../components/LeaderCards.vue'
import StatCounter from '../components/StatCounter.vue'
import TestimonialSlider from '../components/TestimonialSlider.vue'
import CtaBand from '../components/CtaBand.vue'
</script>

<template>
  <div>
    <PageHero eyebrow="People" :title="sections.leadership.title" :highlight="sections.leadership.highlight" :text="sections.leadership.text" />

    <section class="section--tight" style="padding-top: 0">
      <div class="wrap"><LeaderCards /></div>
    </section>

    <section class="section">
      <div class="wrap">
        <p class="statement" v-split>{{ company.short }}</p>
        <div class="stats">
          <StatCounter v-for="s in stats" :key="s.label" v-bind="s" />
        </div>
      </div>
    </section>

    <section class="section" style="padding-top: 0">
      <div class="wrap">
        <p class="eyebrow" v-reveal>{{ sections.testimonials.eyebrow }}</p>
        <TestimonialSlider />
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
.statement {
  font-family: var(--display);
  font-weight: 500;
  font-size: clamp(28px, 3.6vw, 56px);
  line-height: 1.12;
  letter-spacing: -0.035em;
  max-width: 26ch;
}
.stats {
  margin-top: clamp(64px, 8vw, 110px);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
}
@media (max-width: 800px) {
  .stats {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
