<template>
  <ion-modal
    class="bottom-sheet"
    :is-open="open"
    :breakpoints="[0, 0.42]"
    :initial-breakpoint="0.42"
    @did-dismiss="$emit('cancel')"
  >
    <ion-content class="ion-padding">
      <div class="sheet-content">
        <p class="eyebrow">Vérification</p>
        <h2>{{ title }}</h2>
        <p>{{ message }}</p>
        <div class="sheet-actions">
          <ion-button expand="block" fill="outline" @click="$emit('cancel')">Annuler</ion-button>
          <ion-button expand="block" class="button-secondary" @click="$emit('confirm')">{{ confirmLabel }}</ion-button>
        </div>
      </div>
    </ion-content>
  </ion-modal>
</template>

<script setup lang="ts">
import { IonButton, IonContent, IonModal } from '@ionic/vue';
withDefaults(defineProps<{ open: boolean; title: string; message: string; confirmLabel?: string }>(), {
  confirmLabel: 'Confirmer',
});
defineEmits<{ confirm: []; cancel: [] }>();
</script>

<style scoped>
.sheet-content {
  padding: var(--space-4) var(--space-2) var(--space-6);
}

h2 {
  margin: 0;
}

.sheet-actions {
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-6);
}
</style>
