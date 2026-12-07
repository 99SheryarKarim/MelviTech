<script setup>
import { sections } from '../data/content'
</script>

<template>
  <section class="section--tight">
    <div class="wrap">
      <div class="cta" v-reveal>
        <div class="glow" aria-hidden="true"></div>
        <p class="eyebrow">{{ sections.contact.eyebrow }}</p>
        <h2 class="display-m">
          <span v-split>{{ sections.contact.title }}</span>
          <span v-split="{ delay: 0.1 }" class="grad-text">{{ sections.contact.highlight }}</span>
        </h2>
        <p class="lead">{{ sections.contact.text }}</p>
        <div class="btns">
          <RouterLink to="/contact" class="btn btn--primary" v-magnetic="0.2">
            Start a Project
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </RouterLink>
          <RouterLink to="/work" class="btn btn--ghost">Explore our work</RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  position: relative;
  overflow: hidden;
  border-radius: calc(var(--radius) + 10px);
  border: 1px solid var(--line);
  padding: clamp(40px, 7vw, 100px);
  display: grid;
  gap: 24px;
  justify-items: start;
  background: var(--paper-2);
}
.cta h2 span {
  display: block;
}
.glow {
  position: absolute;
  right: -10%;
  top: -40%;
  width: 70%;
  aspect-ratio: 1;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--accent) 40%, transparent), color-mix(in srgb, var(--accent-2) 12%, transparent) 60%, transparent);
  filter: blur(20px);
  animation: drift 14s ease-in-out infinite alternate;
  pointer-events: none;
}
@keyframes drift {
  to {
    transform: translate(-18%, 22%) scale(1.15);
  }
}
.btns {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 12px;
}
</style>
