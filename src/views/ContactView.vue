<script setup>
import { sections, company, socials, leaders } from '../data/content'
import PageHero from '../components/PageHero.vue'
import ContactForm from '../components/ContactForm.vue'
</script>

<template>
  <div>
    <PageHero :eyebrow="sections.contact.eyebrow" :title="sections.contact.title" :highlight="sections.contact.highlight" :text="sections.contact.text" />

    <section class="section--tight" style="padding-top: 0">
      <div class="wrap layout">
        <ContactForm v-reveal="{ now: true, delay: 0.6, y: 60 }" />
        <aside class="side" v-reveal.stagger="{ now: true, delay: 0.8 }">
          <div>
            <h2 class="eyebrow">Email</h2>
            <a :href="`mailto:${company.email}`" class="mail link-u">{{ company.email }}</a>
          </div>
          <div>
            <h2 class="eyebrow">Response time</h2>
            <p class="muted">Usually within 0–4 hours, with a clear plan, pricing and a free discovery call.</p>
          </div>
          <div>
            <h2 class="eyebrow">Who you'll meet</h2>
            <ul>
              <li v-for="l in leaders" :key="l.name"><strong>{{ l.name }}</strong> <span class="muted">· {{ l.role }}</span></li>
            </ul>
          </div>
          <div>
            <h2 class="eyebrow">Connect</h2>
            <ul class="soc">
              <li v-for="s in socials" :key="s.label"><a :href="s.href" :target="s.href.startsWith('http') ? '_blank' : null" rel="noopener" class="link-u">{{ s.label }}</a></li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 1.6fr 0.8fr;
  gap: 48px;
  align-items: start;
}
.side {
  display: grid;
  gap: 40px;
  position: sticky;
  top: 110px;
}
.side .eyebrow {
  display: flex;
  margin-bottom: 12px;
}
.mail {
  font-family: var(--display);
  font-size: clamp(22px, 2vw, 30px);
  letter-spacing: -0.03em;
}
ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}
.soc {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 20px;
}
@media (max-width: 960px) {
  .layout {
    grid-template-columns: 1fr;
  }
  .side {
    position: static;
  }
}
</style>
