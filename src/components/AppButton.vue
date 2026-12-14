<template>
  <ion-button v-bind="$attrs" :fill="fill" :color="color" :expand="expand">
    <slot />
  </ion-button>
</template>

<script setup lang="ts">
import { IonButton } from '@ionic/vue';
withDefaults(defineProps<{ fill?: 'clear' | 'outline' | 'solid' | 'default'; color?: string; expand?: 'block' | 'full' }>(), {
  fill: 'solid',
  color: 'primary',
});
defineOptions({ inheritAttrs: false });
</script>
