<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start"><ion-back-button default-href="/home" /></ion-buttons>
        <ion-title>Ajouter un véhicule</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <main class="contenu">
        <p class="sur-titre">ESPACE LOUEUR</p>
        <h1>Ajouter un véhicule</h1>
        <p class="intro">Présentez le véhicule et son tarif aux clients.</p>

        <form @submit.prevent="enregistrer">
          <section class="form-panel">
            <h2>Identification</h2>
            <div class="grille">
              <ion-input v-model="marque" label="Marque" label-placement="stacked" fill="outline"
                autocomplete="off" required :disabled="chargement" />
              <ion-input v-model="modele" label="Modèle" label-placement="stacked" fill="outline"
                autocomplete="off" required :disabled="chargement" />
              <ion-input v-model.number="annee" type="number" inputmode="numeric" label="Année"
                label-placement="stacked" fill="outline" min="1950" :max="anneeMax" required :disabled="chargement" />
              <ion-input v-model="immatriculation" label="Immatriculation" label-placement="stacked"
                fill="outline" autocomplete="off" required :disabled="chargement" />
            </div>
          </section>

          <section class="form-panel">
            <h2>Caractéristiques et tarif</h2>
            <div class="grille">
              <ion-input v-model.number="prixParJour" type="number" inputmode="numeric" label="Prix par jour (Ar)"
                label-placement="stacked" fill="outline" min="1" step="1" required :disabled="chargement" />
              <ion-input v-model.number="places" type="number" inputmode="numeric" label="Nombre de places"
                label-placement="stacked" fill="outline" min="1" step="1" required :disabled="chargement" />
              <ion-select v-model="transmission" label="Transmission" label-placement="stacked" fill="outline"
                interface="alert" :disabled="chargement">
                <ion-select-option value="manuelle">Manuelle</ion-select-option>
                <ion-select-option value="automatique">Automatique</ion-select-option>
              </ion-select>
              <ion-select v-model="carburant" label="Carburant" label-placement="stacked" fill="outline"
                interface="alert" :disabled="chargement">
                <ion-select-option value="essence">Essence</ion-select-option>
                <ion-select-option value="diesel">Diesel</ion-select-option>
                <ion-select-option value="hybride">Hybride</ion-select-option>
                <ion-select-option value="electrique">Électrique</ion-select-option>
              </ion-select>
              <ion-input v-model.number="kilometrage" type="number" inputmode="numeric" label="Kilométrage (km)"
                label-placement="stacked" fill="outline" min="0" step="1" required :disabled="chargement" />
            </div>
          </section>

          <section class="form-panel">
            <h2>Photo principale</h2>
            <p class="aide">JPG, PNG ou WebP. L’image est compressée automatiquement avant l’envoi.</p>
            <input ref="selecteurPhoto" class="champ-fichier" type="file" accept="image/jpeg,image/png,image/webp"
              @change="choisirPhoto" />
            <div class="photo-zone">
              <img v-if="apercuPhoto" :src="apercuPhoto" alt="Aperçu de la photo sélectionnée" />
              <div v-else class="photo-vide" aria-hidden="true">+</div>
              <div>
                <strong>{{ fichierPhoto?.name ?? 'Aucune photo sélectionnée' }}</strong>
                <p>Ajoutez une photo nette du véhicule.</p>
                <ion-button type="button" fill="outline" :disabled="chargement" @click="selecteurPhoto?.click()">
                  Choisir une photo
                </ion-button>
              </div>
            </div>
          </section>

          <p v-if="erreur" class="erreur" role="alert">{{ erreur }}</p>
          <ion-button class="enregistrer button-secondary" type="submit" expand="block" :disabled="chargement">
            <ion-spinner v-if="chargement" name="crescent" />
            {{ chargement ? 'Enregistrement en cours…' : 'Enregistrer la voiture' }}
          </ion-button>
        </form>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  IonBackButton, IonButton, IonButtons, IonContent, IonHeader, IonInput, IonPage,
  IonSelect, IonSelectOption, IonSpinner, IonTitle, IonToolbar,
} from '@ionic/vue'

import { ajouterVoiture } from '@/services/voitures'
import { notifierAjoutVoiture } from '@/services/notifications'
import type { NouvelleVoiture } from '@/services/voitures'

const router = useRouter()
const marque = ref('')
const modele = ref('')
const annee = ref<number>()
const immatriculation = ref('')
const prixParJour = ref<number>()
const places = ref<number>()
const transmission = ref<NouvelleVoiture['transmission']>('manuelle')
const carburant = ref<NouvelleVoiture['carburant']>('diesel')
const kilometrage = ref<number>()
const fichierPhoto = ref<File | null>(null)
const selecteurPhoto = ref<HTMLInputElement>()
const apercuPhoto = ref('')
const chargement = ref(false)
const erreur = ref('')
const anneeMax = new Date().getFullYear() + 1

function choisirPhoto(event: Event) {
  const cible = event.target as HTMLInputElement
  const fichier = cible.files?.[0]
  if (!fichier) return

  if (!['image/jpeg', 'image/png', 'image/webp'].includes(fichier.type)) {
    erreur.value = 'Choisissez une image au format JPG, PNG ou WebP.'
    cible.value = ''
    return
  }

  if (apercuPhoto.value) URL.revokeObjectURL(apercuPhoto.value)
  fichierPhoto.value = fichier
  apercuPhoto.value = URL.createObjectURL(fichier)
  erreur.value = ''
}

onBeforeUnmount(() => {
  if (apercuPhoto.value) URL.revokeObjectURL(apercuPhoto.value)
})

const formulaireValide = computed(() =>
  marque.value.trim() &&
  modele.value.trim() &&
  Number.isInteger(annee.value) && annee.value! >= 1950 && annee.value! <= anneeMax &&
  immatriculation.value.trim() &&
  Number.isInteger(prixParJour.value) && prixParJour.value! > 0 &&
  Number.isInteger(places.value) && places.value! > 0 &&
  Number.isInteger(kilometrage.value) && kilometrage.value! >= 0 &&
  fichierPhoto.value,
)

async function enregistrer() {
  erreur.value = ''
  if (!formulaireValide.value || !fichierPhoto.value || !annee.value || !prixParJour.value || !places.value || kilometrage.value === undefined) {
    erreur.value = 'Vérifiez les champs requis et sélectionnez une photo.'
    return
  }

  chargement.value = true
  try {
    const voiture = await ajouterVoiture({
      marque: marque.value.trim(),
      modele: modele.value.trim(),
      annee: annee.value,
      immatriculation: immatriculation.value.trim(),
      prixParJour: prixParJour.value,
      places: places.value,
      transmission: transmission.value,
      carburant: carburant.value,
      kilometrage: kilometrage.value,
    }, fichierPhoto.value)
    await notifierAjoutVoiture(`${voiture.marque} ${voiture.modele}`)
    await router.replace(`/voiture/${voiture.id}`)
  } catch (e: unknown) {
    const code = typeof e === 'object' && e !== null && 'code' in e ? String(e.code) : ''
    if (code === 'permission-denied') {
      erreur.value = 'Firestore refuse cette écriture. Publiez les règles actuelles et vérifiez que users/{uid}.companyId correspond à companies/{companyId}.ownerId.'
    } else if (code === 'unavailable') {
      erreur.value = 'Le service est temporairement inaccessible. Vérifiez votre connexion et réessayez.'
    } else {
      erreur.value = e instanceof Error
        ? e.message
        : 'Enregistrement impossible. Vérifiez la configuration Firebase et réessayez.'
    }
  } finally {
    chargement.value = false
  }
}
</script>

<style scoped>
.contenu { width: min(100%, 680px); margin: var(--space-6) auto var(--space-8); }
.sur-titre { color: var(--swifty-info); font-size: 12px; font-weight: 700; letter-spacing: .08em; }
h1 { margin: var(--space-2) 0; color: var(--swifty-ink); font-size: 28px; }
.intro, .aide { color: var(--swifty-muted); line-height: 1.5; }
section { margin-top: var(--space-4); }
h2 { margin: 0 0 var(--space-4); padding-bottom: var(--space-3); border-bottom: 1px solid var(--swifty-border); color: var(--swifty-ink); font-size: 16px; }
.grille { display: grid; grid-template-columns: 1fr; gap: var(--space-3); }
.champ-fichier { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
.photo-zone { display: flex; align-items: center; gap: var(--space-4); margin-top: var(--space-3); padding: var(--space-4); border: 1px dashed var(--swifty-muted); border-radius: var(--radius-card); background: var(--swifty-surface); }
.photo-zone img, .photo-vide { width: 112px; height: 84px; border-radius: var(--radius-field); object-fit: cover; background: var(--swifty-page); }
.photo-vide { display: grid; place-items: center; color: var(--swifty-muted); font-size: 28px; }
.photo-zone p { margin: var(--space-1) 0 var(--space-3); color: var(--swifty-muted); font-size: 12px; }
.erreur { margin: var(--space-4) 0 0; color: var(--swifty-danger); line-height: 1.45; }
.enregistrer { margin-top: var(--space-6); }
@media (min-width: 560px) { .grille { grid-template-columns: 1fr 1fr; } }
</style>
