<script setup>
import { reactive, ref, nextTick } from 'vue'
import { services, budgets, timelines, company } from '../data/content'
import { gsap, reducedMotion } from '../composables/motion'

/*
  Sending: if VITE_FORM_ENDPOINT is set (e.g. a Formspree / Getform / your own API URL),
  the form POSTs JSON there. Otherwise it opens the visitor's email app with the brief
  pre-filled to hello@melvitech.com, so it works with zero setup.
*/
const endpoint = import.meta.env.VITE_FORM_ENDPOINT

const f = reactive({ name: '', email: '', company: '', services: [], budget: '', timeline: '', brief: '' })
const errors = reactive({})
const touched = reactive({})
const status = ref('idle') // idle | sending | done | error
const viaMail = ref(false) // true when the brief was handed to the visitor's email app
const box = ref(null)

function validate() {
  const e = {}
  if (!f.name.trim()) e.name = 'Please tell us your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Please enter a valid work email.'
  if (!f.services.length) e.services = 'Pick at least one service.'
  if (!f.budget) e.budget = 'Please select a range.'
  if (!f.timeline) e.timeline = 'Please select a timeline.'
  if (f.brief.trim().length < 20) e.brief = 'A couple of sentences helps us prepare (20+ characters).'
  Object.keys(errors).forEach((k) => delete errors[k])
  Object.assign(errors, e)
  return !Object.keys(e).length
}
const err = (k) => (touched[k] || status.value === 'tried') && errors[k]
function blur(k) {
  touched[k] = true
  validate()
}
function toggle(id) {
  const at = f.services.indexOf(id)
  at === -1 ? f.services.push(id) : f.services.splice(at, 1)
  touched.services = true
  validate()
}

async function submit() {
  if (!validate()) {
    status.value = 'tried'
    await nextTick()
    box.value.querySelector('.invalid, [aria-invalid="true"]')?.focus()
    return
  }
  status.value = 'sending'
  const chosen = services.filter((s) => f.services.includes(s.id)).map((s) => s.title)
  try {
    if (endpoint) {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...f, services: chosen }),
      })
      if (!res.ok) throw new Error('Request failed')
    } else {
      const body = `Name: ${f.name}\nEmail: ${f.email}\nCompany: ${f.company || '-'}\nServices: ${chosen.join(', ')}\nBudget: ${f.budget}\nTimeline: ${f.timeline}\n\n${f.brief}`
      viaMail.value = true
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`New project inquiry from ${f.name}`)}&body=${encodeURIComponent(body)}`
    }
    status.value = 'done'
    await nextTick()
    if (!reducedMotion) gsap.from(box.value.querySelectorAll('.done > *'), { y: 30, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out' })
  } catch {
    status.value = 'error'
  }
}
function reset() {
  Object.assign(f, { name: '', email: '', company: '', services: [], budget: '', timeline: '', brief: '' })
  Object.keys(touched).forEach((k) => delete touched[k])
  Object.keys(errors).forEach((k) => delete errors[k])
  status.value = 'idle'
  viaMail.value = false
}
</script>

<template>
  <div ref="box" class="cf">
    <div v-if="status === 'done'" class="done">
      <span class="check">✓</span>
      <template v-if="viaMail">
        <h3>One more step, {{ f.name.split(' ')[0] }}.</h3>
        <p class="muted">Your email app should have opened with your brief filled in. Press send there and it reaches us. If nothing opened, write to <a :href="`mailto:${company.email}`" class="link-u"><strong>{{ company.email }}</strong></a>.</p>
      </template>
      <template v-else>
        <h3>Thanks, {{ f.name.split(' ')[0] }}.</h3>
        <p class="muted">We'll review your brief and reach out at <strong>{{ f.email }}</strong> within a few hours (0–4h average).</p>
      </template>
      <button class="btn btn--ghost" @click="reset">Send another inquiry</button>
    </div>

    <form v-else novalidate @submit.prevent="submit">
      <div class="row2">
        <label class="fl">
          <span>Name *</span>
          <input v-model="f.name" class="field" :class="{ invalid: err('name') }" :aria-invalid="!!err('name')" placeholder="Jane Cooper" autocomplete="name" @blur="blur('name')" />
          <em v-if="err('name')">{{ errors.name }}</em>
        </label>
        <label class="fl">
          <span>Work email *</span>
          <input v-model="f.email" type="email" class="field" :class="{ invalid: err('email') }" :aria-invalid="!!err('email')" placeholder="jane@company.com" autocomplete="email" @blur="blur('email')" />
          <em v-if="err('email')">{{ errors.email }}</em>
        </label>
      </div>
      <label class="fl">
        <span>Company</span>
        <input v-model="f.company" class="field" placeholder="Company name (optional)" autocomplete="organization" />
      </label>

      <div class="fl">
        <span id="svc-label">Service(s) needed *</span>
        <div class="pills" role="group" aria-labelledby="svc-label" tabindex="-1" :aria-invalid="!!err('services')">
          <button v-for="s in services" :key="s.id" type="button" class="pill" :aria-pressed="f.services.includes(s.id)" @click="toggle(s.id)">
            {{ s.title }}
          </button>
        </div>
        <em v-if="err('services')">{{ errors.services }}</em>
      </div>

      <div class="row2">
        <label class="fl">
          <span>Budget *</span>
          <select v-model="f.budget" class="field" :class="{ invalid: err('budget') }" :aria-invalid="!!err('budget')" @blur="blur('budget')">
            <option value="" disabled>Select a range</option>
            <option v-for="b in budgets" :key="b">{{ b }}</option>
          </select>
          <em v-if="err('budget')">{{ errors.budget }}</em>
        </label>
        <label class="fl">
          <span>Timeline *</span>
          <select v-model="f.timeline" class="field" :class="{ invalid: err('timeline') }" :aria-invalid="!!err('timeline')" @blur="blur('timeline')">
            <option value="" disabled>Select a timeline</option>
            <option v-for="t in timelines" :key="t">{{ t }}</option>
          </select>
          <em v-if="err('timeline')">{{ errors.timeline }}</em>
        </label>
      </div>

      <label class="fl">
        <span>Project brief *</span>
        <textarea v-model="f.brief" rows="5" class="field" :class="{ invalid: err('brief') }" :aria-invalid="!!err('brief')" placeholder="What are you building, what problem are you solving, and what does success look like?" @blur="blur('brief')"></textarea>
        <em v-if="err('brief')">{{ errors.brief }}</em>
      </label>

      <div class="send">
        <p class="muted small">We reply within a few hours (0–4h average). Or email us directly at <a :href="`mailto:${company.email}`" class="link-u">{{ company.email }}</a>.</p>
        <button type="submit" class="btn btn--primary" :disabled="status === 'sending'" v-magnetic="0.2" data-cursor="Send">
          {{ status === 'sending' ? 'Sending…' : 'Send inquiry' }}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
        </button>
      </div>
      <p v-if="status === 'error'" class="fail" role="alert">Something went wrong sending your brief. Please email {{ company.email }} directly.</p>
    </form>
  </div>
</template>

<style scoped>
.cf {
  border: 1px solid var(--line);
  border-radius: calc(var(--radius) + 6px);
  background: linear-gradient(160deg, var(--paper-2), var(--paper));
  padding: clamp(24px, 4vw, 56px);
}
form {
  display: grid;
  gap: 34px;
}
.row2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 34px;
}
.fl {
  display: grid;
  gap: 4px;
}
.fl > span {
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-3);
}
.fl em {
  font-style: normal;
  font-size: 13px;
  color: #f87171;
}
textarea.field {
  resize: vertical;
  min-height: 120px;
}
.pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 12px;
  outline: none;
}
.pill {
  padding: 10px 16px;
  border-radius: 999px;
  border: 1px solid var(--line-2);
  font-size: 14px;
  color: var(--ink-2);
  transition: all 0.4s var(--ease);
}
.pill:hover {
  color: var(--ink);
  border-color: var(--ink-3);
}
.pill[aria-pressed='true'] {
  background: var(--grad);
  color: #fff;
  border-color: transparent;
}
.send {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}
.small {
  font-size: 14px;
  max-width: 44ch;
}
.small a {
  color: var(--ink);
}
.fail {
  color: #f87171;
}
.btn[disabled] {
  opacity: 0.6;
}
.done {
  display: grid;
  justify-items: start;
  gap: 18px;
  padding: 24px 0;
}
.check {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--grad);
  color: #fff;
  font-size: 26px;
}
.done h3 {
  font-size: clamp(36px, 5vw, 64px);
}
@media (max-width: 700px) {
  .row2 {
    grid-template-columns: 1fr;
  }
}
</style>
