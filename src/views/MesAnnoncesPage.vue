<template>
  <ion-page>
    <ion-header><ion-toolbar><ion-title>Mes annonces</ion-title></ion-toolbar></ion-header>
    <ion-content>
      <main class="page-content safe-bottom">
        <PageHeader eyebrow="Espace loueur" title="Mes annonces" subtitle="Présentez vos offres aux voyageurs." />
        <section class="form-panel proposal-panel">
          <h2>Proposer une annonce</h2>
          <p>Après validation, elle sera visible par les clients.</p>
          <form @submit.prevent="creer">
            <ion-input v-model="titre" label="Titre" label-placement="stacked" fill="outline" required />
            <ion-textarea v-model="description" label="Description" label-placement="stacked" fill="outline" required />
            <div class="form-row">
              <ion-input v-model="ville" label="Ville" label-placement="stacked" fill="outline" required />
              <ion-input v-model.number="prix" type="number" min="1" label="Prix par jour (Ar)" label-placement="stacked" fill="outline" required />
            </div>
            <p v-if="erreur" class="error-message" role="alert">{{ erreur }}</p>
            <ion-button class="button-secondary" type="submit" :disabled="busy">{{ busy ? 'Envoi…' : 'Soumettre à modération' }}</ion-button>
          </form>
        </section>
        <div class="section-heading"><h2>Historique</h2></div>
        <LoadingSkeleton v-if="loading" />
        <EmptyState v-else-if="!items.length" title="Aucune annonce proposée" description="Votre première annonce aidera les clients à découvrir vos offres." />
        <div v-else class="list-stack">
          <AnnouncementCard v-for="item in items" :key="item.id" :announcement="item" />
        </div>
        <OfflineNotice />
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonInput,
  IonPage,
  IonTextarea,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import { mesAnnonces, publierAnnonce, type AnnonceEntreprise } from '@/services/suite';
import AnnouncementCard from '@/components/AnnouncementCard.vue';
import EmptyState from '@/components/EmptyState.vue';
import LoadingSkeleton from '@/components/LoadingSkeleton.vue';
import OfflineNotice from '@/components/OfflineNotice.vue';
import PageHeader from '@/components/PageHeader.vue';

const titre = ref('');
const description = ref('');
const ville = ref('');
const prix = ref(0);
const erreur = ref('');
const busy = ref(false);
const loading = ref(true);
const items = ref<AnnonceEntreprise[]>([]);

async function charger() {
  items.value = await mesAnnonces();
}

onMounted(async () => {
  try {
    await charger();
  } catch (error) {
    erreur.value = error instanceof Error ? error.message : 'Chargement impossible.';
  } finally {
    loading.value = false;
  }
});

async function creer() {
  busy.value = true;
  erreur.value = '';
  try {
    await publierAnnonce({
      titre: titre.value.trim(),
      description: description.value.trim(),
      ville: ville.value.trim(),
      prixParJour: prix.value,
    });
    titre.value = '';
    description.value = '';
    ville.value = '';
    prix.value = 0;
    await charger();
  } catch (error) {
    erreur.value = error instanceof Error ? error.message : 'Envoi impossible.';
  } finally {
    busy.value = false;
  }
}
</script>

<style scoped>
.proposal-panel {
  margin-bottom: var(--space-8);
}

.proposal-panel h2,
.section-heading h2 {
  margin: 0;
  font-size: 16px;
}

.proposal-panel > p {
  margin: var(--space-2) 0 var(--space-4);
  font-size: 14px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
}

.section-heading {
  margin-bottom: var(--space-3);
}

@media (max-width: 380px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
