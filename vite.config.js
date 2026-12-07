import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      output: {
        // same split as the reference: framework / motion / 3D / app
        manualChunks: {
          vue: ['vue', 'vue-router'],
          motion: ['gsap', 'gsap/ScrollTrigger', 'gsap/SplitText', 'lenis'],
          three: ['three'],
        },
      },
    },
  },
})
