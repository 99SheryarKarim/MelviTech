<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { gsap, reducedMotion } from '../composables/motion'
import ProjectArt from './ProjectArt.vue'

const props = defineProps({ project: Object, index: Number, large: Boolean })
const media = ref(null)
let tw

onMounted(() => {
  if (reducedMotion) return
  // parallax inside the frame
  tw = gsap.fromTo(
    media.value.querySelector('.inner'),
    { yPercent: -8, scale: 1.12 },
    { yPercent: 8, scale: 1.12, ease: 'none', scrollTrigger: { trigger: media.value, start: 'top bottom', end: 'bottom top', scrub: true } },
  )
})
onBeforeUnmount(() => {
  tw?.scrollTrigger?.kill()
  tw?.kill()
})
</script>

<template>
  <RouterLink :to="`/work/${project.id}`" class="pc" :class="{ large }" data-cursor="View case">
    <div ref="media" class="media">
      <div class="inner"><ProjectArt :id="project.art || project.id" /></div>
      <span class="tag">{{ project.tag }}</span>
    </div>
    <div class="meta">
      <div>
        <h3>{{ project.title }}</h3>
        <p>{{ project.summary }}</p>
      </div>
      <div class="kpi">
        <strong>{{ project.impact[0].prefix || '' }}{{ project.impact[0].decimals ? project.impact[0].value.toFixed(project.impact[0].decimals) : project.impact[0].value }}{{ project.impact[0].suffix }}</strong>
        <span>{{ project.impact[0].label }}</span>
      </div>
    </div>
  </RouterLink>
</template>

<style scoped>
.pc {
  display: block;
}
.media {
  position: relative;
  aspect-ratio: 16 / 11;
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid var(--line);
  clip-path: inset(0 round var(--radius));
  transition: clip-path 0.8s var(--ease);
}
.large .media {
  aspect-ratio: 16 / 9;
}
.pc:hover .media {
  clip-path: inset(10px round calc(var(--radius) + 4px));
}
.inner {
  position: absolute;
  inset: 0;
}
.tag {
  position: absolute;
  left: 18px;
  top: 18px;
  padding: 7px 12px;
  border-radius: 999px;
  font-size: 12px;
  background: var(--glass);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid var(--line);
}
.meta {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  padding-top: 22px;
}
h3 {
  font-size: clamp(22px, 2vw, 30px);
  letter-spacing: -0.03em;
  line-height: 1.1;
}
.meta p {
  margin-top: 8px;
  color: var(--ink-2);
  font-size: 15px;
  max-width: 46ch;
}
.kpi {
  text-align: right;
  flex-shrink: 0;
}
.kpi strong {
  display: block;
  font-family: var(--display);
  font-size: 30px;
  letter-spacing: -0.04em;
  background: var(--grad);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.kpi span {
  font-size: 12px;
  color: var(--ink-3);
}
</style>
