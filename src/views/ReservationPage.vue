<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button :default-href="`/voiture/${id}`" />
        </ion-buttons>
        <ion-title>Réserver</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div v-if="chargement" class="ion-text-center">
        <ion-spinner />
      </div>

      <p v-else-if="!voiture" class="ion-text-center">Voiture introuvable.</p>

      <p v-else-if="!voiture.disponible" class="ion-text-center">
        Cette voiture n'est plus disponible.
      </p>

      <template v-else>
        <h2>{{ voiture.marque }} {{ voiture.modele }}</h2>
        <p>{{ voiture.prixParJour }} Ar / jour</p>

        <h3>Date de début</h3>
        <ion-datetime v-model="dateDebut" :min="aujourdhui" presentation="date" />

        <h3>Date de fin</h3>
        <ion-datetime v-model="dateFin" :min="dateDebut" presentation="date" />

        <p v-if="total > 0" class="ion-text-center">
          <strong>{{ nbJours }} jour(s) — total : {{ total }} Ar</strong>
        </p>

        <ion-button expand="block" class="ion-margin-top" :disabled="envoi" @click="confirmer">
          Confirmer la réservation
        </ion-button>
      </template>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
  IonSpinner, IonDatetime, IonButton, toastController,
} from '@ionic/vue'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '@/firebase'
import type { Voiture } from '@/types'
import { reserver } from '@/services/reservations'
import { notifierReservation } from '@/services/notifications'

const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const voiture = ref<Voiture | null>(null)
const chargement = ref(true)
const envoi = ref(false)

const aujourdhui = new Date().toISOString()
const dateDebut = ref(aujourdhui)
const dateFin = ref(aujourdhui)

// Nombre de jours (au moins 1 si les dates sont valides)
const nbJours = computed(() => {
  const ms = new Date(dateFin.value).getTime() - new Date(dateDebut.value).getTime()
  return ms > 0 ? Math.ceil(ms / 86400000) : 0
})
const total = computed(() => (voiture.value ? nbJours.value * voiture.value.prixParJour : 0))

async function message(texte: string) {
  const toast = await toastController.create({ message: texte, duration: 2500 })
  await toast.present()
}

onMounted(async () => {
  try {
    const snap = await getDoc(doc(db, 'cars', id))
    if (snap.exists()) {
      voiture.value = { id: snap.id, ...snap.data() } as Voiture
    }
  } catch (e: any) {
    await message(e.code ?? 'Erreur de chargement')
  } finally {
    chargement.value = false
  }
})

async function confirmer() {
  if (!voiture.value) return
  envoi.value = true
  try {
    await reserver(id, dateDebut.value, dateFin.value)

    // La notification ne marche que sur le téléphone : une erreur ici ne doit pas bloquer
    try {
      await notifierReservation(`${voiture.value.marque} ${voiture.value.modele}`)
    } catch {
      /* navigateur : pas de notification locale */
    }

    await message('Réservation confirmée !')
    router.replace('/mes-locations')
  } catch (e: any) {
    await message(e.message ?? e.code ?? 'Erreur de réservation')
  } finally {
    envoi.value = false
  }
}
</script>
