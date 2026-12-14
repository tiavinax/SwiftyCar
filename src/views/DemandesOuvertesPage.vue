<template>
  <ion-page
    ><ion-header
      ><ion-toolbar
        ><ion-title>Demandes ouvertes</ion-title
        ><ion-buttons slot="end"
          ><ion-button router-link="/voitures">Mes véhicules</ion-button
          ><ion-button @click="sortir">Quitter</ion-button></ion-buttons
        ></ion-toolbar
      ></ion-header
    ><ion-content class="ion-padding">
      <ion-card v-for="quote in quotes.filter((item) => item.status === 'accepted')" :key="quote.id"
        ><ion-card-header
          ><ion-card-title>Devis accepté · {{ quote.entrepriseNom }}</ion-card-title
          ><ion-card-subtitle>{{ quote.vehiculeNom }}</ion-card-subtitle></ion-card-header
        ><ion-card-content
          ><p v-if="contacts[quote.demandeId]">
            Téléphone client :
            <a :href="`tel:${contacts[quote.demandeId].telephone}`">{{ contacts[quote.demandeId].telephone }}</a> ·
            {{ contacts[quote.demandeId].moyenPrefere }}
          </p>
          <p v-else>Chargement du contact privé…</p></ion-card-content
        ></ion-card
      >
      <p v-if="erreur" role="alert">{{ erreur }}</p>
      <p v-if="!items.length">{{ loading ? 'Chargement…' : 'Aucune demande ouverte.' }}</p>
      <ion-card v-for="d in items" :key="d.id"
        ><ion-card-header
          ><ion-card-title>{{ d.depart }} → {{ d.destination }}</ion-card-title
          ><ion-card-subtitle
            >{{ d.dateDebut }} au {{ d.dateFin }} · {{ d.personnes }} personnes · {{ d.typeVoiture }}</ion-card-subtitle
          ></ion-card-header
        ><ion-card-content>
          <template v-if="dejaRepondu(d.id)"
            ><ion-note>Vous avez déjà envoyé un devis.</ion-note
            ><template v-for="quote in devisDeDemande(d.id)" :key="quote.id"
              ><ion-button v-if="quote.status === 'sent'" color="medium" fill="outline" @click="retirer(quote.id)"
                >Retirer mon devis</ion-button
              ></template
            ></template
          >
          <form v-else @submit.prevent="envoyer(d)">
            <ion-select v-model="voitures[d.id]" label="Véhicule"
              ><ion-select-option v-for="v in vehicles" :key="v.id" :value="v"
                >{{ v.marque }} {{ v.modele }} ({{ v.places }} places)</ion-select-option
              ></ion-select
            ><ion-input v-model.number="prix[d.id]" type="number" min="1" label="Prix total (Ar)" required /><ion-input
              v-model="conditions[d.id]"
              label="Conditions"
            /><ion-button type="submit">Envoyer le devis</ion-button>
          </form>
        </ion-card-content></ion-card
      ></ion-content
    ></ion-page
  >
</template>
<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { signOut } from 'firebase/auth';
import { auth } from '@/firebase';
import { useRouter } from 'vue-router';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonSelect,
  IonSelectOption,
  IonInput,
  IonNote,
} from '@ionic/vue';
import { mesVehicules } from '@/services/vehicules';
import { demandesOuvertes, mesDevis, envoyerDevis, contactDemandeAcceptee } from '@/services/marketplace';
import { ecouterDevisAcceptes } from '@/services/notifications';
import { lireEchangeDevis, repondreQuestion, retirerDevis } from '@/services/suite';
import type { Unsubscribe } from 'firebase/firestore';
import type { Demande, Devis, Vehicule } from '@/types';
let arreterEcoute: Unsubscribe | undefined;
const contacts = ref<Record<string, { telephone: string; moyenPrefere: string }>>({});
const echanges = ref<Record<string, { question: string; reponse?: string }>>({});
const reponses = ref<Record<string, string>>({});
async function rechargerDevis() {
  quotes.value = await mesDevis();
  for (const quote of quotes.value) {
    const exchange = await lireEchangeDevis(quote.id);
    if (exchange) echanges.value[quote.id] = exchange;
  }
  for (const quote of quotes.value.filter((item) => item.status === 'accepted')) {
    const contact = await contactDemandeAcceptee(quote.demandeId);
    if (contact) contacts.value[quote.demandeId] = contact;
  }
}
const router = useRouter(),
  items = ref<Demande[]>([]),
  vehicles = ref<Vehicule[]>([]),
  quotes = ref<Devis[]>([]),
  loading = ref(true),
  erreur = ref('');
const voitures = ref<Record<string, Vehicule>>({}),
  prix = ref<Record<string, number>>({}),
  conditions = ref<Record<string, string>>({});
function devisDeDemande(id: string) {
  return quotes.value.filter((q) => q.demandeId === id);
}
function dejaRepondu(id: string) {
  return quotes.value.some((q) => q.demandeId === id);
}
onMounted(async () => {
  try {
    items.value = await demandesOuvertes();
    await rechargerDevis();
    arreterEcoute = await ecouterDevisAcceptes(() => {
      void rechargerDevis();
    });
    vehicles.value = await mesVehicules();
  } catch {
    erreur.value = 'Impossible de charger les demandes. Vérifiez votre validation et votre connexion.';
  } finally {
    loading.value = false;
  }
});
async function repondre(id: string) {
  try {
    await repondreQuestion(id, reponses.value[id] || '');
    const exchange = await lireEchangeDevis(id);
    if (exchange) echanges.value[id] = exchange;
  } catch (error) {
    erreur.value = error instanceof Error ? error.message : 'Réponse impossible.';
  }
}
async function retirer(id: string) {
  try {
    await retirerDevis(id);
    await rechargerDevis();
  } catch (error) {
    erreur.value = error instanceof Error ? error.message : 'Retrait impossible.';
  }
}
async function envoyer(d: Demande) {
  const v = voitures.value[d.id];
  if (!v) {
    erreur.value = 'Ajoutez un véhicule avant de répondre.';
    return;
  }
  try {
    await envoyerDevis({
      demandeId: d.id,
      vehiculeId: v.id,
      vehiculeNom: `${v.marque} ${v.modele}`,
      photoData: v.photoData,
      prixTotal: prix.value[d.id],
      carburant: 'À préciser',
      kilometrage: 0,
      chauffeur: d.chauffeur,
      conditions: conditions.value[d.id] || '',
      validite: d.dateDebut,
    });
    await rechargerDevis();
  } catch (e) {
    erreur.value = e instanceof Error ? e.message : 'Envoi du devis impossible.';
  }
}
onUnmounted(() => arreterEcoute?.());
async function sortir() {
  await signOut(auth);
  await router.replace('/login');
}
</script>
