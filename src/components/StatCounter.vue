<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { gsap, reducedMotion } from '../composables/motion'

const props = defineProps({
  value: Number,
  suffix: { type: String, default: '' },
  prefix: { type: String, default: '' },
  decimals: { type: Number, default: 0 },
  label: String,
})
const el = ref(null)
const shown = ref(reducedMotion ? props.value : 0)
let tw

onMounted(() => {
  if (reducedMotion) return
  const o = { v: 0 }
  tw = gsap.to(o, {
    v: props.value,
    duration: 2,
    ease: 'expo.out',
    onUpdate: () => (shown.value = o.v),
    scrollTrigger: { trigger: el.value, start: 'top 90%', once: true },
  })
})
onBeforeUnmount(() => {
  tw?.scrollTrigger?.kill()
  tw?.kill()
})
</script>

<template>
  <div ref="el" class="stat">
    <div class="num">{{ prefix }}{{ shown.toFixed(decimals) }}<span class="suf">{{ suffix }}</span></div>
    <div class="lbl">{{ label }}</div>
  </div>
</template>

<style scoped>
.stat {
  border-top: 1px solid var(--line-2);
  padding-top: 22px;
}
.num {
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(44px, 5.4vw, 84px);
  letter-spacing: -0.05em;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.suf {
  background: var(--grad);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: 0.7em;
}
.lbl {
  margin-top: 12px;
  color: var(--ink-2);
  font-size: 15px;
}
</style>
