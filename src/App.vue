<template>
  <ion-app :class="{ 'role-tabs': route.path !== '/login' && route.path !== '/inscription' }">
    <ion-router-outlet />
    <RoleTabBar />
  </ion-app>
</template>

<script setup lang="ts">
import { IonApp, IonRouterOutlet } from '@ionic/vue';
import { useRoute } from 'vue-router';
import RoleTabBar from '@/components/RoleTabBar.vue';
const route = useRoute();
</script>
