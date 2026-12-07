<script setup>
import { onMounted, ref, watch, nextTick } from 'vue'
import { initSmoothScroll, ScrollTrigger } from './composables/motion'
import SiteHeader from './components/SiteHeader.vue'
import MenuOverlay from './components/MenuOverlay.vue'
import CustomCursor from './components/CustomCursor.vue'
import AppPreloader from './components/AppPreloader.vue'
import SiteFooter from './components/SiteFooter.vue'

const menuOpen = ref(false)
const loaded = ref(false)

onMounted(() => {
  initSmoothScroll()
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
})
watch(loaded, async () => {
  await nextTick()
  ScrollTrigger.sort()
  ScrollTrigger.refresh()
})
</script>

<template>
  <a href="#main" class="skip">Skip to content</a>
  <AppPreloader @done="loaded = true" />
  <SiteHeader :menu-open="menuOpen" @toggle-menu="menuOpen = !menuOpen" />
  <MenuOverlay :open="menuOpen" @close="menuOpen = false" />

  <main id="main">
    <RouterView v-slot="{ Component, route }">
      <!-- the home page mounts early so the 3D scene can warm up behind the preloader;
           other pages wait, so their intro animations are actually seen -->
      <component :is="Component" v-if="loaded || route.name === 'home'" :key="route.fullPath" :ready="loaded" />
    </RouterView>
  </main>
  <SiteFooter />

  <div id="curtain" aria-hidden="true">
    <div class="curtain-panel p1"></div>
    <div class="curtain-panel p2">
      <span class="curtain-label">Melvi<span class="grad-text">Tech</span></span>
    </div>
  </div>
  <CustomCursor />
  <div class="grain" aria-hidden="true"></div>
</template>

<style>
.skip {
  position: fixed;
  left: 16px;
  top: -80px;
  z-index: 120;
  padding: 12px 18px;
  border-radius: 10px;
  background: var(--ink);
  color: var(--paper);
  transition: top 0.3s;
}
.skip:focus {
  top: 16px;
}
#curtain {
  position: fixed;
  inset: 0;
  z-index: 80;
  visibility: hidden;
  pointer-events: none;
}
.curtain-panel {
  position: absolute;
  inset: 0;
  transform: scaleY(0);
}
.curtain-panel.p1 {
  background: var(--grad);
}
.curtain-panel.p2 {
  background: var(--paper-2);
  display: grid;
  place-items: center;
  overflow: hidden;
}
.curtain-label {
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(28px, 4vw, 56px);
  letter-spacing: -0.04em;
}
</style>
