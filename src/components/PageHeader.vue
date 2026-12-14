<template>
  <header class="page-heading">
    <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
    <h1>{{ title }}</h1>
    <p v-if="subtitle" class="page-intro">{{ subtitle }}</p>
    <slot />
  </header>
</template>

<script setup lang="ts">
defineProps<{ title: string; subtitle?: string; eyebrow?: string }>();
</script>

<style scoped>
.page-heading {
  margin: var(--space-2) 0 var(--space-6);
}

h1 {
  margin: 0;
}

.page-intro {
  margin-bottom: 0;
}
</style>
