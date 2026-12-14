<template>
  <ion-card>
    <ion-card-header>
      <div class="announcement-head">
        <ion-card-title>{{ announcement.titre }}</ion-card-title>
        <StatusBadge v-if="announcement.status" :status="announcement.status" />
      </div>
      <ion-card-subtitle>{{ announcement.ville }}</ion-card-subtitle>
    </ion-card-header>
    <ion-card-content>
      <p>{{ announcement.description }}</p>
      <strong>{{ announcement.prixParJour.toLocaleString('fr-FR') }} Ar <small>/ jour</small></strong>
      <slot />
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle } from '@ionic/vue';
import StatusBadge from '@/components/StatusBadge.vue';
defineProps<{ announcement: { titre: string; ville: string; description: string; prixParJour: number; status?: string } }>();
</script>

<style scoped>
.announcement-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-2);
}

strong {
  display: block;
  color: var(--swifty-navy);
  font-size: 22px;
}

small {
  color: var(--swifty-muted);
  font-size: 12px;
  font-weight: 500;
}
</style>
