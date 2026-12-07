<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Voitures</ion-title>
        <ion-buttons slot="end">
          <ion-button router-link="/mes-locations">
            <ion-icon slot="icon-only" :icon="listOutline" />
          </ion-button>
          <ion-button @click="deconnexion">
            <ion-icon slot="icon-only" :icon="logOutOutline" />
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div v-if="chargement" class="ion-text-center">
        <ion-spinner />
      </div>

      <p v-else-if="voitures.length === 0" class="ion-text-center">Aucune voiture.</p>

      <ion-card
        v-for="v in voitures"
        :key="v.id"
        button
        :router-link="`/voiture/${v.id}`"
      >
        <img v-if="v.image" :src="v.image" :alt="`${v.marque} ${v.modele}`" />
        <ion-card-header>
          <ion-card-title>{{ v.marque }} {{ v.modele }}</ion-card-title>
          <ion-card-subtitle>{{ v.prixParJour }} Ar / jour</ion-card-subtitle>
        </ion-card-header>
        <ion-card-content>
          <ion-badge :color="v.disponible ? 'success' : 'medium'">
            {{ v.disponible ? 'Disponible' : 'Indisponible' }}
          </ion-badge>
        </ion-card-content>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton,
  IonIcon, IonSpinner, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle,
  IonCardContent, IonBadge, toastController, onIonViewWillEnter,
} from '@ionic/vue'
import { logOutOutline, listOutline } from 'ionicons/icons'
import { collection, getDocs } from 'firebase/firestore'
import { signOut } from 'firebase/auth'
import { auth, db } from '@/firebase'
import type { Voiture } from '@/types'

const router = useRouter()
const voitures = ref<Voiture[]>([])
const chargement = ref(true)

// Ionic garde les pages en mémoire : onIonViewWillEnter recharge la liste à chaque retour
// (par exemple après une réservation, pour afficher « Indisponible »)
onIonViewWillEnter(async () => {
  chargement.value = true
  try {
    const snapshot = await getDocs(collection(db, 'cars'))
    voitures.value = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Voiture)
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

async function deconnexion() {
  await signOut(auth)
  router.replace('/login')
}
</script>