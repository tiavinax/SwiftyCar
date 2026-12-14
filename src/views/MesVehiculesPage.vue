<template>
  <ion-page>
    <ion-header><ion-toolbar><ion-title>Véhicules</ion-title></ion-toolbar></ion-header>
    <ion-content>
      <main class="page-content safe-bottom">
        <PageHeader eyebrow="Espace loueur" title="Mes véhicules" subtitle="Ajoutez vos véhicules pour répondre aux demandes." />
        <ion-button class="button-secondary" router-link="/vehicule/nouveau">Ajouter un véhicule</ion-button>
        <AppToast :message="erreur" color="danger" @dismiss="erreur = ''" />
        <OfflineNotice />
        <LoadingSkeleton v-if="busy" />
        <EmptyState v-else-if="!items.length" title="Aucun véhicule enregistré" description="Ajoutez votre premier véhicule pour pouvoir envoyer des devis." />
        <div v-else class="list-stack vehicle-list">
          <VehicleCard v-for="vehicle in items" :key="vehicle.id" :vehicle="vehicle" />
        </div>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/vue';
import { mesVehicules } from '@/services/vehicules';
import type { Vehicule } from '@/types';
import AppToast from '@/components/AppToast.vue';
import EmptyState from '@/components/EmptyState.vue';
import LoadingSkeleton from '@/components/LoadingSkeleton.vue';
import OfflineNotice from '@/components/OfflineNotice.vue';
import PageHeader from '@/components/PageHeader.vue';
import VehicleCard from '@/components/VehicleCard.vue';

const items = ref<Vehicule[]>([]);
const busy = ref(true);
const erreur = ref('');

onMounted(async () => {
  try {
    items.value = await mesVehicules();
  } catch {
    erreur.value = 'Impossible de charger les véhicules. Vérifiez votre connexion.';
  } finally {
    busy.value = false;
  }
});
</script>

<style scoped>
.vehicle-list {
  margin-top: var(--space-4);
}
</style>
