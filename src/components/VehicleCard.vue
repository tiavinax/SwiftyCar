<template>
  <ion-card class="vehicle-card">
    <img v-if="vehicle.photoData" :src="vehicle.photoData" :alt="`Photo de ${vehicle.marque} ${vehicle.modele}`" />
    <ion-card-header>
      <ion-card-title>{{ vehicle.marque }} {{ vehicle.modele }}</ion-card-title>
      <ion-card-subtitle>{{ vehicle.type }} · {{ vehicle.places }} places</ion-card-subtitle>
    </ion-card-header>
    <ion-card-content><slot /></ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle } from '@ionic/vue';
import type { Vehicule } from '@/types';
defineProps<{ vehicle: Vehicule }>();
</script>

<style scoped>
img {
  display: block;
  width: 100%;
  height: 176px;
  object-fit: cover;
}
</style>
