import { createApp } from 'vue'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import './styles/main.css'
import App from './App.vue'
import { router } from './router'
import { reveal, split, magnetic, fill } from './composables/directives'

createApp(App)
  .use(router)
  .directive('reveal', reveal)
  .directive('split', split)
  .directive('magnetic', magnetic)
  .directive('fill', fill)
  .mount('#app')
