<template>
  <ion-page>
    <ion-header><ion-toolbar><ion-title>Mes devis</ion-title></ion-toolbar></ion-header>
    <ion-content>
      <main class="page-content safe-bottom">
        <PageHeader eyebrow="Espace loueur" title="Mes devis" subtitle="Suivez vos offres et les réponses des clients." />
        <OfflineNotice />
        <AppToast :message="erreur" @dismiss="erreur = ''" />
        <LoadingSkeleton v-if="loading" />
        <EmptyState
          v-else-if="!items.length"
          title="Pas encore de devis"
          description="Les devis que vous envoyez aux clients apparaîtront ici."
        />
        <div v-else class="list-stack">
          <QuoteCard v-for="item in items" :key="item.id" :quote="item">
            <p class="request-reference">Trajet demandé · {{ item.demandeId.slice(0, 8) }}</p>
          </QuoteCard>
        </div>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/vue';
import { mesDevis } from '@/services/marketplace';
import type { Devis } from '@/types';
import AppToast from '@/components/AppToast.vue';
import EmptyState from '@/components/EmptyState.vue';
import LoadingSkeleton from '@/components/LoadingSkeleton.vue';
import PageHeader from '@/components/PageHeader.vue';
import QuoteCard from '@/components/QuoteCard.vue';
import OfflineNotice from '@/components/OfflineNotice.vue';

const items = ref<Devis[]>([]);
const loading = ref(true);
const erreur = ref('');

onMounted(async () => {
  try {
    items.value = await mesDevis();
  } catch {
    erreur.value = 'Chargement impossible. Vérifiez votre connexion puis réessayez.';
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.request-reference {
  margin: var(--space-3) 0 0;
  font-size: 12px;
}
</style>
