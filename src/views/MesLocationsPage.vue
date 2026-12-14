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
      <main class="page-content safe-bottom">
        <PageHeader eyebrow="Mon activité" title="Mes locations" subtitle="Retrouvez le suivi de vos trajets confirmés." />
        <OfflineNotice />
        <LoadingSkeleton v-if="chargement" />
        <EmptyState v-else-if="reservations.length === 0" title="Aucune location pour le moment" description="Les trajets confirmés apparaîtront ici.">
          <ion-button class="button-secondary" router-link="/annonces">Découvrir les annonces</ion-button>
        </EmptyState>
        <ion-list v-else class="reservation-list">
          <ion-item v-for="reservation in reservations" :key="reservation.id">
            <ion-label>
              <h2>{{ reservation.carNom }}</h2>
              <p>Du {{ reservation.dateDebut }} au {{ reservation.dateFin }}</p>
            </ion-label>
            <StatusBadge slot="end" :status="reservation.statut === 'annulee' ? 'cancelled' : 'accepted'" />
          </ion-item>
        </ion-list>
        <AppToast :message="erreur" color="danger" @dismiss="erreur = ''" />
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
  IonList, IonItem, IonLabel, IonButton, onIonViewWillEnter,
} from '@ionic/vue'
import { mesReservations } from '@/services/reservations'
import type { Reservation } from '@/types'
import AppToast from '@/components/AppToast.vue'
import EmptyState from '@/components/EmptyState.vue'
import LoadingSkeleton from '@/components/LoadingSkeleton.vue'
import OfflineNotice from '@/components/OfflineNotice.vue'
import PageHeader from '@/components/PageHeader.vue'
import StatusBadge from '@/components/StatusBadge.vue'

const reservations = ref<Reservation[]>([])
const chargement = ref(true)
const erreur = ref('')

// Ionic garde les pages en mémoire : onIonViewWillEnter recharge à chaque retour sur la page
onIonViewWillEnter(async () => {
  chargement.value = true
  erreur.value = ''
  try {
    reservations.value = await mesReservations()
  } catch {
    erreur.value = 'Impossible de charger vos locations. Vérifiez votre connexion et réessayez.'
  } finally {
    chargement.value = false
  }
})
</script>
