<template>
  <ion-page>
    <ion-header
      ><ion-toolbar
        ><ion-buttons slot="start"><ion-back-button default-href="/voitures" /></ion-buttons
        ><ion-title>Ajouter un véhicule</ion-title></ion-toolbar
      ></ion-header
    >
    <ion-content class="ion-padding">
      <form @submit.prevent="sauver">
        <ion-input v-model="marque" label="Marque" label-placement="stacked" required />
        <ion-input v-model="modele" label="Modèle" label-placement="stacked" required />
        <ion-input v-model.number="places" type="number" min="1" label="Places" label-placement="stacked" required />
        <ion-select v-model="type" label="Type"
          ><ion-select-option value="berline">Berline</ion-select-option
          ><ion-select-option value="4x4">4x4</ion-select-option
          ><ion-select-option value="minibus">Minibus</ion-select-option
          ><ion-select-option value="autre">Autre</ion-select-option></ion-select
        >
        <input type="file" accept="image/jpeg,image/png,image/webp" @change="photoChoisie" />
        <img v-if="preview" :src="preview" alt="Aperçu de la photo" class="preview" />
        <p>Photo compressée en JPEG, 200 Ko maximum.</p>
        <p v-if="erreur" role="alert">{{ erreur }}</p>
        <ion-button type="submit" :disabled="busy">Enregistrer</ion-button>
      </form>
    </ion-content>
  </ion-page>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonContent,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonButton,
} from '@ionic/vue';
import { ajouterVehicule } from '@/services/vehicules';

const router = useRouter();
const marque = ref('');
const modele = ref('');
const places = ref(4);
const type = ref('berline');
const fichier = ref<File>();
const preview = ref('');
const erreur = ref('');
const busy = ref(false);
function photoChoisie(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (file) {
    fichier.value = file;
    preview.value = URL.createObjectURL(file);
  }
}
async function sauver() {
  busy.value = true;
  erreur.value = '';
  try {
    if (!fichier.value) throw new Error('Choisissez une photo.');
    await ajouterVehicule(
      { marque: marque.value, modele: modele.value, places: places.value, type: type.value },
      fichier.value,
    );
    await router.replace('/voitures');
  } catch (error) {
    erreur.value = error instanceof Error ? error.message : 'Enregistrement impossible.';
  } finally {
    busy.value = false;
  }
}
</script>
<style scoped>
.preview {
  display: block;
  width: min(100%, 360px);
  margin: 16px 0;
  border-radius: 8px;
}
</style>
