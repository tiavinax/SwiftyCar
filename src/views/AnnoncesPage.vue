<template>
  <ion-page>
    <ion-header><ion-toolbar><ion-title>Annonces</ion-title></ion-toolbar></ion-header>
    <ion-content>
      <main class="page-content safe-bottom">
        <PageHeader eyebrow="À découvrir" title="Annonces de loueurs" subtitle="Des véhicules proposés par des entreprises vérifiées." />
        <OfflineNotice />
        <AppToast :message="erreur" @dismiss="erreur = ''" />
        <LoadingSkeleton v-if="busy" />
        <EmptyState v-else-if="!items.length" title="Aucune annonce disponible" description="Les annonces validées par notre équipe apparaîtront ici." />
        <div v-else class="list-stack">
          <AnnouncementCard v-for="item in items" :key="item.id" :announcement="item" />
        </div>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/vue';
import { annoncesPubliques } from '@/services/suite';
import AnnouncementCard from '@/components/AnnouncementCard.vue';
import AppToast from '@/components/AppToast.vue';
import EmptyState from '@/components/EmptyState.vue';
import LoadingSkeleton from '@/components/LoadingSkeleton.vue';
import OfflineNotice from '@/components/OfflineNotice.vue';
import PageHeader from '@/components/PageHeader.vue';

const items = ref<{ id: string; titre: string; description: string; ville: string; prixParJour: number }[]>([]);
const busy = ref(true);
const erreur = ref('');

onMounted(async () => {
  try {
    items.value = await annoncesPubliques() as typeof items.value;
  } catch {
    erreur.value = 'Impossible de charger les annonces. Vérifiez votre connexion.';
  } finally {
    busy.value = false;
  }
});
</script>
