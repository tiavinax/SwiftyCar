<template>
  <ion-toast :is-open="Boolean(message)" :message="message" :color="color" :duration="3200" @didDismiss="$emit('dismiss')" />
</template>

<script setup lang="ts">
import { IonToast } from '@ionic/vue';
withDefaults(defineProps<{ message: string; color?: string }>(), { color: 'dark' });
defineEmits<{ dismiss: [] }>();
</script>
