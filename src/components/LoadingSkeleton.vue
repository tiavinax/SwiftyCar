<template>
  <div class="skeleton-stack" aria-label="Chargement" role="status">
    <ion-card v-for="item in count" :key="item">
      <ion-card-header>
        <ion-skeleton-text animated style="width: 58%; height: 18px" />
        <ion-skeleton-text animated style="width: 40%; height: 12px" />
      </ion-card-header>
      <ion-card-content>
        <ion-skeleton-text animated style="width: 92%; height: 14px" />
        <ion-skeleton-text animated style="width: 76%; height: 14px" />
      </ion-card-content>
    </ion-card>
  </div>
</template>

<script setup lang="ts">
import { IonCard, IonCardContent, IonCardHeader, IonSkeletonText } from '@ionic/vue';
withDefaults(defineProps<{ count?: number }>(), { count: 2 });
</script>

<style scoped>
.skeleton-stack {
  display: grid;
  gap: var(--space-3);
}

ion-skeleton-text {
  border-radius: var(--radius-badge);
}
</style>
