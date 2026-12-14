<template>
  <section class="empty-state" role="status">
    <svg class="illustration" viewBox="0 0 128 96" fill="none" aria-hidden="true">
      <path d="M22 65h84a7 7 0 0 1 7 7v3H15v-3a7 7 0 0 1 7-7Z" fill="var(--swifty-info-soft)" />
      <path d="m29 62 8-19a8 8 0 0 1 7-5h37a8 8 0 0 1 7 5l9 19" fill="white" stroke="var(--swifty-navy)" stroke-width="3" stroke-linejoin="round" />
      <path d="M40 44h44l7 16H33l7-16Z" fill="var(--swifty-info-soft)" />
      <path d="M19 62h90v12H19z" fill="var(--swifty-amber)" />
      <circle cx="38" cy="73" r="8" fill="var(--swifty-navy)" />
      <circle cx="90" cy="73" r="8" fill="var(--swifty-navy)" />
      <path d="M103 18h8m-4-4v8" stroke="var(--swifty-amber)" stroke-width="3" stroke-linecap="round" />
      <circle cx="22" cy="27" r="4" fill="var(--swifty-amber)" />
    </svg>
    <h2>{{ title }}</h2>
    <p>{{ description }}</p>
    <slot />
  </section>
</template>

<script setup lang="ts">
defineProps<{ title: string; description: string }>();
</script>

<style scoped>
.empty-state {
  display: grid;
  justify-items: center;
  padding: var(--space-8) var(--space-4);
  text-align: center;
}

.illustration {
  width: 128px;
  height: 96px;
  margin-bottom: var(--space-4);
}

h2 {
  margin: 0;
  font-size: 16px;
}

p {
  max-width: 320px;
  margin: var(--space-2) 0 0;
  font-size: 14px;
}
</style>
