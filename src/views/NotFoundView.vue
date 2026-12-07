<template>
  <section class="nf">
    <div class="wrap">
      <p class="eyebrow" v-reveal="{ now: true }">404</p>
      <h1 class="display-xl"><span v-split.now>This page took</span> <span v-split.now="{ delay: 0.1 }" class="grad-text">a different route.</span></h1>
      <RouterLink to="/" class="btn btn--primary" v-reveal="{ now: true, delay: 0.4 }">Back home</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.nf {
  min-height: 90vh;
  display: flex;
  align-items: center;
  padding: 160px 0 80px;
}
.wrap {
  display: grid;
  gap: 32px;
  justify-items: start;
}
h1 span {
  display: block;
}
</style>
