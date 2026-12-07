<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home" />
        </ion-buttons>
        <ion-title>{{ voiture ? `${voiture.marque} ${voiture.modele}` : 'Voiture' }}</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div v-if="chargement" class="ion-text-center">
        <ion-spinner />
      </div>

      <p v-else-if="!voiture" class="ion-text-center">Voiture introuvable.</p>

      <template v-else>
        <img v-if="voiture.image" :src="voiture.image" :alt="`${voiture.marque} ${voiture.modele}`" />
        <h2>{{ voiture.marque }} {{ voiture.modele }}</h2>
        <p>{{ voiture.prixParJour }} Ar / jour</p>
        <ion-badge :color="voiture.disponible ? 'success' : 'medium'">
          {{ voiture.disponible ? 'Disponible' : 'Indisponible' }}
        </ion-badge>

        <div v-if="voiture.disponible" class="ion-margin-top">
          <ion-input v-model="dateDebut" type="date" label="Début" label-placement="stacked" fill="outline" />
          <ion-input v-model="dateFin" type="date" label="Fin" label-placement="stacked" fill="outline"
            class="ion-margin-top" />
          <p v-if="nbJours > 0">Total : {{ nbJours }} jour(s), soit {{ total }} Ar</p>
          <ion-button expand="block" :disabled="reservationEnCours" @click="reserverVoiture">
            Réserver
          </ion-button>
        </div>
        <p v-else class="ion-margin-top">Cette voiture n'est pas disponible.</p>
      </template>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonBackButton, IonSpinner, IonBadge, IonInput, IonButton, toastController,
} from '@ionic/vue'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '@/firebase'
import { reserver } from '@/services/reservations'
import { notifierReservation } from '@/services/notifications'
import type { Voiture } from '@/types'

const route = useRoute()
const router = useRouter()
const voiture = ref<Voiture | null>(null)
const chargement = ref(true)
const dateDebut = ref('')
const dateFin = ref('')
const reservationEnCours = ref(false)

const nbJours = computed(() => {
  if (!dateDebut.value || !dateFin.value) return 0
  const ms = new Date(dateFin.value).getTime() - new Date(dateDebut.value).getTime()
  return ms >= 0 ? Math.round(ms / 86400000) + 1 : 0
})
const total = computed(() => nbJours.value * (voiture.value?.prixParJour ?? 0))

onMounted(async () => {
  try {
    const id = route.params.id as string
    const snap = await getDoc(doc(db, 'cars', id))
    if (snap.exists()) {
      voiture.value = { id: snap.id, ...snap.data() } as Voiture
    }
  } finally {
    chargement.value = false
  }
})

async function afficher(texte: string) {
  const toast = await toastController.create({ message: texte, duration: 2500 })
  await toast.present()
}

async function reserverVoiture() {
  if (!voiture.value) return

  const aujourdhui = new Date().toISOString().slice(0, 10)
  if (!dateDebut.value || !dateFin.value) return afficher('Choisis les deux dates.')
  if (dateDebut.value < aujourdhui) return afficher('La date de début est passée.')
  if (dateFin.value < dateDebut.value) return afficher('La date de fin est avant le début.')

  reservationEnCours.value = true
  try {
    await reserver(voiture.value.id, dateDebut.value, dateFin.value)
    await notifierReservation(`${voiture.value.marque} ${voiture.value.modele}`)
    await afficher('Réservation confirmée !')
    router.replace('/mes-locations')
  } catch (e: any) {
    await afficher(e.message ?? 'Erreur de réservation')
  } finally {
    reservationEnCours.value = false
  }
}
</script>