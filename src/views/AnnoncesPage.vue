<template>
  <ion-page
    ><ion-header
      ><ion-toolbar><ion-title>Annonces approuvées</ion-title></ion-toolbar></ion-header
    ><ion-content class="ion-padding"
      ><p v-if="!items.length">{{ busy ? 'Chargement…' : 'Aucune annonce disponible.' }}</p>
      <ion-card v-for="item in items" :key="item.id"
        ><ion-card-header
          ><ion-card-title>{{ item.titre }}</ion-card-title
          ><ion-card-subtitle
            >{{ item.ville }} · {{ Number(item.prixParJour).toLocaleString('fr-FR') }} Ar / jour</ion-card-subtitle
          ></ion-card-header
        ><ion-card-content>{{ item.description }}</ion-card-content></ion-card
      ></ion-content
    ></ion-page
  >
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
} from '@ionic/vue';
import { annoncesPubliques } from '@/services/suite';
const items = ref<any[]>([]),
  busy = ref(true);
onMounted(async () => {
  try {
    items.value = await annoncesPubliques();
  } finally {
    busy.value = false;
  }
});
</script>
