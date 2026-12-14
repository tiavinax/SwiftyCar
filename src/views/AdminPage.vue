<template>
  <ion-page>
    <ion-header><ion-toolbar><ion-title>{{ moderation ? 'Modération' : 'Validations' }}</ion-title></ion-toolbar></ion-header>
    <ion-content>
      <main class="page-content safe-bottom">
        <PageHeader
          eyebrow="Espace administration"
          :title="moderation ? 'Annonces à modérer' : 'Valider les loueurs'"
          :subtitle="moderation ? 'Vérifiez les annonces avant leur publication.' : 'Seules les entreprises validées peuvent répondre aux demandes.'"
        />
        <OfflineNotice />
        <AppToast :message="erreur" color="danger" @dismiss="erreur = ''" />
        <LoadingSkeleton v-if="loading" />

        <template v-else-if="moderation">
          <EmptyState v-if="!ads.length" title="Tout est à jour" description="Aucune annonce ne demande votre attention." />
          <AnnouncementCard v-for="item in ads" :key="item.id" :announcement="item">
            <ion-textarea v-model="motifs[item.id]" label="Motif de refus (obligatoire pour refuser)" label-placement="stacked" />
            <div class="card-actions">
              <ion-button class="button-secondary" @click="moderate(item.id, 'approved')">Approuver</ion-button>
              <ion-button color="danger" fill="outline" @click="moderate(item.id, 'rejected')">Refuser</ion-button>
            </div>
          </AnnouncementCard>
        </template>

        <template v-else>
          <EmptyState v-if="!companies.length" title="Aucune validation en attente" description="Les nouvelles entreprises apparaîtront ici." />
          <ion-card v-for="company in companies" :key="company.id">
            <ion-card-header>
              <ion-card-title>{{ company.nom }}</ion-card-title>
              <ion-card-subtitle>{{ company.ville }} · {{ company.type === 'agence' ? 'Agence' : 'Loueur particulier' }}</ion-card-subtitle>
            </ion-card-header>
            <ion-card-content>
              <ion-textarea v-model="motifs[company.id]" label="Motif de refus (obligatoire pour refuser)" label-placement="stacked" />
              <div class="card-actions">
                <ion-button class="button-secondary" @click="decider(company.id, 'approved')">Valider l’entreprise</ion-button>
                <ion-button color="danger" fill="outline" @click="decider(company.id, 'rejected')">Refuser</ion-button>
              </div>
            </ion-card-content>
          </ion-card>
        </template>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonPage,
  IonTextarea,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import { annoncesEnAttente, demandesValidation, validerEntreprise, modererAnnonce } from '@/services/suite';
import AnnouncementCard from '@/components/AnnouncementCard.vue';
import AppToast from '@/components/AppToast.vue';
import EmptyState from '@/components/EmptyState.vue';
import LoadingSkeleton from '@/components/LoadingSkeleton.vue';
import PageHeader from '@/components/PageHeader.vue';
import OfflineNotice from '@/components/OfflineNotice.vue';

const route = useRoute();
const moderation = computed(() => route.path === '/admin/moderation');
const companies = ref<{ id: string; nom: string; ville: string; type: string }[]>([]);
const ads = ref<{ id: string; titre: string; description: string; ville: string; prixParJour: number; status: string }[]>([]);
const motifs = ref<Record<string, string>>({});
const erreur = ref('');
const loading = ref(false);

async function charger() {
  loading.value = true;
  erreur.value = '';
  try {
    if (moderation.value) ads.value = await annoncesEnAttente();
    else companies.value = await demandesValidation();
  } catch (error) {
    erreur.value = error instanceof Error ? error.message : 'Chargement impossible. Réessayez.';
  } finally {
    loading.value = false;
  }
}

onMounted(charger);
watch(moderation, charger);

async function decider(id: string, decision: 'approved' | 'rejected') {
  try {
    await validerEntreprise(id, decision, motifs.value[id] || '');
    companies.value = companies.value.filter((company) => company.id !== id);
  } catch (error) {
    erreur.value = error instanceof Error ? error.message : 'Action impossible.';
  }
}

async function moderate(id: string, decision: 'approved' | 'rejected') {
  try {
    await modererAnnonce(id, decision, motifs.value[id] || '');
    ads.value = ads.value.filter((item) => item.id !== id);
  } catch (error) {
    erreur.value = error instanceof Error ? error.message : 'Action impossible.';
  }
}
</script>

<style scoped>
.card-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-3);
}
</style>
