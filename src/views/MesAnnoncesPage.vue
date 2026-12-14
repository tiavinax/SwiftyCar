<template>
  <ion-page
    ><ion-header
      ><ion-toolbar><ion-title>Mes annonces</ion-title></ion-toolbar></ion-header
    >
    <ion-content class="ion-padding">
      <ion-card
        ><ion-card-header><ion-card-title>Proposer une annonce</ion-card-title></ion-card-header
        ><ion-card-content>
          <form @submit.prevent="creer">
            <ion-input v-model="titre" label="Titre" label-placement="stacked" required /><ion-textarea
              v-model="description"
              label="Description"
              label-placement="stacked"
              required
            /><ion-input v-model="ville" label="Ville" label-placement="stacked" required /><ion-input
              v-model.number="prix"
              type="number"
              min="1"
              label="Prix par jour (Ar)"
              label-placement="stacked"
              required
            />
            <p v-if="erreur" role="alert">{{ erreur }}</p>
            <ion-button type="submit" :disabled="busy">Soumettre à modération</ion-button>
          </form>
        </ion-card-content></ion-card
      >
      <ion-card v-for="item in items" :key="item.id"
        ><ion-card-header
          ><ion-card-title>{{ item.titre }}</ion-card-title
          ><ion-card-subtitle>{{ item.ville }} · {{ item.status }}</ion-card-subtitle></ion-card-header
        ><ion-card-content
          >{{ item.description }} · {{ Number(item.prixParJour).toLocaleString('fr-FR') }} Ar / jour</ion-card-content
        ></ion-card
      >
    </ion-content>
  </ion-page>
</template>
<script setup lang="ts">
import { onMounted, ref } from 'vue';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonInput,
  IonTextarea,
  IonButton,
} from '@ionic/vue';
import { mesAnnonces, publierAnnonce } from '@/services/suite';
const titre = ref(''),
  description = ref(''),
  ville = ref(''),
  prix = ref(0),
  erreur = ref(''),
  busy = ref(false),
  items = ref<{ id: string; titre: string; ville: string; status: string; description: string; prixParJour: number }[]>(
    [],
  );
async function charger() {
  items.value = await mesAnnonces();
}
onMounted(async () => {
  try {
    await charger();
  } catch (e) {
    erreur.value = e instanceof Error ? e.message : 'Chargement impossible.';
  }
});
async function creer() {
  busy.value = true;
  erreur.value = '';
  try {
    await publierAnnonce({
      titre: titre.value.trim(),
      description: description.value.trim(),
      ville: ville.value.trim(),
      prixParJour: prix.value,
    });
    titre.value = '';
    description.value = '';
    ville.value = '';
    prix.value = 0;
    await charger();
  } catch (e) {
    erreur.value = e instanceof Error ? e.message : 'Envoi impossible.';
  } finally {
    busy.value = false;
  }
}
</script>
