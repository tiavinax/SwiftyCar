<template>
  <ion-card>
    <ion-card-header>
      <div class="card-topline">
        <ion-card-title>{{ request.depart }} <span aria-hidden="true">→</span> {{ request.destination }}</ion-card-title>
        <StatusBadge :status="request.status" />
      </div>
      <ion-card-subtitle>{{ request.dateDebut }} au {{ request.dateFin }} · {{ request.personnes }} personnes</ion-card-subtitle>
    </ion-card-header>
    <ion-card-content>
      <div class="request-meta">
        <span>{{ request.typeVoiture }}</span>
        <span>{{ request.chauffeur ? 'Avec chauffeur' : 'Sans chauffeur' }}</span>
        <span v-if="request.budget">Budget · {{ request.budget.toLocaleString('fr-FR') }} Ar</span>
      </div>
      <slot />
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle } from '@ionic/vue';
import StatusBadge from '@/components/StatusBadge.vue';
import type { Demande } from '@/types';
defineProps<{ request: Demande }>();
</script>

<style scoped>
.card-topline {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-2);
}

ion-card-title {
  min-width: 0;
  font-size: 16px;
  line-height: 1.35;
}

.request-meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
  color: var(--swifty-muted);
  font-size: 12px;
}

.request-meta span {
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-badge);
  background: var(--swifty-page);
}
</style>
