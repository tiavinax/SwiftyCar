<template>
  <ion-badge :class="statusClass">{{ label || labels[status] || status }}</ion-badge>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { IonBadge } from '@ionic/vue';

const props = defineProps<{ status: string; label?: string }>();
const labels: Record<string, string> = {
  open: 'Ouverte',
  awarded: 'Attribuée',
  cancelled: 'Annulée',
  expired: 'Expirée',
  sent: 'Envoyé',
  accepted: 'Accepté',
  rejected: 'Refusé',
  withdrawn: 'Retiré',
  pending: 'En attente',
  approved: 'Approuvée',
  rejectedCompany: 'Refusée',
  available: 'Disponible',
  disponible: 'Disponible',
  louee: 'Louée',
  maintenance: 'Indisponible',
};
const statusClass = computed(() => {
  if (['accepted', 'approved', 'available', 'disponible', 'awarded'].includes(props.status)) return 'status-good';
  if (['pending', 'sent', 'open', 'maintenance'].includes(props.status)) return 'status-waiting';
  if (['rejected', 'rejectedCompany', 'cancelled', 'withdrawn', 'expired'].includes(props.status))
    return 'status-bad';
  return 'status-neutral';
});
</script>

<style scoped>
ion-badge {
  --background: var(--swifty-info-soft);
  --color: var(--swifty-info);
}

.status-good {
  --background: var(--swifty-success-soft);
  --color: var(--swifty-success);
}

.status-waiting {
  --background: var(--swifty-warning-soft);
  --color: var(--swifty-warning);
}

.status-bad {
  --background: var(--swifty-danger-soft);
  --color: var(--swifty-danger);
}

.status-neutral {
  --background: var(--swifty-neutral-soft);
  --color: var(--swifty-muted);
}
</style>
