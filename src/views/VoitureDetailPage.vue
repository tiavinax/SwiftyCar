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
      </template>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonBackButton, IonSpinner, IonBadge,
} from '@ionic/vue'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '@/firebase'
import type { Voiture } from '@/types'

const route = useRoute()
const voiture = ref<Voiture | null>(null)
const chargement = ref(true)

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
</script>