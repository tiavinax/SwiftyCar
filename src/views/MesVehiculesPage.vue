<template>
  <ion-page>
    <ion-header
      ><ion-toolbar><ion-title>Mes véhicules</ion-title></ion-toolbar></ion-header
    >
    <ion-content class="ion-padding">
      <ion-button router-link="/vehicule/nouveau">Ajouter un véhicule</ion-button>
      <p v-if="erreur" role="alert">{{ erreur }}</p>
      <p v-if="busy">Chargement…</p>
      <p v-else-if="!items.length">Aucun véhicule enregistré.</p>
      <ion-card v-for="vehicle in items" :key="vehicle.id">
        <img :src="vehicle.photoData" :alt="`${vehicle.marque} ${vehicle.modele}`" />
        <ion-card-header
          ><ion-card-title>{{ vehicle.marque }} {{ vehicle.modele }}</ion-card-title
          ><ion-card-subtitle>{{ vehicle.type }} · {{ vehicle.places }} places</ion-card-subtitle></ion-card-header
        >
      </ion-card>
      <ion-button fill="clear" router-link="/demandes">Demandes ouvertes</ion-button>
    </ion-content>
  </ion-page>
</template>
<script setup lang="ts">
import { onMounted, ref } from 'vue';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
} from '@ionic/vue';
import { mesVehicules } from '@/services/vehicules';
import type { Vehicule } from '@/types';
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
