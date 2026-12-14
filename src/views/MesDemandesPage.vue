<template>
  <ion-page
    ><ion-header
      ><ion-toolbar
        ><ion-title>Mes demandes</ion-title
        ><ion-buttons slot="end"><ion-button @click="deconnexion">Quitter</ion-button></ion-buttons></ion-toolbar
      ></ion-header
    ><ion-content class="ion-padding">
      <ion-card
        ><ion-card-header><ion-card-title>Publier un trajet</ion-card-title></ion-card-header
        ><ion-card-content
          ><form @submit.prevent="creer">
            <ion-input v-model="form.depart" label="Départ" label-placement="stacked" required /><ion-input
              v-model="form.destination"
              label="Destination"
              label-placement="stacked"
              required
            />
            <div class="dates">
              <ion-input
                v-model="form.dateDebut"
                type="date"
                label="Début"
                label-placement="stacked"
                required
              /><ion-input v-model="form.dateFin" type="date" label="Fin" label-placement="stacked" required />
            </div>
            <ion-input
              v-model.number="form.personnes"
              type="number"
              min="1"
              label="Nombre de personnes"
              label-placement="stacked"
              required
            /><ion-input
              v-model="form.typeVoiture"
              label="Type de voiture souhaité"
              label-placement="stacked"
              required
            />
            <ion-toggle v-model="form.chauffeur">Avec chauffeur</ion-toggle
            ><ion-input
              v-model.number="form.budget"
              type="number"
              min="0"
              label="Budget (Ar, facultatif)"
              label-placement="stacked"
            />
            <ion-input
              v-model="form.telephone"
              type="tel"
              label="Votre téléphone (privé)"
              label-placement="stacked"
              required
            /><ion-select v-model="form.moyenPrefere" label="Contact préféré"
              ><ion-select-option value="telephone">Téléphone</ion-select-option
              ><ion-select-option value="whatsapp">WhatsApp</ion-select-option></ion-select
            >
            <ion-textarea v-model="form.conditions" label="Précisions" label-placement="stacked" />
            <p v-if="erreur" class="erreur">{{ erreur }}</p>
            <ion-button type="submit" :disabled="busy">Publier la demande</ion-button>
          </form></ion-card-content
        ></ion-card
      >
      <h2>Vos trajets</h2>
      <p v-if="busy">Chargement…</p>
      <p v-else-if="!items.length">Aucune demande pour le moment.</p>
      <ion-card v-for="item in items" :key="item.id"
        ><ion-card-header
          ><ion-card-title>{{ item.depart }} → {{ item.destination }}</ion-card-title
          ><ion-card-subtitle
            >{{ item.dateDebut }} au {{ item.dateFin }} · {{ item.personnes }} personnes ·
            {{ item.status }}</ion-card-subtitle
          ></ion-card-header
        ><ion-card-content
          ><ion-button fill="clear" @click="chargerDevis(item.id)">Voir les devis</ion-button
          ><ion-button v-if="item.status === 'open'" color="danger" fill="clear" @click="annuler(item.id)"
            >Annuler la demande</ion-button
          >
          <ion-list v-if="selection === item.id"
            ><ion-item v-for="quote in quotes" :key="quote.id"
              ><ion-thumbnail slot="start"><img :src="quote.photoData" alt="Véhicule du devis" /></ion-thumbnail
              ><ion-label
                ><h3>{{ quote.entrepriseNom }} · {{ quote.vehiculeNom }}</h3>
                <p>
                  {{ quote.prixTotal.toLocaleString('fr-FR') }} Ar · {{ quote.carburant }} ·
                  {{ quote.chauffeur ? 'avec chauffeur' : 'sans chauffeur' }}
                </p>
                <p>{{ quote.conditions }}</p>
                <p v-if="echanges[quote.id]">
                  Question : {{ echanges[quote.id].question }}<br />Réponse :
                  {{ echanges[quote.id].reponse || 'En attente' }}
                </p>
                <template v-else-if="quote.status === 'sent'"
                  ><ion-input v-model="questions[quote.id]" label="Poser une question (une seule)" /><ion-button
                    fill="clear"
                    @click="questionner(quote.id)"
                    >Envoyer la question</ion-button
                  ></template
                ></ion-label
              ><template v-if="quote.status === 'sent' && item.status === 'open'"
                ><ion-button @click="choisir(quote.id)">Accepter</ion-button
                ><ion-button color="medium" fill="outline" @click="refuser(quote.id)">Refuser</ion-button></template
              ><ion-badge v-else>{{ quote.status }}</ion-badge></ion-item
            ></ion-list
          >
        </ion-card-content></ion-card
      >
    </ion-content></ion-page
  >
</template>
<script setup lang="ts">
import { onMounted, onUnmounted, reactive, ref } from 'vue';
import { signOut } from 'firebase/auth';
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
  IonInput,
  IonToggle,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonList,
  IonItem,
  IonLabel,
  IonThumbnail,
  IonBadge,
} from '@ionic/vue';
import { auth } from '@/firebase';
import { publierDemande, mesDemandes, devisDeDemande, deciderDevis } from '@/services/marketplace';
import { annulerDemande, lireEchangeDevis, poserQuestion } from '@/services/suite';
import { ecouterNouveauxDevis } from '@/services/notifications';
import type { Unsubscribe } from 'firebase/firestore';
import type { Demande, Devis } from '@/types';
const router = useRouter();
const today = new Date().toISOString().slice(0, 10);
const form = reactive({
  depart: '',
  destination: '',
  dateDebut: today,
  dateFin: today,
  personnes: 1,
  typeVoiture: '',
  chauffeur: true,
  budget: undefined as number | undefined,
  telephone: '',
  moyenPrefere: 'telephone',
  conditions: '',
});
let arreterNotifications: Unsubscribe | undefined;
const items = ref<Demande[]>([]);
const quotes = ref<Devis[]>([]);
const echanges = ref<Record<string, { question: string; reponse?: string }>>({});
const questions = ref<Record<string, string>>({});
const selection = ref('');
const busy = ref(false);
const erreur = ref('');
async function recharger() {
  items.value = await mesDemandes();
}
onMounted(async () => {
  busy.value = true;
  try {
    await recharger();
    arreterNotifications = await ecouterNouveauxDevis((message) => {
      erreur.value = message;
    });
  } catch {
    erreur.value = 'Chargement impossible. Vérifiez la connexion.';
  } finally {
    busy.value = false;
  }
});
async function creer() {
  busy.value = true;
  erreur.value = '';
  try {
    await publierDemande({ ...form });
    form.depart = '';
    form.destination = '';
    form.typeVoiture = '';
    form.telephone = '';
    form.conditions = '';
    await recharger();
  } catch (e) {
    erreur.value = e instanceof Error ? e.message : 'Publication impossible. Réessayez.';
  } finally {
    busy.value = false;
  }
}
async function chargerDevis(id: string) {
  selection.value = id;
  try {
    quotes.value = await devisDeDemande(id);
    for (const quote of quotes.value) {
      const exchange = await lireEchangeDevis(quote.id);
      if (exchange) echanges.value[quote.id] = exchange;
    }
  } catch {
    erreur.value = 'Impossible de charger les devis.';
  }
}
async function questionner(id: string) {
  try {
    await poserQuestion(id, questions.value[id] || '');
    const exchange = await lireEchangeDevis(id);
    if (exchange) echanges.value[id] = exchange;
  } catch (e) {
    erreur.value = e instanceof Error ? e.message : 'Envoi de la question impossible.';
  }
}
async function annuler(id: string) {
  try {
    await annulerDemande(id);
    await recharger();
  } catch (e) {
    erreur.value = e instanceof Error ? e.message : 'Annulation impossible.';
  }
}
async function refuser(id: string) {
  try {
    await deciderDevis(id, 'rejected');
    await chargerDevis(selection.value);
  } catch (e) {
    erreur.value = e instanceof Error ? e.message : 'Refus impossible.';
  }
}
async function choisir(id: string) {
  try {
    await deciderDevis(id, 'accepted');
    await recharger();
    await chargerDevis(selection.value);
  } catch (e) {
    erreur.value = e instanceof Error ? e.message : 'Choix impossible.';
  }
}
async function deconnexion() {
  await signOut(auth);
  await router.replace('/login');
}
onUnmounted(() => arreterNotifications?.());
</script>
<style scoped>
.dates {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.erreur {
  color: #a1261b;
}
</style>
