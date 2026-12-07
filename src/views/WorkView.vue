<script setup>
import { computed, ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { sections, projects, projectCategories } from '../data/content'
import { gsap, ScrollTrigger, reducedMotion, fadeOut, revealBatch } from '../composables/motion'
import PageHero from '../components/PageHero.vue'
import ProjectCard from '../components/ProjectCard.vue'
import TechMarquee from '../components/TechMarquee.vue'
import CtaBand from '../components/CtaBand.vue'

const cat = ref('All')
const grid = ref(null)
const list = computed(() => (cat.value === 'All' ? projects : projects.filter((p) => p.tag === cat.value)))

let cancel = () => {}
onMounted(() => (cancel = revealBatch([...grid.value.children])))
onBeforeUnmount(() => cancel())

async function pick(c) {
  if (c === cat.value) return
  cancel()
  if (!reducedMotion) await fadeOut([...grid.value.children])
  cat.value = c
  await nextTick()
  if (!reducedMotion) gsap.fromTo([...grid.value.children], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.07, overwrite: true })
  ScrollTrigger.refresh()
}
</script>

<template>
  <div>
    <PageHero eyebrow="Selected Work" :title="sections.work.title" :highlight="sections.work.highlight" :text="sections.work.text">
      <div class="filter" role="tablist" aria-label="Filter projects" v-reveal="{ now: true, delay: 0.6 }">
        <button v-for="c in projectCategories" :key="c" role="tab" :aria-selected="cat === c" @click="pick(c)">{{ c }}</button>
      </div>
    </PageHero>

    <section class="section--tight" style="padding-top: 0">
      <div ref="grid" class="wrap grid">
        <ProjectCard v-for="(p, i) in list" :key="p.id" :project="p" :index="i" :class="{ offset: i % 2 === 1 }" />
      </div>
    </section>

    <TechMarquee />
    <CtaBand />
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 72px 32px;
}
.offset {
  margin-top: 140px;
}
@media (max-width: 900px) {
  .grid {
    grid-template-columns: 1fr;
  }
  .offset {
    margin-top: 0;
  }
}
</style>
