<script setup>
import { computed, ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { services, serviceCategories } from '../data/content'
import { gsap, ScrollTrigger, reducedMotion, fadeOut, revealBatch } from '../composables/motion'
import AppIcon from './AppIcon.vue'

const props = defineProps({ filterable: { type: Boolean, default: true }, limit: Number })
const cat = ref('All')
const grid = ref(null)
const list = computed(() => {
  const l = cat.value === 'All' ? services : services.filter((s) => s.category === cat.value)
  return props.limit ? l.slice(0, props.limit) : l
})

let cancel = () => {}
onMounted(() => (cancel = revealBatch([...grid.value.children])))
onBeforeUnmount(() => cancel())

async function pick(c) {
  if (c === cat.value) return
  cancel()
  if (!reducedMotion) await fadeOut([...grid.value.children])
  cat.value = c
  await nextTick()
  if (!reducedMotion) gsap.fromTo([...grid.value.children], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.05, overwrite: true })
  ScrollTrigger.refresh()
}

// spotlight that follows the pointer inside each card
function spot(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}
</script>

<template>
  <div>
    <div v-if="filterable" class="filter" role="tablist" aria-label="Filter services" v-reveal>
      <button v-for="c in serviceCategories" :key="c" role="tab" :aria-selected="cat === c" @click="pick(c)">{{ c }}</button>
    </div>
    <div ref="grid" class="grid">
      <RouterLink v-for="(s, i) in list" :key="s.id" :to="`/expertise/${s.id}`" class="card" data-cursor="Explore" @pointermove="spot">
        <div class="top">
          <span class="ic"><AppIcon :name="s.icon" /></span>
          <span class="idx">{{ String(services.indexOf(s) + 1).padStart(2, '0') }}</span>
        </div>
        <h3>{{ s.title }}</h3>
        <p>{{ s.text }}</p>
        <ul>
          <li v-for="p in s.points" :key="p">{{ p }}</li>
        </ul>
        <span class="cat">{{ s.category }}</span>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.filter {
  margin-bottom: 40px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 310px), 1fr));
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
}
.card {
  --mx: 50%;
  --my: 50%;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 32px;
  min-height: 380px;
  background: var(--paper);
  transition: background-color 0.5s var(--ease);
  isolation: isolate;
}
.card::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  opacity: 0;
  background: radial-gradient(420px circle at var(--mx) var(--my), color-mix(in srgb, var(--accent) 18%, transparent), transparent 60%);
  transition: opacity 0.5s var(--ease);
}
.card:hover::before {
  opacity: 1;
}
.top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 28px;
}
.ic {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  border: 1px solid var(--line-2);
  transition: background 0.5s var(--ease), color 0.5s var(--ease), border-color 0.5s;
}
.ic svg {
  width: 22px;
  height: 22px;
}
.card:hover .ic {
  background: var(--grad);
  color: #fff;
  border-color: transparent;
}
.idx {
  font-size: 13px;
  color: var(--ink-3);
  font-variant-numeric: tabular-nums;
}
h3 {
  font-size: 26px;
  letter-spacing: -0.03em;
  line-height: 1.1;
}
p {
  color: var(--ink-2);
  font-size: 15px;
}
ul {
  list-style: none;
  margin: auto 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
li {
  font-size: 12px;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--line);
  color: var(--ink-2);
}
.cat {
  position: absolute;
  top: 34px;
  right: 64px;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-3);
  opacity: 0;
  transform: translateX(8px);
  transition: all 0.5s var(--ease);
}
.card:hover .cat {
  opacity: 1;
  transform: none;
}
</style>
