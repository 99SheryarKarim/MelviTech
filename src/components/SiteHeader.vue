<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import BrandLogo from './BrandLogo.vue'
import { theme, toggleTheme } from '../composables/theme'

defineProps({ menuOpen: Boolean })
defineEmits(['toggle-menu'])

const hidden = ref(false)
const scrolled = ref(false)
const progress = ref(0)
let last = 0
function onScroll() {
  const y = window.scrollY
  scrolled.value = y > 40
  hidden.value = y > 200 && y > last
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(1, y / max) : 0
  last = y
}
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="header" :class="{ hidden: hidden && !menuOpen, scrolled, open: menuOpen }">
    <div class="wrap row">
      <RouterLink to="/" aria-label="MelviTech home" data-cursor="Home"><BrandLogo /></RouterLink>

      <div class="right">
        <RouterLink to="/contact" class="cta link-u" data-cursor="Let's talk">Start a Project</RouterLink>

        <button class="icon-btn" :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'" @click="toggleTheme($event)" v-magnetic="0.3">
          <svg v-if="theme === 'dark'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
          </svg>
        </button>

        <button class="menu-btn" :aria-expanded="menuOpen" aria-controls="site-menu" @click="$emit('toggle-menu')" v-magnetic="0.25">
          <span class="label">{{ menuOpen ? 'Close' : 'Menu' }}</span>
          <span class="burger" aria-hidden="true"><i></i><i></i></span>
        </button>
      </div>
    </div>
    <span class="prog" aria-hidden="true" :style="{ transform: `scaleX(${progress})` }"></span>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 70;
  padding: 18px 0;
  transition: transform 0.7s var(--ease), background-color 0.5s var(--ease), padding 0.5s var(--ease);
}
.header.scrolled:not(.open) {
  background: var(--glass);
  backdrop-filter: blur(16px) saturate(1.2);
  -webkit-backdrop-filter: blur(16px) saturate(1.2);
  padding: 12px 0;
  border-bottom: 1px solid var(--line);
}
.header.hidden {
  transform: translateY(-110%);
}
.prog {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: var(--grad);
  transform-origin: left;
  transform: scaleX(0);
}
.open .prog {
  opacity: 0;
}
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.right {
  display: flex;
  align-items: center;
  gap: 10px;
}
.cta {
  font-size: 14px;
  font-weight: 500;
  margin-right: 14px;
}
.icon-btn {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid var(--line-2);
  display: grid;
  place-items: center;
  transition: border-color 0.4s var(--ease);
}
.icon-btn:hover {
  border-color: var(--ink);
}
.icon-btn svg {
  width: 18px;
  height: 18px;
}
.menu-btn {
  height: 46px;
  padding: 0 8px 0 20px;
  border-radius: 999px;
  background: var(--ink);
  color: var(--paper);
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  font-weight: 500;
}
.burger {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--paper);
  position: relative;
}
.burger i {
  position: absolute;
  left: 9px;
  right: 9px;
  height: 1.5px;
  background: var(--ink);
  transition: transform 0.6s var(--ease), top 0.6s var(--ease);
}
.burger i:first-child {
  top: 12px;
}
.burger i:last-child {
  top: 18px;
}
.open .burger i:first-child {
  top: 15px;
  transform: rotate(45deg);
}
.open .burger i:last-child {
  top: 15px;
  transform: rotate(-45deg);
}
@media (max-width: 720px) {
  .cta,
  .label {
    display: none;
  }
  .menu-btn {
    padding: 0 7px;
  }
}
</style>
