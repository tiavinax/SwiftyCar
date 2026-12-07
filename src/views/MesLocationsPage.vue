<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home" />
        </ion-buttons>
        <ion-title>Mes locations</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div v-if="chargement" class="ion-text-center ion-padding">
        <ion-spinner />
      </div>

      <p v-else-if="reservations.length === 0" class="ion-text-center ion-padding">
        Aucune réservation.
      </p>

      <ion-list v-else>
        <ion-item v-for="r in reservations" :key="r.id">
          <ion-label>
            <h2>{{ r.carNom }}</h2>
            <p>Du {{ r.dateDebut }} au {{ r.dateFin }}</p>
          </ion-label>
          <ion-badge slot="end" color="success">{{ r.statut }}</ion-badge>
        </ion-item>
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
  IonSpinner, IonList, IonItem, IonLabel, IonBadge, onIonViewWillEnter,
} from '@ionic/vue'
import { mesReservations } from '@/services/reservations'
import type { Reservation } from '@/types'

const reservations = ref<Reservation[]>([])
const chargement = ref(true)

// Ionic garde les pages en mémoire : onIonViewWillEnter recharge à chaque retour sur la page
onIonViewWillEnter(async () => {
  chargement.value = true
  try {
    reservations.value = await mesReservations()
  } finally {
    chargement.value = false
  }
})
</script>