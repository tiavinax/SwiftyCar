<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start"><ion-back-button default-href="/voitures" /></ion-buttons>
        <ion-title>Ajouter un véhicule</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <main class="page-content safe-bottom">
        <PageHeader eyebrow="Votre parc" title="Ajouter un véhicule" subtitle="Une fiche claire aide les clients à choisir votre offre." />
        <form class="form-panel" @submit.prevent="sauver">
          <div class="field-grid">
            <ion-input v-model="marque" label="Marque" label-placement="stacked" fill="outline" required />
            <ion-input v-model="modele" label="Modèle" label-placement="stacked" fill="outline" required />
            <ion-input v-model.number="places" type="number" min="1" label="Nombre de places" label-placement="stacked" fill="outline" required />
            <ion-select v-model="type" label="Type de véhicule" label-placement="stacked" fill="outline">
              <ion-select-option value="berline">Berline</ion-select-option>
              <ion-select-option value="4x4">4x4</ion-select-option>
              <ion-select-option value="minibus">Minibus</ion-select-option>
              <ion-select-option value="autre">Autre</ion-select-option>
            </ion-select>
          </div>

          <section class="photo-section">
            <div><h2>Photo du véhicule</h2><p>JPG, PNG ou WebP. Compression JPEG automatique, 200 Ko maximum.</p></div>
            <input ref="selecteurPhoto" class="visually-hidden" type="file" accept="image/jpeg,image/png,image/webp" @change="photoChoisie" />
            <div class="photo-drop" :class="{ 'has-photo': preview }">
              <img v-if="preview" :src="preview" alt="Aperçu de la photo du véhicule" />
              <div v-else class="photo-placeholder" aria-hidden="true"><ion-icon :icon="cameraOutline" /></div>
              <div class="photo-copy">
                <strong>{{ fichier?.name || 'Ajoutez une photo nette' }}</strong>
                <p>Une seule photo principale</p>
                <ion-button type="button" fill="outline" @click="selecteurPhoto?.click()">{{ preview ? 'Changer la photo' : 'Choisir une photo' }}</ion-button>
              </div>
            </div>
          </section>

          <p v-if="erreur" class="error-message" role="alert">{{ erreur }}</p>
          <div v-if="busy" class="upload-progress" role="status">
            <ion-progress-bar type="indeterminate" />
            <p>Compression de la photo et enregistrement du véhicule…</p>
          </div>
          <ion-button class="button-secondary save-button" type="submit" expand="block" :disabled="busy">
            {{ busy ? 'Enregistrement…' : 'Enregistrer le véhicule' }}
          </ion-button>
        </form>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import { useRouter } from 'vue-router';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonPage,
  IonProgressBar,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import { cameraOutline } from 'ionicons/icons';
import { ajouterVehicule } from '@/services/vehicules';
import PageHeader from '@/components/PageHeader.vue';

const router = useRouter();
const marque = ref('');
const modele = ref('');
const places = ref(4);
const type = ref('berline');
const fichier = ref<File>();
const preview = ref('');
const erreur = ref('');
const busy = ref(false);
const selecteurPhoto = ref<HTMLInputElement>();

function photoChoisie(event: Event) {
  const input = event.target as HTMLInputElement;
  const selected = input.files?.[0];
  if (!selected) return;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(selected.type)) {
    erreur.value = 'Choisissez une photo JPG, PNG ou WebP.';
    input.value = '';
    return;
  }
  if (preview.value) URL.revokeObjectURL(preview.value);
  fichier.value = selected;
  preview.value = URL.createObjectURL(selected);
  erreur.value = '';
}

onBeforeUnmount(() => {
  if (preview.value) URL.revokeObjectURL(preview.value);
});

async function sauver() {
  erreur.value = '';
  if (!fichier.value) {
    erreur.value = 'Choisissez une photo du véhicule.';
    return;
  }
  busy.value = true;
  try {
    await ajouterVehicule({ marque: marque.value.trim(), modele: modele.value.trim(), places: places.value, type: type.value }, fichier.value);
    await router.replace('/voitures');
  } catch (error) {
    erreur.value = error instanceof Error ? error.message : 'Enregistrement impossible. Vérifiez votre connexion.';
  } finally {
    busy.value = false;
  }
}
</script>

<style scoped>
.field-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2) var(--space-4);
}

.photo-section {
  margin-top: var(--space-6);
}

.photo-section h2 {
  margin: 0;
  font-size: 16px;
}

.photo-section p {
  margin: var(--space-2) 0 var(--space-3);
  font-size: 12px;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  clip-path: inset(50%);
}

.photo-drop {
  display: flex;
  min-height: 132px;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-3);
  border: 1px dashed #aab6c6;
  border-radius: var(--radius-card);
  background: var(--swifty-page);
}

.photo-drop img,
.photo-placeholder {
  width: 112px;
  height: 88px;
  flex: 0 0 112px;
  border-radius: var(--radius-field);
  object-fit: cover;
}

.photo-placeholder {
  display: grid;
  place-items: center;
  background: var(--swifty-info-soft);
  color: var(--swifty-info);
  font-size: 28px;
}

.photo-copy {
  min-width: 0;
}

.photo-copy strong {
  overflow-wrap: anywhere;
  font-size: 14px;
}

.photo-copy p {
  margin: var(--space-1) 0;
}

.upload-progress {
  margin-top: var(--space-4);
}

.upload-progress p {
  margin: var(--space-2) 0;
  font-size: 12px;
}

.save-button {
  margin-top: var(--space-6);
}

@media (max-width: 380px) {
  .field-grid {
    grid-template-columns: 1fr;
  }

  .photo-drop {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
