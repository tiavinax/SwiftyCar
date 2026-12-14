<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start"><ion-back-button default-href="/home" /></ion-buttons>
        <ion-title>{{ voiture ? `${voiture.marque} ${voiture.modele}` : 'Fiche voiture' }}</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <main class="contenu">
        <div v-if="chargement" class="etat" role="status"><ion-spinner /><p>Chargement de la fiche…</p></div>
        <div v-else-if="erreur" class="etat erreur" role="alert">
          <p>{{ erreur }}</p><ion-button router-link="/home" fill="outline">Retour à ma flotte</ion-button>
        </div>
        <template v-else-if="voiture">
          <img class="photo" :src="voiture.photoData || voiture.photoUrl || voiture.image" :alt="`${voiture.marque} ${voiture.modele}`" />
          <div class="titre">
            <div>
              <p class="sur-titre">FICHE VÉHICULE</p>
              <h1>{{ voiture.marque }} {{ voiture.modele }}</h1>
              <p class="prix">{{ voiture.prixParJour.toLocaleString('fr-FR') }} Ar <span>/ jour</span></p>
            </div>
            <ion-badge :color="couleurStatut(voiture.statut)">{{ libelleStatut(voiture.statut) }}</ion-badge>
          </div>

          <section>
            <h2>Caractéristiques</h2>
            <dl>
              <div><dt>Année</dt><dd>{{ voiture.annee }}</dd></div>
              <div><dt>Immatriculation</dt><dd>{{ voiture.immatriculation }}</dd></div>
              <div><dt>Places</dt><dd>{{ voiture.places }}</dd></div>
              <div><dt>Transmission</dt><dd>{{ voiture.transmission === 'manuelle' ? 'Manuelle' : 'Automatique' }}</dd></div>
              <div><dt>Carburant</dt><dd>{{ voiture.carburant }}</dd></div>
              <div><dt>Kilométrage</dt><dd>{{ voiture.kilometrage.toLocaleString('fr-FR') }} km</dd></div>
            </dl>
          </section>
          <ion-button router-link="/home" fill="outline">Retour à ma flotte</ion-button>
        </template>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import {
  IonBackButton, IonBadge, IonButton, IonButtons, IonContent, IonHeader, IonPage,
  IonSpinner, IonTitle, IonToolbar, onIonViewWillEnter,
} from '@ionic/vue'

import { voitureParId } from '@/services/voitures'
import type { Voiture } from '@/types'

const route = useRoute()
const voiture = ref<Voiture | null>(null)
const chargement = ref(true)
const erreur = ref('')

function libelleStatut(statut: Voiture['statut']) {
  return statut === 'maintenance' ? 'En entretien' : statut === 'louee' ? 'Louée' : 'Disponible'
}

function couleurStatut(statut: Voiture['statut']) {
  return statut === 'maintenance' ? 'warning' : statut === 'louee' ? 'medium' : 'success'
}

onIonViewWillEnter(async () => {
  chargement.value = true
  erreur.value = ''
  try {
    voiture.value = await voitureParId(String(route.params.id))
    if (!voiture.value) erreur.value = 'Cette voiture est introuvable dans votre flotte.'
  } catch {
    erreur.value = 'Impossible de charger cette fiche. Vérifiez votre connexion et réessayez.'
  } finally {
    chargement.value = false
  }
})
</script>

<style scoped>
.contenu { width: min(100%, 900px); margin: 16px auto 40px; }
.photo { display: block; width: 100%; max-height: 430px; object-fit: cover; background: #edf1f5; }
.titre { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; margin: 24px 0; }
.sur-titre { margin: 0 0 6px; color: var(--swifty-accent); font-size: .75rem; font-weight: 700; letter-spacing: .1em; }
h1 { margin: 0; color: var(--swifty-ink); font-size: 1.8rem; }
.prix { margin: 8px 0 0; color: var(--swifty-ink); font-size: 1.25rem; font-weight: 700; }
.prix span { color: var(--swifty-muted); font-size: .95rem; font-weight: 400; }
section { margin: 30px 0; }
h2 { padding-bottom: 10px; border-bottom: 1px solid #d7dee7; color: var(--swifty-ink); font-size: 1.1rem; }
dl { display: grid; grid-template-columns: 1fr; gap: 0 24px; }
dl div { display: flex; justify-content: space-between; gap: 12px; padding: 14px 0; border-bottom: 1px solid #e5e9ef; }
dt { color: var(--swifty-muted); }
dd { margin: 0; color: var(--swifty-ink); font-weight: 600; text-align: right; }
.etat { display: grid; min-height: 220px; justify-items: center; align-content: center; gap: 12px; color: var(--swifty-muted); text-align: center; }
.erreur { color: #9f261d; }
@media (min-width: 700px) { dl { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
</style>
