<script setup>
// Pick the logo here. 'current' is the original mark; options 1–6 match public/logos/option-N-*.svg
//   'circuit' (1) · 'hex' (2) · 'neural' (3) · 'fold' (4) · 'code' (5) · 'orbit' (6)
const VARIANT = 'current'

const ICONS = {
  "circuit": "<path d=\"M14 48V16l18 20 18-20v32\" fill=\"none\" stroke=\"url(#bl-circuit)\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"14\" cy=\"48\" r=\"5\" fill=\"var(--paper)\" stroke=\"url(#bl-circuit)\" stroke-width=\"3.5\"/><circle cx=\"50\" cy=\"48\" r=\"5\" fill=\"var(--paper)\" stroke=\"url(#bl-circuit)\" stroke-width=\"3.5\"/><circle cx=\"32\" cy=\"36\" r=\"4.5\" fill=\"currentColor\"/>",
  "hex": "<path d=\"M32 4l24.2 14v28L32 60 7.8 46V18z\" fill=\"url(#bl-hex)\"/><path d=\"M20 43V22l12 14 12-14v21\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  "neural": "<g stroke=\"url(#bl-neural)\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".35\"><path d=\"M14 18L50 46M50 18L14 46\"/></g><path d=\"M14 46V18l18 16 18-16v28\" fill=\"none\" stroke=\"url(#bl-neural)\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><g fill=\"url(#bl-neural)\"><circle cx=\"14\" cy=\"46\" r=\"5.5\"/><circle cx=\"14\" cy=\"18\" r=\"5.5\"/><circle cx=\"50\" cy=\"18\" r=\"5.5\"/><circle cx=\"50\" cy=\"46\" r=\"5.5\"/></g><circle cx=\"32\" cy=\"34\" r=\"6.5\" fill=\"currentColor\"/>",
  "fold": "<path d=\"M9 54V10h13l14 20-7 10-7-10v24z\" fill=\"url(#bl-fold)\"/><path d=\"M55 54V10H42L28 30l7 10 7-10v24z\" fill=\"url(#bl-fold)\" opacity=\".62\"/>",
  "code": "<path d=\"M17 19L6 32l11 13M47 19l11 13-11 13\" fill=\"none\" stroke=\"url(#bl-code)\" stroke-width=\"5.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M23.5 43V23l8.5 10 8.5-10v20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  "orbit": "<ellipse cx=\"32\" cy=\"32\" rx=\"29\" ry=\"11\" transform=\"rotate(-24 32 32)\" fill=\"none\" stroke=\"url(#bl-orbit)\" stroke-width=\"3\" opacity=\".9\"/><path d=\"M20 43V21l12 13 12-13v22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"56.5\" cy=\"20.5\" r=\"4.5\" fill=\"url(#bl-orbit)\"/>"
}
const svg = ICONS[VARIANT]
const grad = `bl-${VARIANT}`
</script>

<template>
  <span class="logo">
    <span v-if="VARIANT === 'current'" class="mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 18V6l7 8 7-8v12" />
      </svg>
    </span>
    <span v-else class="mark mark--svg" aria-hidden="true">
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient :id="grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#6366f1" /><stop offset=".5" stop-color="#8b5cf6" /><stop offset="1" stop-color="#22d3ee" />
          </linearGradient>
        </defs>
        <g v-html="svg" />
      </svg>
    </span>
    <span class="word">Melvi<span class="grad-text">Tech</span></span>
  </span>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--grad);
  color: #fff;
  box-shadow: 0 6px 24px -6px var(--accent);
  transition: transform 0.6s var(--ease);
}
.mark svg {
  width: 18px;
  height: 18px;
}
.mark--svg {
  background: none;
  box-shadow: none;
  color: var(--ink);
}
.mark--svg svg {
  width: 34px;
  height: 34px;
}
.logo:hover .mark {
  transform: rotate(-8deg) scale(1.05);
}
.word {
  font-family: var(--display);
  font-weight: 700;
  font-size: 21px;
  letter-spacing: -0.04em;
}
</style>
