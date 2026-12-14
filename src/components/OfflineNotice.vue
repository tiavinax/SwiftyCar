<template>
  <div v-if="!online" class="offline-notice" role="status">
    <ion-icon :icon="cloudOfflineOutline" aria-hidden="true" />
    <span>Hors connexion · certaines données peuvent être anciennes et les actions indisponibles</span>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { IonIcon } from '@ionic/vue';
import { cloudOfflineOutline } from 'ionicons/icons';
const online = ref(typeof navigator === 'undefined' ? true : navigator.onLine);
const update = () => (online.value = navigator.onLine);
onMounted(() => {
  window.addEventListener('online', update);
  window.addEventListener('offline', update);
});
onUnmounted(() => {
  window.removeEventListener('online', update);
  window.removeEventListener('offline', update);
});
</script>

<style scoped>
.offline-notice {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin: var(--space-3) 0;
  padding: var(--space-3);
  border-radius: var(--radius-field);
  background: var(--swifty-warning-soft);
  color: var(--swifty-warning);
  font-size: 12px;
}

ion-icon {
  flex: 0 0 auto;
  font-size: 18px;
}
</style>
