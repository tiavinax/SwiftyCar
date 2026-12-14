<template>
  <ion-page
    ><ion-header
      ><ion-toolbar><ion-title>Administration</ion-title></ion-toolbar></ion-header
    ><ion-content class="ion-padding"
      ><h2>Entreprises en attente</h2>
      <p v-if="erreur" role="alert">{{ erreur }}</p>
      <ion-card v-for="c in companies" :key="c.id"
        ><ion-card-header
          ><ion-card-title>{{ c.nom }}</ion-card-title
          ><ion-card-subtitle>{{ c.ville }} · {{ c.type }}</ion-card-subtitle></ion-card-header
        ><ion-card-content
          ><ion-button @click="decider(c.id, 'approved')">Valider</ion-button
          ><ion-input v-model="motifs[c.id]" label="Motif de refus obligatoire" /><ion-button
            color="danger"
            @click="decider(c.id, 'rejected')"
            >Refuser</ion-button
          ></ion-card-content
        ></ion-card
      >
      <h2>Annonces à modérer</h2>
      <ion-card v-for="a in ads" :key="a.id"
        ><ion-card-header
          ><ion-card-title>{{ a.titre }}</ion-card-title></ion-card-header
        ><ion-card-content
          ><ion-button @click="moderate(a.id, 'approved')">Approuver</ion-button
          ><ion-input v-model="motifs[a.id]" label="Motif de refus" /><ion-button
            color="danger"
            @click="moderate(a.id, 'rejected')"
            >Refuser</ion-button
          ></ion-card-content
        ></ion-card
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
  IonButton,
  IonInput,
} from '@ionic/vue';
import { annoncesEnAttente, demandesValidation, validerEntreprise, modererAnnonce } from '@/services/suite';
const companies = ref<any[]>([]),
  ads = ref<any[]>([]),
  motifs = ref<Record<string, string>>({}),
  erreur = ref('');
onMounted(async () => {
  try {
    companies.value = await demandesValidation();
    ads.value = await annoncesEnAttente();
  } catch (e) {
    erreur.value = e instanceof Error ? e.message : 'Chargement impossible.';
  }
});
async function decider(id: string, d: 'approved' | 'rejected') {
  try {
    await validerEntreprise(id, d, motifs.value[id] || '');
    companies.value = companies.value.filter((c) => c.id !== id);
  } catch (e) {
    erreur.value = e instanceof Error ? e.message : 'Action impossible.';
  }
}
async function moderate(id: string, d: 'approved' | 'rejected') {
  try {
    await modererAnnonce(id, d, motifs.value[id] || '');
    ads.value = ads.value.filter((a) => a.id !== id);
  } catch (e) {
    erreur.value = e instanceof Error ? e.message : 'Action impossible.';
  }
}
</script>
