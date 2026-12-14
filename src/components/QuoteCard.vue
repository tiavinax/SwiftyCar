<template>
  <ion-card class="quote-card">
    <img v-if="quote.photoData" class="quote-photo" :src="quote.photoData" alt="Véhicule proposé" />
    <ion-card-header>
      <div class="quote-topline">
        <div>
          <ion-card-title>{{ quote.entrepriseNom }}</ion-card-title>
          <ion-card-subtitle>{{ quote.vehiculeNom }}</ion-card-subtitle>
        </div>
        <StatusBadge :status="quote.status" />
      </div>
      <p class="price">{{ quote.prixTotal.toLocaleString('fr-FR') }} <span>Ar</span></p>
    </ion-card-header>
    <ion-card-content>
      <div class="quote-details">
        <span>{{ quote.chauffeur ? 'Avec chauffeur' : 'Sans chauffeur' }}</span>
        <span>{{ quote.carburant }}</span>
        <span>{{ quote.kilometrage.toLocaleString('fr-FR') }} km</span>
        <span v-if="quote.caution">Caution · {{ quote.caution.toLocaleString('fr-FR') }} Ar</span>
      </div>
      <p v-if="quote.conditions" class="conditions">{{ quote.conditions }}</p>
      <slot />
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle } from '@ionic/vue';
import StatusBadge from '@/components/StatusBadge.vue';
import type { Devis } from '@/types';
defineProps<{ quote: Devis }>();
</script>

<style scoped>
.quote-photo {
  display: block;
  width: 100%;
  height: 176px;
  object-fit: cover;
}

.quote-topline {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-2);
}

.price {
  margin: var(--space-4) 0 0;
  color: var(--swifty-navy);
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.04em;
}

.price span {
  color: var(--swifty-muted);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0;
}

.quote-details {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.quote-details span {
  border-radius: var(--radius-badge);
  background: var(--swifty-page);
  padding: var(--space-2) var(--space-3);
  color: var(--swifty-muted);
  font-size: 12px;
}

.conditions {
  margin: var(--space-3) 0 0;
  font-size: 14px;
}
</style>
