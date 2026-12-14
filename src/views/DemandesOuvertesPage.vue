<template>
  <ion-page>
    <ion-header><ion-toolbar><ion-title>Demandes ouvertes</ion-title></ion-toolbar></ion-header>
    <ion-content>
      <main class="page-content safe-bottom">
        <PageHeader eyebrow="Espace loueur" title="Demandes ouvertes" subtitle="Répondez aux trajets qui correspondent à vos véhicules." />
        <OfflineNotice />
        <AppToast :message="erreur" color="danger" @dismiss="erreur = ''" />

        <section v-if="quotes.some((item) => item.status === 'accepted')" class="accepted-section">
          <div class="section-title"><p class="eyebrow">CONTACT DÉBLOQUÉ</p><h2>Devis acceptés</h2></div>
          <ion-card v-for="quote in quotes.filter((item) => item.status === 'accepted')" :key="quote.id">
            <ion-card-header><ion-card-title>{{ quote.entrepriseNom }} · {{ quote.vehiculeNom }}</ion-card-title></ion-card-header>
            <ion-card-content>
              <div v-if="contacts[quote.demandeId]" class="contact-card">
                <div><p class="eyebrow">CLIENT</p><a :href="`tel:${contacts[quote.demandeId].telephone}`">{{ contacts[quote.demandeId].telephone }}</a></div>
                <span>{{ contacts[quote.demandeId].moyenPrefere }}</span>
              </div>
              <p v-else>Chargement du contact privé…</p>
            </ion-card-content>
          </ion-card>
        </section>

        <LoadingSkeleton v-if="loading" />
        <EmptyState v-else-if="!items.length" title="Aucune demande ouverte" description="Les nouvelles demandes des clients apparaîtront ici." />
        <div v-else class="list-stack">
          <RequestCard v-for="request in items" :key="request.id" :request="request">
            <template v-if="dejaRepondu(request.id)">
              <p class="already-sent">Vous avez déjà envoyé un devis pour ce trajet.</p>
              <QuoteCard v-for="quote in devisDeDemande(request.id)" :key="quote.id" :quote="quote">
                <div v-if="echanges[quote.id]" class="exchange">
                  <p><strong>Question du client :</strong> {{ echanges[quote.id].question }}</p>
                  <p v-if="echanges[quote.id].reponse"><strong>Votre réponse :</strong> {{ echanges[quote.id].reponse }}</p>
                  <template v-else>
                    <ion-textarea v-model="reponses[quote.id]" label="Votre réponse" label-placement="stacked" fill="outline" />
                    <ion-button fill="outline" @click="repondre(quote.id)">Envoyer la réponse</ion-button>
                  </template>
                </div>
                <ion-button v-if="quote.status === 'sent'" fill="clear" color="danger" @click="retirer(quote.id)">Retirer mon devis</ion-button>
              </QuoteCard>
            </template>
            <form v-else class="quote-form" @submit.prevent="envoyer(request)">
              <ion-select v-model="voitures[request.id]" label="Véhicule proposé" label-placement="stacked" fill="outline" required>
                <ion-select-option v-for="vehicle in vehicles" :key="vehicle.id" :value="vehicle">{{ vehicle.marque }} {{ vehicle.modele }} · {{ vehicle.places }} places</ion-select-option>
              </ion-select>
              <ion-input v-model.number="prix[request.id]" type="number" min="1" label="Prix total (Ar)" label-placement="stacked" fill="outline" required />
              <ion-input v-model="conditions[request.id]" label="Conditions (facultatif)" label-placement="stacked" fill="outline" />
              <ion-button class="button-secondary" type="submit">Envoyer mon devis</ion-button>
            </form>
          </RequestCard>
        </div>
      </main>
    </ion-content>
  </ion-page>
</template>
<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonSelect,
  IonSelectOption,
  IonInput,
  IonTextarea,
} from '@ionic/vue';
import { mesVehicules } from '@/services/vehicules';
import { demandesOuvertes, mesDevis, envoyerDevis, contactDemandeAcceptee } from '@/services/marketplace';
import { ecouterDevisAcceptes } from '@/services/notifications';
import { lireEchangeDevis, repondreQuestion, retirerDevis } from '@/services/suite';
import type { Unsubscribe } from 'firebase/firestore';
import type { Demande, Devis, Vehicule } from '@/types';
import AppToast from '@/components/AppToast.vue';
import EmptyState from '@/components/EmptyState.vue';
import LoadingSkeleton from '@/components/LoadingSkeleton.vue';
import OfflineNotice from '@/components/OfflineNotice.vue';
import PageHeader from '@/components/PageHeader.vue';
import QuoteCard from '@/components/QuoteCard.vue';
import RequestCard from '@/components/RequestCard.vue';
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
const items = ref<Demande[]>([]),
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
</script>

<style scoped>
.accepted-section {
  margin-bottom: var(--space-8);
}

.section-title h2 {
  margin: 0;
  font-size: 16px;
}

.section-title .eyebrow {
  margin: 0 0 var(--space-1);
}

.contact-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-4);
  border-radius: var(--radius-field);
  background: var(--swifty-success-soft);
}

.contact-card .eyebrow {
  margin: 0 0 var(--space-1);
  color: var(--swifty-success);
}

.contact-card a {
  color: var(--swifty-navy);
  font-size: 16px;
  font-weight: 700;
}

.contact-card > span {
  color: var(--swifty-muted);
  font-size: 12px;
}

.already-sent {
  margin: 0 0 var(--space-3);
  color: var(--swifty-success);
  font-size: 14px;
  font-weight: 650;
}

.quote-form {
  display: grid;
  gap: var(--space-2);
}

.quote-form ion-button {
  justify-self: start;
  margin-top: var(--space-3);
}

.exchange {
  margin: var(--space-3) 0;
  padding: var(--space-3);
  border-radius: var(--radius-field);
  background: var(--swifty-info-soft);
}

.exchange p {
  margin: 0;
  font-size: 14px;
}

.exchange p + p {
  margin-top: var(--space-2);
}

.exchange ion-button {
  margin-top: var(--space-2);
}
</style>
