import { createRouter, createWebHistory } from 'vue-router'
import { services, projects } from './data/content'
import { cover, uncover } from './composables/transition'

const routes = [
  { path: '/', name: 'home', component: () => import('./views/HomeView.vue'), meta: { title: 'MelviTech — Engineering, intelligence & growth, under one roof.' } },
  { path: '/expertise', name: 'expertise', component: () => import('./views/ExpertiseView.vue'), meta: { title: 'Expertise — MelviTech' } },
  { path: '/expertise/:id', name: 'service', component: () => import('./views/ServiceView.vue'), meta: { title: 'Expertise — MelviTech' } },
  { path: '/approach', name: 'approach', component: () => import('./views/ApproachView.vue'), meta: { title: 'Approach — MelviTech' } },
  { path: '/work', name: 'work', component: () => import('./views/WorkView.vue'), meta: { title: 'Selected Work — MelviTech' } },
  { path: '/work/:id', name: 'project', component: () => import('./views/ProjectView.vue'), meta: { title: 'Selected Work — MelviTech' } },
  { path: '/people', name: 'people', component: () => import('./views/PeopleView.vue'), meta: { title: 'People — MelviTech' } },
  { path: '/contact', name: 'contact', component: () => import('./views/ContactView.vue'), meta: { title: 'Contact — MelviTech' } },
  { path: '/:pathMatch(.*)*', name: 'notfound', component: () => import('./views/NotFoundView.vue'), meta: { title: 'Not found — MelviTech' } },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

let first = true
router.beforeEach(async (to, from) => {
  if (first) return true
  if (to.path === from.path) return true
  await cover()
  return true
})

router.afterEach((to) => {
  let title = to.meta.title
  if (to.name === 'service') title = `${services.find((s) => s.id === to.params.id)?.title ?? 'Expertise'} — MelviTech`
  if (to.name === 'project') title = `${projects.find((p) => p.id === to.params.id)?.title ?? 'Work'} — MelviTech`
  document.title = title
  if (first) {
    first = false
    return
  }
  // let the new view mount before revealing
  requestAnimationFrame(() => requestAnimationFrame(uncover))
})
