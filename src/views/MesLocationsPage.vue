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

      <div v-else-if="reservations.length === 0" class="ion-text-center ion-padding">
        Aucune réservation pour le moment.
        <ion-button router-link="/home" class="ion-margin-top">Explorer les voitures</ion-button>
      </div>

      <ion-list v-else>
        <ion-item v-for="r in reservations" :key="r.id">
          <ion-label>
            <h2>{{ r.carNom }}</h2>
            <p>Du {{ r.dateDebut }} au {{ r.dateFin }}</p>
          </ion-label>
          <ion-badge slot="end" :color="r.statut === 'annulee' ? 'danger' : 'success'">
            {{ r.statut === 'annulee' ? 'Annulée' : 'Confirmée' }}
          </ion-badge>
        </ion-item>
      </ion-list>
    </ion-content>
    <ion-tab-bar slot="bottom">
      <ion-tab-button tab="voitures" href="/home">
        <ion-icon :icon="carOutline" />
        <ion-label>Voitures</ion-label>
      </ion-tab-button>
      <ion-tab-button tab="mes-locations" href="/mes-locations" selected>
        <ion-icon :icon="listOutline" />
        <ion-label>Mes locations</ion-label>
      </ion-tab-button>
    </ion-tab-bar>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
  IonSpinner, IonList, IonItem, IonLabel, IonBadge, IonButton, IonIcon,
  IonTabBar, IonTabButton, toastController, onIonViewWillEnter,
} from '@ionic/vue'
import { carOutline, listOutline } from 'ionicons/icons'
import { mesReservations } from '@/services/reservations'
import type { Reservation } from '@/types'

const reservations = ref<Reservation[]>([])
const chargement = ref(true)

// Ionic garde les pages en mémoire : onIonViewWillEnter recharge à chaque retour sur la page
onIonViewWillEnter(async () => {
  chargement.value = true
  try {
    reservations.value = await mesReservations()
  } catch {
    const toast = await toastController.create({
      message: 'Impossible de charger vos locations. Vérifiez votre connexion et réessayez.',
      duration: 3000,
    })
    await toast.present()
  } finally {
    chargement.value = false
  }
})
</script>
