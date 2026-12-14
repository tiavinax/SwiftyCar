<template>
  <ion-page>
    <ion-header><ion-toolbar><ion-title>Mon entreprise</ion-title></ion-toolbar></ion-header>
    <ion-content>
      <main class="page-content safe-bottom">
        <PageHeader eyebrow="Espace loueur" title="Mon entreprise" subtitle="Le statut de validation détermine l’accès aux demandes." />
        <section class="status-panel">
          <div class="status-icon" aria-hidden="true"><ion-icon :icon="statusIcon" /></div>
          <StatusBadge :status="status" />
          <h2>{{ titre }}</h2>
          <p>{{ message }}</p>
          <div v-if="status === 'approved'" class="status-actions">
            <ion-button class="button-secondary" router-link="/demandes">Voir les demandes</ion-button>
            <ion-button fill="outline" router-link="/vehicule/nouveau">Ajouter un véhicule</ion-button>
          </div>
          <p v-else-if="status === 'rejected'" class="support-hint">Vous pouvez contacter notre équipe pour connaître les prochaines étapes.</p>
        </section>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { IonButton, IonContent, IonHeader, IonIcon, IonPage, IonTitle, IonToolbar } from '@ionic/vue';
import { checkmarkCircleOutline, timeOutline, warningOutline } from 'ionicons/icons';
import { statutEntreprise } from '@/services/suite';
import PageHeader from '@/components/PageHeader.vue';
import StatusBadge from '@/components/StatusBadge.vue';

const status = ref('pending');
const statusIcon = computed(() => status.value === 'approved' ? checkmarkCircleOutline : status.value === 'rejected' ? warningOutline : timeOutline);
const titre = computed(() => status.value === 'approved' ? 'Vous pouvez recevoir des demandes' : status.value === 'rejected' ? 'La validation n’a pas abouti' : 'Votre compte est en vérification');
const message = computed(() => status.value === 'approved'
  ? 'Votre entreprise est validée. Consultez les demandes et envoyez des devis aux clients.'
  : status.value === 'rejected'
    ? 'Votre profil doit être complété avant de pouvoir répondre aux demandes.'
    : 'Notre équipe vérifie les informations de votre entreprise. Les demandes seront accessibles après validation.');

onMounted(async () => {
  status.value = await statutEntreprise();
});
</script>

<style scoped>
.status-panel {
  display: grid;
  justify-items: center;
  padding: var(--space-8) var(--space-6);
  border-radius: var(--radius-panel);
  background: var(--swifty-surface);
  box-shadow: var(--shadow-card);
  text-align: center;
}

.status-icon {
  display: grid;
  width: 72px;
  height: 72px;
  place-items: center;
  margin-bottom: var(--space-4);
  border-radius: var(--radius-round);
  background: var(--swifty-info-soft);
  color: var(--swifty-navy);
  font-size: 32px;
}

h2 {
  margin: var(--space-4) 0 0;
  font-size: 22px;
}

.status-panel > p {
  max-width: 400px;
  margin-bottom: 0;
  font-size: 14px;
}

.status-actions {
  display: grid;
  width: 100%;
  gap: var(--space-2);
  margin-top: var(--space-4);
}

.support-hint {
  color: var(--swifty-muted);
}
</style>
