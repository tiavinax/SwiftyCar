<template>
  <ion-page
    ><ion-header
      ><ion-toolbar
        ><ion-title>Votre entreprise</ion-title
        ><ion-buttons slot="end"><ion-button @click="quitter">Déconnexion</ion-button></ion-buttons></ion-toolbar
      ></ion-header
    ><ion-content class="ion-padding"
      ><ion-card
        ><ion-card-header
          ><ion-card-title>{{ titre }}</ion-card-title></ion-card-header
        ><ion-card-content
          ><p>{{ message }}</p>
          <ion-button v-if="status === 'approved'" router-link="/demandes">Voir les demandes ouvertes</ion-button
          ><ion-button v-if="status === 'approved'" router-link="/vehicule/nouveau"
            >Ajouter un véhicule</ion-button
          ></ion-card-content
        ></ion-card
      ></ion-content
    ></ion-page
  >
</template>
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { signOut } from 'firebase/auth';
import { useRouter } from 'vue-router';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
} from '@ionic/vue';
import { auth } from '@/firebase';
import { statutEntreprise } from '@/services/suite';
const router = useRouter(),
  status = ref('pending');
const titre = computed(() =>
  status.value === 'approved'
    ? 'Entreprise validée'
    : status.value === 'rejected'
      ? 'Validation refusée'
      : 'Validation en attente',
);
const message = computed(() =>
  status.value === 'approved'
    ? 'Vous pouvez consulter les demandes et envoyer des devis.'
    : status.value === 'rejected'
      ? 'Votre dossier a été refusé. Contactez l’équipe pour le corriger.'
      : 'Votre profil est en cours de vérification. Les demandes seront accessibles après validation.',
);
onMounted(async () => {
  status.value = await statutEntreprise();
});
async function quitter() {
  await signOut(auth);
  await router.replace('/login');
}
</script>
