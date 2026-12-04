<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>SwiftyCar</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-input
        v-model="email"
        type="email"
        label="Email"
        label-placement="floating"
        fill="outline"
      />
      <ion-input
        v-model="motDePasse"
        type="password"
        label="Mot de passe"
        label-placement="floating"
        fill="outline"
        class="ion-margin-top"
      />

      <ion-button
        expand="block"
        class="ion-margin-top"
        :disabled="chargement"
        @click="valider(signInWithEmailAndPassword)"
      >
        Se connecter
      </ion-button>
      <ion-button
        expand="block"
        fill="outline"
        :disabled="chargement"
        @click="valider(createUserWithEmailAndPassword)"
      >
        Créer un compte
      </ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonInput, IonButton, toastController,
} from '@ionic/vue'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from 'firebase/auth'
import { auth } from '@/firebase'

const router = useRouter()
const email = ref('')
const motDePasse = ref('')
const chargement = ref(false)

async function message(texte: string) {
  const toast = await toastController.create({ message: texte, duration: 2500 })
  await toast.present()
}

// Les deux fonctions Firebase ont la même forme : (auth, email, motDePasse)
async function valider(action: typeof signInWithEmailAndPassword) {
  chargement.value = true
  try {
    await action(auth, email.value, motDePasse.value)
    router.replace('/home')
  } catch (e: any) {
    await message(e.code ?? 'Erreur inconnue')
  } finally {
    chargement.value = false
  }
}
</script>