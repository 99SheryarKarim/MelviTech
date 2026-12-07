<script setup>
defineProps({ eyebrow: String, title: String, highlight: String, text: String, index: String })
</script>

<template>
  <section class="ph">
    <div class="orb" aria-hidden="true"></div>
    <div class="wrap">
      <div class="top">
        <p class="eyebrow" v-reveal="{ now: true, delay: 0.1 }">{{ eyebrow }}</p>
        <span v-if="index" class="idx" v-reveal="{ now: true, delay: 0.1 }">{{ index }}</span>
      </div>
      <h1 class="display-xl">
        <span v-split.now="{ delay: 0.15 }" class="l">{{ title }}</span>
        <span v-if="highlight" v-split.now="{ delay: 0.3 }" class="l grad-text">{{ highlight }}</span>
      </h1>
      <p v-if="text" class="lead" v-reveal="{ now: true, delay: 0.5 }">{{ text }}</p>
      <slot />
    </div>
  </section>
</template>

<style scoped>
.ph {
  position: relative;
  padding: clamp(160px, 20vw, 260px) 0 clamp(64px, 8vw, 120px);
  overflow: hidden;
}
.orb {
  position: absolute;
  right: -10vw;
  top: -10vw;
  width: 55vw;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--accent) 30%, transparent), color-mix(in srgb, var(--accent-2) 10%, transparent) 55%, transparent);
  filter: blur(30px);
  animation: float 16s ease-in-out infinite alternate;
  pointer-events: none;
}
@keyframes float {
  to {
    transform: translate(-8vw, 6vw) scale(1.1);
  }
}
.wrap {
  position: relative;
  display: grid;
  gap: 32px;
}
.top {
  display: flex;
  justify-content: space-between;
}
.idx {
  font-size: 13px;
  color: var(--ink-3);
  font-variant-numeric: tabular-nums;
}
.l {
  display: block;
}
h1 {
  max-width: 14ch;
}
</style>
