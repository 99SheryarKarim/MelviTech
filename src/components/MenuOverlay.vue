<script setup>
import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { nav, company, socials } from '../data/content'
import { gsap, lockScroll, reducedMotion } from '../composables/motion'

const props = defineProps({ open: Boolean })
const emit = defineEmits(['close'])
const route = useRoute()

const root = ref(null)
const active = ref(0)
let tl

// each menu item gets its own generated visual (no stock photos needed)
const visuals = [
  { a: '#6366f1', b: '#22d3ee', shape: 'orb' },
  { a: '#8b5cf6', b: '#6366f1', shape: 'grid' },
  { a: '#22d3ee', b: '#8b5cf6', shape: 'path' },
  { a: '#6366f1', b: '#8b5cf6', shape: 'stack' },
  { a: '#22d3ee', b: '#6366f1', shape: 'rings' },
  { a: '#8b5cf6', b: '#22d3ee', shape: 'arrow' },
]

function build() {
  const el = root.value
  tl = gsap
    .timeline({ paused: true })
    .set(el, { visibility: 'visible' })
    .fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'expo.inOut' })
    .from(el.querySelectorAll('.item .txt'), { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.05 }, '-=0.35')
    .from(el.querySelectorAll('.item .num, .item .hint'), { opacity: 0, duration: 0.6, stagger: 0.04 }, '<0.2')
    .from(el.querySelectorAll('.preview, .foot > *'), { opacity: 0, y: 20, duration: 0.8, ease: 'expo.out', stagger: 0.06 }, '<0.1')
}

watch(
  () => props.open,
  async (v) => {
    await nextTick()
    lockScroll(v)
    if (reducedMotion) {
      root.value.style.visibility = v ? 'visible' : 'hidden'
      root.value.style.clipPath = 'none'
      return
    }
    if (v) {
      active.value = nav.findIndex((n) => n.to === route.path)
      if (active.value < 0) active.value = 0
      tl.timeScale(1).play(0)
    } else tl.timeScale(1.6).reverse()
  },
)

watch(() => route.fullPath, () => props.open && emit('close'))

const onKey = (e) => e.key === 'Escape' && props.open && emit('close')
onMounted(() => {
  build()
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div id="site-menu" ref="root" class="menu" :aria-hidden="!open" role="dialog" aria-label="Site menu">
    <div class="wrap inner">
      <nav class="list" aria-label="Primary">
        <RouterLink
          v-for="(item, i) in nav"
          :key="item.to"
          :to="item.to"
          class="item"
          :class="{ current: route.path === item.to }"
          :tabindex="open ? 0 : -1"
          @mouseenter="active = i"
          @focus="active = i"
          @click="route.path === item.to && emit('close')"
        >
          <span class="num">0{{ i + 1 }}</span>
          <span class="mask"><span class="txt">{{ item.label }}</span></span>
          <span class="hint">{{ item.hint }}</span>
        </RouterLink>
      </nav>

      <div class="preview" aria-hidden="true">
        <div v-for="(v, i) in visuals" :key="i" class="card" :class="{ on: active === i }" :style="{ '--a': v.a, '--b': v.b }">
          <svg viewBox="0 0 400 500" class="art">
            <defs>
              <linearGradient :id="'mg' + i" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" :stop-color="v.a" />
                <stop offset="1" :stop-color="v.b" />
              </linearGradient>
            </defs>
            <g v-if="v.shape === 'orb'">
              <circle cx="200" cy="230" r="120" :fill="`url(#mg${i})`" opacity=".9" />
              <circle cx="200" cy="230" r="170" fill="none" :stroke="v.b" stroke-opacity=".4" />
              <circle cx="200" cy="230" r="215" fill="none" :stroke="v.a" stroke-opacity=".2" />
            </g>
            <g v-else-if="v.shape === 'grid'">
              <rect v-for="n in 16" :key="n" :x="70 + ((n - 1) % 4) * 68" :y="110 + Math.floor((n - 1) / 4) * 68" width="56" height="56" rx="14" :fill="`url(#mg${i})`" :opacity="0.25 + ((n * 7) % 10) / 14" />
            </g>
            <g v-else-if="v.shape === 'path'">
              <path d="M40 400 C 120 400, 120 300, 200 300 S 280 160, 360 120" fill="none" :stroke="`url(#mg${i})`" stroke-width="10" stroke-linecap="round" />
              <circle v-for="(p, n) in [[40, 400], [200, 300], [360, 120]]" :key="n" :cx="p[0]" :cy="p[1]" r="16" :fill="v.b" />
            </g>
            <g v-else-if="v.shape === 'stack'">
              <rect v-for="n in 4" :key="n" x="70" :y="90 + n * 62" width="260" height="140" rx="22" :fill="`url(#mg${i})`" :opacity="0.18 * n" />
            </g>
            <g v-else-if="v.shape === 'rings'">
              <circle cx="150" cy="240" r="100" fill="none" :stroke="`url(#mg${i})`" stroke-width="8" />
              <circle cx="250" cy="240" r="100" fill="none" :stroke="`url(#mg${i})`" stroke-width="8" opacity=".7" />
            </g>
            <g v-else>
              <path d="M90 250 H 300 M 230 170 L 310 250 L 230 330" fill="none" :stroke="`url(#mg${i})`" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" />
            </g>
          </svg>
          <span class="cap">{{ nav[i].hint }}</span>
        </div>
      </div>

      <div class="foot">
        <a :href="`mailto:${company.email}`" class="link-u mail" :tabindex="open ? 0 : -1">{{ company.email }}</a>
        <ul>
          <li v-for="s in socials" :key="s.label"><a :href="s.href" :target="s.href.startsWith('http') ? '_blank' : null" rel="noopener" class="link-u" :tabindex="open ? 0 : -1">{{ s.label }}</a></li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.menu {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: var(--paper);
  visibility: hidden;
  clip-path: inset(0 0 100% 0);
  overflow-y: auto;
}
.inner {
  min-height: 100%;
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  grid-template-rows: 1fr auto;
  gap: 40px 60px;
  padding-top: 120px;
  padding-bottom: 36px;
}
.list {
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.item {
  display: grid;
  grid-template-columns: 48px auto 1fr;
  align-items: baseline;
  gap: 16px;
  padding: 4px 0;
  border-bottom: 1px solid var(--line);
}
.num {
  font-size: 12px;
  color: var(--ink-3);
  font-variant-numeric: tabular-nums;
}
.mask {
  overflow: hidden;
  display: block;
  padding-bottom: 0.06em;
}
.txt {
  display: inline-block;
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(40px, 6.4vw, 92px);
  letter-spacing: -0.045em;
  line-height: 1.02;
}
.mask {
  transition: transform 0.7s var(--ease);
}
.item:hover .mask,
.item:focus-visible .mask {
  transform: translateX(18px);
}
.item.current .txt {
  background: var(--grad);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.hint {
  justify-self: end;
  font-size: 13px;
  color: var(--ink-3);
}
.preview {
  position: relative;
  align-self: center;
  aspect-ratio: 4 / 5;
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--paper-2);
  border: 1px solid var(--line);
}
.card {
  position: absolute;
  inset: 0;
  opacity: 0;
  transform: scale(1.08);
  transition: opacity 0.6s var(--ease), transform 1.2s var(--ease);
  background: radial-gradient(120% 80% at 80% 0%, color-mix(in srgb, var(--a) 30%, transparent), transparent 60%);
}
.card.on {
  opacity: 1;
  transform: scale(1);
}
.art {
  width: 100%;
  height: 100%;
}
.cap {
  position: absolute;
  left: 22px;
  bottom: 18px;
  font-size: 13px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-2);
}
.foot {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  gap: 16px 40px;
  justify-content: space-between;
  align-items: center;
  font-size: 15px;
  color: var(--ink-2);
}
.foot ul {
  display: flex;
  gap: 24px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.mail {
  color: var(--ink);
}
@media (max-width: 900px) {
  .inner {
    grid-template-columns: 1fr;
  }
  .preview,
  .hint {
    display: none;
  }
  .item {
    grid-template-columns: 34px 1fr;
  }
}
</style>
