<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start"><ion-back-button default-href="/home" /></ion-buttons>
        <ion-title>{{ voiture ? `${voiture.marque} ${voiture.modele}` : 'Fiche véhicule' }}</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <main class="contenu">
        <OfflineNotice />
        <div v-if="chargement" class="etat" role="status"><ion-spinner /><p>Chargement de la fiche…</p></div>
        <div v-else-if="erreur" class="etat erreur" role="alert">
          <p>{{ erreur }}</p><ion-button router-link="/home-legacy" fill="outline">Retour à mes véhicules</ion-button>
        </div>
        <template v-else-if="voiture">
          <img class="photo" :src="voiture.photoData || voiture.photoUrl || voiture.image" :alt="`${voiture.marque} ${voiture.modele}`" />
          <div class="titre">
            <div>
              <p class="sur-titre">VÉHICULE PROPOSÉ</p>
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
          <ion-button router-link="/home-legacy" fill="outline">Retour à mes véhicules</ion-button>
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
import OfflineNotice from '@/components/OfflineNotice.vue'

const route = useRoute()
const voiture = ref<Voiture | null>(null)
const chargement = ref(true)
const erreur = ref('')

function libelleStatut(statut: Voiture['statut']) {
  return statut === 'maintenance' ? 'Indisponible' : statut === 'louee' ? 'Louée' : 'Disponible'
}

function couleurStatut(statut: Voiture['statut']) {
  return statut === 'maintenance' ? 'warning' : statut === 'louee' ? 'medium' : 'success'
}

onIonViewWillEnter(async () => {
  chargement.value = true
  erreur.value = ''
  try {
    voiture.value = await voitureParId(String(route.params.id))
    if (!voiture.value) erreur.value = 'Ce véhicule est introuvable.'
  } catch {
    erreur.value = 'Impossible de charger cette fiche. Vérifiez votre connexion et réessayez.'
  } finally {
    chargement.value = false
  }
})
</script>

<style scoped>
.contenu { width: min(100%, 900px); margin: var(--space-4) auto var(--space-8); }
.photo { display: block; width: 100%; max-height: 430px; border-radius: var(--radius-card); object-fit: cover; background: var(--swifty-page); }
.titre { display: flex; justify-content: space-between; align-items: flex-start; gap: var(--space-4); margin: var(--space-6) 0; }
.sur-titre { margin: 0 0 var(--space-2); color: var(--swifty-info); font-size: 12px; font-weight: 700; letter-spacing: .08em; }
h1 { margin: 0; color: var(--swifty-ink); font-size: 28px; }
.prix { margin: var(--space-2) 0 0; color: var(--swifty-navy); font-size: 22px; font-weight: 700; }
.prix span { color: var(--swifty-muted); font-size: 14px; font-weight: 400; }
section { margin: var(--space-8) 0; padding: var(--space-4); border-radius: var(--radius-card); background: var(--swifty-surface); }
h2 { padding-bottom: var(--space-3); border-bottom: 1px solid var(--swifty-border); color: var(--swifty-ink); font-size: 16px; }
dl { display: grid; grid-template-columns: 1fr; gap: 0 var(--space-6); }
dl div { display: flex; justify-content: space-between; gap: var(--space-3); padding: var(--space-3) 0; border-bottom: 1px solid var(--swifty-border); }
dt { color: var(--swifty-muted); font-size: 14px; }
dd { margin: 0; color: var(--swifty-ink); font-size: 14px; font-weight: 650; text-align: right; }
.etat { display: grid; min-height: 220px; justify-items: center; align-content: center; gap: var(--space-3); color: var(--swifty-muted); text-align: center; }
.erreur { color: var(--swifty-danger); }
@media (min-width: 700px) { dl { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
</style>
