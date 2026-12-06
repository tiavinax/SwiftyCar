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

    <ion-content class="ion-padding">
      <div v-if="chargement" class="ion-text-center">
        <ion-spinner />
      </div>

      <p v-else-if="reservations.length === 0" class="ion-text-center">Aucune réservation.</p>

      <ion-card v-for="r in reservations" :key="r.id">
        <ion-card-header>
          <ion-card-title>{{ nomVoiture(r.carId) }}</ion-card-title>
          <ion-card-subtitle>
            Du {{ formater(r.dateDebut) }} au {{ formater(r.dateFin) }}
          </ion-card-subtitle>
        </ion-card-header>
        <ion-card-content>
          <ion-badge :color="r.statut === 'confirmee' ? 'success' : 'medium'">
            {{ r.statut === 'confirmee' ? 'Confirmée' : 'Annulée' }}
          </ion-badge>
        </ion-card-content>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
  IonSpinner, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonBadge, toastController,
} from '@ionic/vue'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '@/firebase'
import { mesReservations, type Reservation } from '@/services/reservations'

const reservations = ref<Reservation[]>([])
const noms = ref<Record<string, string>>({}) // carId -> « Marque Modèle »
const chargement = ref(true)

function nomVoiture(carId: string) {
  return noms.value[carId] ?? 'Voiture inconnue'
}

function formater(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR')
}

onMounted(async () => {
  try {
    reservations.value = await mesReservations()

    // Lire le nom de chaque voiture réservée
    for (const r of reservations.value) {
      if (noms.value[r.carId]) continue
      const snap = await getDoc(doc(db, 'cars', r.carId))
      if (snap.exists()) {
        noms.value[r.carId] = `${snap.data().marque} ${snap.data().modele}`
      }
    }
  } catch (e: any) {
    const toast = await toastController.create({
      message: e.code ?? 'Erreur de chargement',
      duration: 2500,
    })
    await toast.present()
  } finally {
    chargement.value = false
  }
})
</script>
