<template>
  <ion-input
    :type="type"
    :label="label"
    :value="modelValue"
    label-placement="stacked"
    fill="outline"
    :placeholder="placeholder"
    :inputmode="inputmode"
    :required="required"
    :min="min"
    :disabled="disabled"
    @ionInput="$emit('update:modelValue', ($event.target as HTMLIonInputElement).value ?? '')"
  />
</template>

<script setup lang="ts">
import type { TextFieldTypes } from '@ionic/core';
import { IonInput } from '@ionic/vue';
withDefaults(
  defineProps<{
    modelValue: string | number;
    label: string;
    type?: TextFieldTypes;
    placeholder?: string;
    inputmode?: 'text' | 'numeric' | 'decimal' | 'tel' | 'email' | 'url' | 'search' | 'none';
    required?: boolean;
    min?: string | number;
    disabled?: boolean;
  }>(),
  { type: 'text', required: false, disabled: false },
);
defineEmits<{ 'update:modelValue': [value: string | number] }>();
</script>
