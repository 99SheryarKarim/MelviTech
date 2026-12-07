<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { gsap, ScrollTrigger, reducedMotion } from '../composables/motion'

const props = defineProps({ ready: Boolean })
const canvas = ref(null)
const failed = ref(false)
let scene, st, onTheme

function webglOK() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

function intro() {
  if (!scene) return
  if (reducedMotion) return scene.setIntro(1)
  const o = { v: 0 }
  gsap.to(o, { v: 1, duration: 3.2, ease: 'expo.out', onUpdate: () => scene.setIntro(o.v) })
}

onMounted(async () => {
  if (!webglOK()) {
    failed.value = true
    return
  }
  // three.js is loaded on demand, in its own chunk
  const { HeroScene } = await import('../three/HeroScene.js')
  scene = new HeroScene(canvas.value, { reducedMotion })
  scene.start()
  if (props.ready) intro()

  st = ScrollTrigger.create({
    trigger: canvas.value.parentElement,
    start: 'top top',
    end: 'bottom top',
    scrub: true,
    onUpdate: (s) => scene.setScroll(s.progress),
  })
  onTheme = () => requestAnimationFrame(() => scene.readTheme())
  window.addEventListener('themechange', onTheme)
})

watch(
  () => props.ready,
  (v) => v && intro(),
)

onBeforeUnmount(() => {
  st?.kill()
  window.removeEventListener('themechange', onTheme)
  scene?.dispose()
})
</script>

<template>
  <div class="hc" :class="{ failed }">
    <canvas ref="canvas" aria-label="Interactive 3D landscape. Move your pointer to shape it, click to send a ripple." role="img"></canvas>
  </div>
</template>

<style scoped>
.hc {
  position: absolute;
  inset: 0;
  z-index: 0;
}
canvas {
  width: 100%;
  height: 100%;
  touch-action: pan-y;
}
.failed {
  background: radial-gradient(60% 50% at 70% 40%, color-mix(in srgb, var(--accent) 30%, transparent), transparent 70%),
    radial-gradient(40% 40% at 30% 70%, color-mix(in srgb, var(--accent-2) 18%, transparent), transparent 70%);
}
</style>
