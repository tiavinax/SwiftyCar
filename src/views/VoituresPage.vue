<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Ma flotte</ion-title>
        <ion-buttons slot="end">
          <ion-button aria-label="Déconnexion" @click="deconnexion">
            <ion-icon slot="icon-only" :icon="logOutOutline" />
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <main class="contenu">
        <div class="entete">
          <div>
            <p class="sur-titre">ESPACE LOUEUR</p>
            <h1>Ma flotte</h1>
            <p class="intro">Consultez les véhicules enregistrés dans votre entreprise.</p>
          </div>
          <ion-button router-link="/voiture/nouvelle">Ajouter une voiture</ion-button>
        </div>

        <ion-searchbar v-model="recherche" placeholder="Rechercher une voiture" :debounce="250"
          aria-label="Rechercher une voiture" />

        <div v-if="chargement" class="etat" role="status"><ion-spinner /><p>Chargement de votre flotte…</p></div>
        <div v-else-if="erreur" class="etat erreur" role="alert">
          <p>{{ erreur }}</p>
          <ion-button fill="outline" @click="chargerVoitures">Réessayer</ion-button>
        </div>
        <div v-else-if="voituresFiltrees.length === 0" class="etat vide">
          <h2>{{ recherche ? 'Aucun résultat' : 'Votre flotte est encore vide' }}</h2>
          <p>{{ recherche ? 'Essayez avec une autre marque ou un autre modèle.' : 'Ajoutez votre première voiture pour commencer.' }}</p>
          <ion-button v-if="!recherche" router-link="/voiture/nouvelle">Ajouter une voiture</ion-button>
        </div>

        <div v-else class="liste">
          <ion-card v-for="voiture in voituresFiltrees" :key="voiture.id" button
            :router-link="`/voiture/${voiture.id}`">
            <img :src="voiture.photoData || voiture.photoUrl || voiture.image" :alt="`${voiture.marque} ${voiture.modele}`" />
            <ion-card-header>
              <ion-card-title>{{ voiture.marque }} {{ voiture.modele }}</ion-card-title>
              <ion-card-subtitle>{{ voiture.annee }} · {{ voiture.immatriculation }}</ion-card-subtitle>
            </ion-card-header>
            <ion-card-content>
              <strong>{{ voiture.prixParJour.toLocaleString('fr-FR') }} Ar / jour</strong>
              <ion-badge :color="couleurStatut(voiture.statut)">{{ libelleStatut(voiture.statut) }}</ion-badge>
            </ion-card-content>
          </ion-card>
        </div>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  IonBadge, IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle,
  IonCardTitle, IonContent, IonHeader, IonIcon, IonPage, IonSearchbar, IonSpinner, IonTitle,
  IonToolbar, onIonViewWillEnter,
} from '@ionic/vue'
import { signOut } from 'firebase/auth'
import { logOutOutline } from 'ionicons/icons'

import { auth } from '@/firebase'
import { mesVoitures } from '@/services/voitures'
import type { Voiture } from '@/types'

const router = useRouter()
const voitures = ref<Voiture[]>([])
const recherche = ref('')
const chargement = ref(true)
const erreur = ref('')

const voituresFiltrees = computed(() => {
  const texte = recherche.value.trim().toLocaleLowerCase('fr')
  if (!texte) return voitures.value
  return voitures.value.filter((voiture) =>
    `${voiture.marque} ${voiture.modele} ${voiture.immatriculation}`.toLocaleLowerCase('fr').includes(texte),
  )
})

function libelleStatut(statut: Voiture['statut']) {
  return statut === 'maintenance' ? 'En entretien' : statut === 'louee' ? 'Louée' : 'Disponible'
}

function couleurStatut(statut: Voiture['statut']) {
  return statut === 'maintenance' ? 'warning' : statut === 'louee' ? 'medium' : 'success'
}

async function chargerVoitures() {
  chargement.value = true
  erreur.value = ''
  try {
    voitures.value = await mesVoitures()
  } catch (e: unknown) {
    const code = typeof e === 'object' && e !== null && 'code' in e ? String(e.code) : ''
    const detail = e instanceof Error ? e.message : ''

    if (detail.includes('Aucune entreprise')) {
      erreur.value = 'Ce compte n’a pas encore de profil entreprise. Déconnectez-vous et créez un compte loueur.'
    } else if (code === 'permission-denied') {
      erreur.value = 'Firestore refuse cet accès. Publiez les règles actuelles et vérifiez que users/{uid}.companyId correspond à companies/{companyId}.ownerId.'
    } else if (code === 'unavailable' || code === 'network-request-failed') {
      erreur.value = 'Firestore est inaccessible. Vérifiez votre connexion Internet et réessayez.'
    } else {
      erreur.value = 'Impossible de charger votre flotte. Vérifiez la configuration Firebase et réessayez.'
    }
  } finally {
    chargement.value = false
  }
}

onIonViewWillEnter(chargerVoitures)

async function deconnexion() {
  await signOut(auth)
  await router.replace('/login')
}
</script>

<style scoped>
.contenu { width: min(100%, 1100px); margin: 12px auto 40px; }
.entete { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-bottom: 18px; }
.sur-titre { margin: 0; color: var(--swifty-accent); font-size: .75rem; font-weight: 700; letter-spacing: .1em; }
h1 { margin: 5px 0; color: var(--swifty-ink); font-size: 1.8rem; }
.intro { margin: 0; color: var(--swifty-muted); line-height: 1.5; }
ion-searchbar { --background: #fff; --border-radius: 2px; --box-shadow: none; padding: 0; margin: 16px 0 20px; }
.liste { display: grid; grid-template-columns: 1fr; gap: 14px; }
ion-card { margin: 0; border: 1px solid #d7dee7; border-radius: 2px; box-shadow: none; }
ion-card img { width: 100%; height: 180px; object-fit: cover; background: #edf1f5; }
ion-card-title { color: var(--swifty-ink); }
ion-card-content { display: flex; justify-content: space-between; align-items: center; gap: 12px; color: var(--swifty-ink); }
.etat { display: grid; justify-items: center; gap: 10px; min-height: 220px; align-content: center; text-align: center; color: var(--swifty-muted); }
.etat h2 { margin: 0; color: var(--swifty-ink); }
.etat p { margin: 0; }
.etat.erreur { color: #9f261d; }
@media (min-width: 680px) { .liste { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1000px) { .liste { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 520px) { .entete { align-items: flex-start; flex-direction: column; } }
</style>
