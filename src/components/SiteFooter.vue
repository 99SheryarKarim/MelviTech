<script setup>
import { company, nav, services, socials, leaders } from '../data/content'
import BrandLogo from './BrandLogo.vue'
import { scrollTo } from '../composables/motion'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="wrap">
      <div class="big">
        <p class="eyebrow">Have something in mind?</p>
        <RouterLink to="/contact" class="huge" data-cursor="Let's talk">
          <span>Let's build it</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg>
        </RouterLink>
      </div>

      <div class="cols">
        <div class="brand">
          <BrandLogo />
          <p class="muted">{{ company.short }}</p>
        </div>
        <nav aria-label="Footer">
          <h4>Company</h4>
          <ul>
            <li v-for="n in nav" :key="n.to"><RouterLink :to="n.to" class="link-u">{{ n.label }}</RouterLink></li>
          </ul>
        </nav>
        <nav aria-label="Services quick links">
          <h4>Services</h4>
          <ul>
            <li v-for="s in services" :key="s.id"><RouterLink :to="`/expertise/${s.id}`" class="link-u">{{ s.title }}</RouterLink></li>
          </ul>
        </nav>
        <div>
          <h4>Connect</h4>
          <ul>
            <li v-for="s in socials" :key="s.label"><a :href="s.href" :target="s.href.startsWith('http') ? '_blank' : null" rel="noopener" class="link-u">{{ s.label }}</a></li>
            <li><a :href="`mailto:${company.email}`" class="link-u accent">{{ company.email }}</a></li>
          </ul>
        </div>
      </div>

      <p class="wordmark" aria-hidden="true" v-split.chars>MelviTech</p>

      <div class="base">
        <p>© {{ year }} MelviTech. All rights reserved.</p>
        <p>CEO: <span>{{ leaders[0].name }}</span> · Co-Founder: <span>{{ leaders[1].name }}</span></p>
        <button class="link-u" @click="scrollTo(0)">Back to top ↑</button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  border-top: 1px solid var(--line);
  padding: clamp(72px, 10vw, 140px) 0 32px;
  overflow: hidden;
}
.footer::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 0;
  width: 70vw;
  height: 50vw;
  translate: -50% -60%;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--accent) 22%, transparent), transparent);
  pointer-events: none;
}
.big {
  position: relative;
  display: grid;
  justify-items: start;
  margin-bottom: clamp(64px, 9vw, 120px);
}
.huge {
  display: inline-flex;
  align-items: center;
  gap: 0.2em;
  margin-top: 18px;
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(52px, 11vw, 190px);
  letter-spacing: -0.055em;
  line-height: 0.9;
}
.huge span {
  background: linear-gradient(var(--ink), var(--ink)) no-repeat 0 100% / 0 3px;
  transition: background-size 0.8s var(--ease);
}
.huge:hover span {
  background-size: 100% 3px;
}
.huge svg {
  width: 0.7em;
  height: 0.7em;
  color: var(--accent-2);
  transition: transform 0.8s var(--ease);
}
.huge:hover svg {
  transform: rotate(45deg);
}
.cols {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1.2fr 1fr;
  gap: 40px;
  padding-bottom: 56px;
}
.brand p {
  margin-top: 18px;
  max-width: 34ch;
  font-size: 15px;
}
h4 {
  font-family: var(--sans);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink-3);
  margin-bottom: 18px;
}
ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
  font-size: 15px;
  color: var(--ink-2);
}
ul a:hover {
  color: var(--ink);
}
.accent {
  color: var(--accent-2);
}
.wordmark {
  font-family: var(--display);
  font-weight: 700;
  font-size: 20.5vw;
  line-height: 0.8;
  letter-spacing: -0.06em;
  margin: 0 -0.04em 28px;
  white-space: nowrap;
  color: transparent;
  -webkit-text-stroke: 1px var(--line-2);
  user-select: none;
}
@media (min-width: 1440px) {
  .wordmark {
    font-size: 296px;
  }
}
.base {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px 32px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
  font-size: 13px;
  color: var(--ink-3);
}
.base span {
  color: var(--ink-2);
}
@media (max-width: 900px) {
  .cols {
    grid-template-columns: 1fr 1fr;
  }
  .brand {
    grid-column: 1 / -1;
  }
}
</style>
