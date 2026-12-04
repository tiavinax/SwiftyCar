<template>
    <ion-page>
        <ion-header>
            <ion-toolbar>
                <ion-buttons slot="start">
                    <ion-back-button default-href="/login" />
                </ion-buttons>
                <ion-title>Créer un compte</ion-title>
            </ion-toolbar>
        </ion-header>

        <ion-content class="ion-padding">
            <ion-input v-model="email" type="email" label="Email" label-placement="floating" fill="outline" />
            <ion-input v-model="motDePasse" type="password" label="Mot de passe (6 caractères minimum)"
                label-placement="floating" fill="outline" class="ion-margin-top">
                <ion-input-password-toggle slot="end" />
            </ion-input>

            <ion-button expand="block" class="ion-margin-top" :disabled="chargement" @click="inscrire">
                S'inscrire
            </ion-button>
        </ion-content>
    </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonBackButton, IonInput, IonInputPasswordToggle, IonButton, toastController,
} from '@ionic/vue'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '@/firebase'

const router = useRouter()
const email = ref('')
const motDePasse = ref('')
const chargement = ref(false)

const messages: Record<string, string> = {
    'auth/email-already-in-use': 'Cet e-mail est déjà utilisé.',
    'auth/invalid-email': 'E-mail invalide.',
    'auth/weak-password': 'Mot de passe trop faible (6 caractères minimum).',
    'auth/network-request-failed': 'Connexion impossible : vérifie ta connexion Internet.',
}

async function afficher(texte: string) {
    const toast = await toastController.create({ message: texte, duration: 2500 })
    await toast.present()
}

async function inscrire() {
    if (!email.value || !motDePasse.value) {
        return afficher('Remplis tous les champs.')
    }

    chargement.value = true
    try {
        // Firebase connecte automatiquement l'utilisateur après la création du compte
        await createUserWithEmailAndPassword(auth, email.value, motDePasse.value)
        router.replace('/home')
    } catch (e: any) {
        await afficher(messages[e.code] ?? e.code ?? 'Erreur inconnue')
    } finally {
        chargement.value = false
    }
}
</script>