<template>
  <ion-page
    ><ion-header
      ><ion-toolbar><ion-title>Mes demandes</ion-title></ion-toolbar></ion-header
    ><ion-content>
      <main class="page-content safe-bottom">
        <PageHeader eyebrow="Espace client" title="Mes demandes" subtitle="Décrivez votre trajet et comparez les offres des loueurs." />

        <section class="form-panel journey-panel">
          <div class="journey-heading">
            <div><p class="eyebrow">NOUVEAU TRAJET</p><h2>Publier une demande</h2></div>
            <span class="step-count">{{ etape }} / 4</span>
          </div>
          <div class="step-track" role="progressbar" :aria-valuenow="etape" aria-valuemin="1" aria-valuemax="4">
            <span :style="{ width: `${etape * 25}%` }" />
          </div>
          <form @submit.prevent="creer">
            <section v-if="etape === 1" class="step-content">
              <h3>Où allez-vous ?</h3>
              <p>Indiquez le départ et la destination.</p>
              <ion-input v-model="form.depart" label="Ville de départ" label-placement="stacked" fill="outline" required />
              <ion-input v-model="form.destination" label="Destination" label-placement="stacked" fill="outline" required />
            </section>
            <section v-else-if="etape === 2" class="step-content">
              <h3>Quand partez-vous ?</h3>
              <p>Choisissez vos dates et le nombre de voyageurs.</p>
              <div class="dates">
                <AppDateField v-model="form.dateDebut" label="Date de départ" :min="today" />
                <AppDateField v-model="form.dateFin" label="Date de retour" :min="form.dateDebut" />
              </div>
              <ion-input v-model.number="form.personnes" type="number" min="1" label="Nombre de voyageurs" label-placement="stacked" fill="outline" required />
            </section>
            <section v-else-if="etape === 3" class="step-content">
              <h3>Quel véhicule souhaitez-vous ?</h3>
              <p>Vous pourrez préciser vos besoins aux loueurs.</p>
              <ion-input v-model="form.typeVoiture" label="Type de voiture" label-placement="stacked" fill="outline" placeholder="Ex. 4x4, minibus…" required />
              <div class="toggle-row"><span><strong>Avec chauffeur</strong><small>Un conducteur accompagne votre trajet</small></span><ion-toggle v-model="form.chauffeur" aria-label="Avec chauffeur" /></div>
            </section>
            <section v-else class="step-content">
              <h3>Comment vous joindre ?</h3>
              <p>Votre numéro reste privé jusqu’à l’acceptation d’un devis.</p>
              <ion-input v-model.number="form.budget" type="number" min="0" label="Budget indicatif (Ar, facultatif)" label-placement="stacked" fill="outline" />
              <ion-input v-model="form.telephone" type="tel" inputmode="tel" label="Téléphone" label-placement="stacked" fill="outline" required />
              <ion-select v-model="form.moyenPrefere" label="Contact préféré" label-placement="stacked" fill="outline">
                <ion-select-option value="telephone">Téléphone</ion-select-option>
                <ion-select-option value="whatsapp">WhatsApp</ion-select-option>
              </ion-select>
              <ion-textarea v-model="form.conditions" label="Précisions (facultatif)" label-placement="stacked" fill="outline" />
            </section>
            <p v-if="erreur" class="error-message" role="alert">{{ erreur }}</p>
            <div class="step-actions">
              <ion-button v-if="etape > 1" type="button" fill="outline" @click="etape--">Retour</ion-button>
              <ion-button v-if="etape < 4" class="button-secondary" type="button" @click="etapeSuivante">Continuer</ion-button>
              <ion-button v-else class="button-secondary" type="submit" :disabled="busy">{{ busy ? 'Publication…' : 'Publier ma demande' }}</ion-button>
            </div>
          </form>
        </section>

        <div class="section-heading"><div><p class="eyebrow">VOS TRAJETS</p><h2>Demandes publiées</h2></div></div>
        <LoadingSkeleton v-if="loading" />
        <EmptyState v-else-if="!items.length" title="Aucune demande pour le moment" description="Votre prochain trajet commencera ici. Publiez une demande pour recevoir des devis." />
        <div v-else class="list-stack">
          <RequestCard v-for="item in items" :key="item.id" :request="item">
            <div class="request-actions">
              <ion-button fill="outline" @click="chargerDevis(item.id)">{{ selection === item.id ? 'Actualiser les devis' : 'Comparer les devis' }}</ion-button>
              <ion-button v-if="item.status === 'open'" fill="clear" color="danger" @click="annuler(item.id)">Annuler</ion-button>
            </div>
            <div v-if="selection === item.id" class="quote-list">
              <p v-if="!quotes.length" class="no-quotes">Les devis reçus apparaîtront ici.</p>
              <QuoteCard v-for="quote in quotes" :key="quote.id" :quote="quote">
                <div v-if="echanges[quote.id]" class="exchange">
                  <p><strong>Votre question :</strong> {{ echanges[quote.id].question }}</p>
                  <p><strong>Réponse du loueur :</strong> {{ echanges[quote.id].reponse || 'En attente' }}</p>
                </div>
                <template v-else-if="quote.status === 'sent'">
                  <ion-textarea v-model="questions[quote.id]" label="Poser une question au loueur" label-placement="stacked" fill="outline" />
                  <ion-button fill="clear" @click="questionner(quote.id)">Envoyer ma question</ion-button>
                </template>
                <div v-if="quote.status === 'sent' && item.status === 'open'" class="request-actions">
                  <ion-button class="button-secondary" @click="choisir(quote.id)">Choisir ce devis</ion-button>
                  <ion-button fill="outline" color="medium" @click="refuser(quote.id)">Refuser</ion-button>
                </div>
              </QuoteCard>
            </div>
          </RequestCard>
        </div>
        <OfflineNotice />
        <AppToast :message="erreur" @dismiss="erreur = ''" />
      </main>
      <ConfirmSheet :open="Boolean(devisAConfirmer)" title="Choisir ce devis ?" message="En confirmant, votre numéro sera partagé avec le loueur choisi." confirm-label="Confirmer le choix" @confirm="confirmerChoix" @cancel="devisAConfirmer = ''" />
    </ion-content></ion-page
  >
</template>
<script setup lang="ts">
import { onMounted, onUnmounted, reactive, ref } from 'vue';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonInput,
  IonToggle,
  IonSelect,
  IonSelectOption,
  IonTextarea,
} from '@ionic/vue';
import { publierDemande, mesDemandes, devisDeDemande, deciderDevis } from '@/services/marketplace';
import { annulerDemande, lireEchangeDevis, poserQuestion } from '@/services/suite';
import { ecouterNouveauxDevis } from '@/services/notifications';
import type { Unsubscribe } from 'firebase/firestore';
import type { Demande, Devis } from '@/types';
import AppDateField from '@/components/AppDateField.vue';
import AppToast from '@/components/AppToast.vue';
import ConfirmSheet from '@/components/ConfirmSheet.vue';
import EmptyState from '@/components/EmptyState.vue';
import LoadingSkeleton from '@/components/LoadingSkeleton.vue';
import OfflineNotice from '@/components/OfflineNotice.vue';
import PageHeader from '@/components/PageHeader.vue';
import QuoteCard from '@/components/QuoteCard.vue';
import RequestCard from '@/components/RequestCard.vue';
const today = new Date().toISOString().slice(0, 10);
const etape = ref(1);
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
const loading = ref(true);
const erreur = ref('');
const devisAConfirmer = ref('');
async function recharger() {
  items.value = await mesDemandes();
}
onMounted(async () => {
  try {
    await recharger();
    arreterNotifications = await ecouterNouveauxDevis((message) => {
      erreur.value = message;
    });
  } catch {
    erreur.value = 'Chargement impossible. Vérifiez la connexion.';
  } finally {
    loading.value = false;
  }
});
function etapeSuivante() {
  erreur.value = '';
  if (etape.value === 1 && (!form.depart.trim() || !form.destination.trim())) {
    erreur.value = 'Indiquez le départ et la destination.';
    return;
  }
  if (etape.value === 2 && (form.dateDebut < today || form.dateFin < form.dateDebut || !Number.isInteger(form.personnes) || form.personnes < 1)) {
    erreur.value = 'Vérifiez les dates et le nombre de voyageurs.';
    return;
  }
  if (etape.value === 3 && !form.typeVoiture.trim()) {
    erreur.value = 'Indiquez le type de véhicule souhaité.';
    return;
  }
  etape.value = Math.min(4, etape.value + 1);
}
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
    etape.value = 1;
    await recharger();
  } catch (e) {
    erreur.value = e instanceof Error ? e.message : 'Publication impossible. Réessayez.';
  } finally {
    busy.value = false;
  }
}
async function chargerDevis(id: string) {
  selection.value = id;
  quotes.value = [];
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
  devisAConfirmer.value = id;
}
async function confirmerChoix() {
  const id = devisAConfirmer.value;
  if (!id) return;
  devisAConfirmer.value = '';
  busy.value = true;
  try {
    await deciderDevis(id, 'accepted');
    await recharger();
    await chargerDevis(selection.value);
  } catch (e) {
    erreur.value = e instanceof Error ? e.message : 'Choix impossible.';
  } finally {
    busy.value = false;
  }
}
onUnmounted(() => arreterNotifications?.());
</script>
<style scoped>
.dates {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
}
.journey-panel {
  margin-bottom: var(--space-8);
}

.journey-heading,
.section-heading,
.step-actions,
.request-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.journey-heading h2,
.section-heading h2 {
  margin: 0;
  font-size: 16px;
}

.journey-heading .eyebrow,
.section-heading .eyebrow {
  margin: 0 0 var(--space-1);
}

.step-count {
  border-radius: var(--radius-badge);
  background: var(--swifty-info-soft);
  color: var(--swifty-info);
  padding: var(--space-2) var(--space-3);
  font-size: 12px;
  font-weight: 700;
}

.step-track {
  height: var(--space-2);
  overflow: hidden;
  margin: var(--space-4) 0;
  border-radius: var(--radius-round);
  background: var(--swifty-page);
}

.step-track span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--swifty-amber);
  transition: width 180ms ease;
}

.step-content {
  min-height: 240px;
}

.step-content h3 {
  margin: 0;
}

.step-content > p {
  margin: var(--space-2) 0 var(--space-4);
  font-size: 14px;
}

.toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin-top: var(--space-4);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-field);
  background: var(--swifty-page);
}

.toggle-row strong,
.toggle-row small {
  display: block;
}

.toggle-row strong {
  font-size: 14px;
}

.toggle-row small {
  margin-top: var(--space-1);
  color: var(--swifty-muted);
  font-size: 12px;
}

.section-heading {
  margin-bottom: var(--space-3);
}

.request-actions {
  flex-wrap: wrap;
  justify-content: flex-start;
  margin-top: var(--space-3);
}

.quote-list {
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-4);
  padding-top: var(--space-3);
  border-top: 1px solid var(--swifty-border);
}

.quote-list > ion-card {
  margin: 0;
}

.exchange {
  margin-top: var(--space-3);
  padding: var(--space-3);
  border-radius: var(--radius-field);
  background: var(--swifty-info-soft);
}

.exchange p,
.no-quotes {
  margin: 0;
  font-size: 14px;
}

.exchange p + p {
  margin-top: var(--space-2);
}

@media (max-width: 380px) {
  .dates {
    grid-template-columns: 1fr;
  }

  .step-actions {
    flex-direction: column-reverse;
    align-items: stretch;
  }
}
</style>
