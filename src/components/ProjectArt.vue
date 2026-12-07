<script setup>
// Abstract, generated illustrations for each case study (swap for real screenshots later).
defineProps({ id: String })
const bars = [40, 62, 48, 80, 66, 92, 74, 110, 96, 128]
</script>

<template>
  <svg class="art" viewBox="0 0 640 440" preserveAspectRatio="xMidYMid slice" role="img" :aria-label="`Illustration for ${id}`">
    <defs>
      <linearGradient :id="`g-${id}`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#6366f1" />
        <stop offset=".5" stop-color="#8b5cf6" />
        <stop offset="1" stop-color="#22d3ee" />
      </linearGradient>
      <radialGradient :id="`r-${id}`" cx=".8" cy=".1" r="1">
        <stop offset="0" stop-color="#6366f1" stop-opacity=".45" />
        <stop offset=".6" stop-color="#6366f1" stop-opacity="0" />
      </radialGradient>
      <pattern :id="`d-${id}`" width="18" height="18" patternUnits="userSpaceOnUse">
        <circle cx="1.5" cy="1.5" r="1.2" fill="currentColor" opacity=".18" />
      </pattern>
    </defs>
    <rect width="640" height="440" class="bg" />
    <rect width="640" height="440" :fill="`url(#d-${id})`" />
    <rect width="640" height="440" :fill="`url(#r-${id})`" />

    <!-- LedgerFlow: dashboard -->
    <g v-if="id === 'ledgerflow'" transform="translate(90 70)">
      <rect width="460" height="300" rx="18" class="panel" />
      <rect x="24" y="24" width="120" height="12" rx="6" class="ln" />
      <rect x="24" y="48" width="70" height="26" rx="6" :fill="`url(#g-${id})`" />
      <g transform="translate(24 260)">
        <rect v-for="(b, i) in bars" :key="i" :x="i * 42" :y="-b * 1.4" width="26" :height="b * 1.4" rx="6" :fill="`url(#g-${id})`" :opacity="0.35 + i * 0.065" />
      </g>
      <rect x="330" y="24" width="106" height="60" rx="10" class="soft" />
      <path d="M340 70 L360 56 L378 62 L398 42 L426 48" fill="none" stroke="#22d3ee" stroke-width="3" stroke-linecap="round" />
    </g>

    <!-- SupportPilot: chat -->
    <g v-else-if="id === 'supportpilot'" transform="translate(140 50)">
      <rect width="360" height="340" rx="22" class="panel" />
      <rect x="24" y="30" width="200" height="46" rx="16" class="soft" />
      <rect x="136" y="96" width="200" height="60" rx="16" :fill="`url(#g-${id})`" />
      <rect x="24" y="176" width="240" height="46" rx="16" class="soft" />
      <rect x="176" y="242" width="160" height="40" rx="16" :fill="`url(#g-${id})`" opacity=".8" />
      <g transform="translate(36 300)"><circle r="5" cx="0" fill="#22d3ee" /><circle r="5" cx="16" fill="#8b5cf6" /><circle r="5" cx="32" fill="#6366f1" /></g>
    </g>

    <!-- Atlas: cluster nodes -->
    <g v-else-if="id === 'atlas'">
      <g fill="none" stroke="#6366f1" stroke-opacity=".5" stroke-width="2">
        <path d="M320 220 L170 120 M320 220 L470 120 M320 220 L170 320 M320 220 L470 320 M170 120 L470 120 M170 320 L470 320" />
      </g>
      <g v-for="(p, i) in [[170, 120], [470, 120], [170, 320], [470, 320]]" :key="i" :transform="`translate(${p[0]} ${p[1]})`">
        <polygon points="0,-38 33,-19 33,19 0,38 -33,19 -33,-19" class="panel" />
        <polygon points="0,-20 17,-10 17,10 0,20 -17,10 -17,-10" :fill="`url(#g-${id})`" />
      </g>
      <polygon transform="translate(320 220)" points="0,-60 52,-30 52,30 0,60 -52,30 -52,-30" :fill="`url(#g-${id})`" />
    </g>

    <!-- Pipeline Engine: funnel -->
    <g v-else-if="id === 'pipeline-engine'" transform="translate(150 60)">
      <path v-for="(w, i) in [340, 270, 200, 130]" :key="i" :d="`M${(340 - w) / 2} ${i * 78} h${w} l-35 66 h${-(w - 70)} z`" :fill="`url(#g-${id})`" :opacity="0.3 + i * 0.22" />
      <circle cx="170" cy="335" r="10" fill="#22d3ee" />
    </g>

    <!-- OpsBrain: workflow graph -->
    <g v-else-if="id === 'opsbrain'">
      <path d="M120 220 C 200 220, 200 130, 280 130 M120 220 C 200 220, 200 310, 280 310 M360 130 C 420 130, 420 220, 480 220 M360 310 C 420 310, 420 220, 480 220" fill="none" stroke="#8b5cf6" stroke-width="3" stroke-dasharray="6 8" />
      <rect x="60" y="190" width="120" height="60" rx="14" class="panel" />
      <rect x="260" y="100" width="120" height="60" rx="14" :fill="`url(#g-${id})`" />
      <rect x="260" y="280" width="120" height="60" rx="14" class="panel" />
      <rect x="460" y="190" width="120" height="60" rx="14" :fill="`url(#g-${id})`" opacity=".85" />
    </g>

    <!-- Orbit: phone -->
    <g v-else transform="translate(230 30)">
      <rect width="180" height="380" rx="30" class="panel" />
      <rect x="64" y="14" width="52" height="8" rx="4" class="ln" />
      <rect x="18" y="44" width="144" height="110" rx="18" :fill="`url(#g-${id})`" />
      <g v-for="i in 4" :key="i">
        <rect x="18" :y="150 + i * 46" width="144" height="36" rx="10" class="soft" />
        <circle cx="38" :cy="168 + i * 46" r="8" :fill="i === 2 ? '#22d3ee' : '#6366f1'" />
      </g>
    </g>
  </svg>
</template>

<style scoped>
.art {
  width: 100%;
  height: 100%;
  color: var(--ink);
}
.bg {
  fill: var(--paper-2);
}
.panel {
  fill: var(--paper);
  stroke: var(--line-2);
}
.soft {
  fill: var(--paper-3);
}
.ln {
  fill: var(--ink-3);
  opacity: 0.5;
}
</style>
