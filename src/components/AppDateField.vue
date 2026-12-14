<template>
  <ion-input
    type="date"
    :value="modelValue"
    :label="label"
    label-placement="stacked"
    fill="outline"
    :min="min"
    @ionInput="$emit('update:modelValue', String(($event.target as HTMLIonInputElement).value ?? ''))"
  />
</template>

<script setup lang="ts">
import { IonInput } from '@ionic/vue';
defineProps<{ modelValue: string; label: string; min?: string }>();
defineEmits<{ 'update:modelValue': [value: string] }>();
</script>
