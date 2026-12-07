<script setup>
defineProps({
  eyebrow: String,
  title: String,
  highlight: String,
  text: String,
  as: { type: String, default: 'h2' },
  size: { type: String, default: 'display-l' },
})
</script>

<template>
  <div class="head">
    <p class="eyebrow" v-reveal>{{ eyebrow }}</p>
    <component :is="as" :class="size" class="title">
      <span v-split class="line">{{ title }}</span>
      <span v-if="highlight" v-split="{ delay: 0.12 }" class="line grad-text">{{ highlight }}</span>
    </component>
    <p v-if="text" class="lead" v-reveal="{ delay: 0.2 }">{{ text }}</p>
    <slot />
  </div>
</template>

<style scoped>
.head {
  display: grid;
  gap: 26px;
}
.title {
  max-width: 16ch;
}
.line {
  display: block;
}
</style>
