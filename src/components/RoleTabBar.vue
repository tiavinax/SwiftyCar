<template>
  <ion-tab-bar v-if="items.length && visible" class="role-tab-bar" slot="bottom">
    <ion-tab-button v-for="item in items" :key="item.href" :router-link="item.href" :selected="active(item.href)">
      <ion-icon :icon="item.icon" aria-hidden="true" />
      <ion-label>{{ item.label }}</ion-label>
    </ion-tab-button>
  </ion-tab-bar>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { IonIcon, IonLabel, IonTabBar, IonTabButton } from '@ionic/vue';
import {
  carOutline,
  clipboardOutline,
  documentTextOutline,
  megaphoneOutline,
  personCircleOutline,
  shieldCheckmarkOutline,
} from 'ionicons/icons';
import { onAuthStateChanged, type Unsubscribe } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/firebase';

type Role = 'client' | 'company' | 'admin' | '';
const role = ref<Role>('');
const route = useRoute();
let stopAuth: Unsubscribe | undefined;

const visible = computed(() => !['/login', '/inscription'].includes(route.path));
const items = computed(() => {
  const profile = { label: 'Profil', href: '/profil', icon: personCircleOutline };
  if (role.value === 'client')
    return [
      { label: 'Demandes', href: '/mes-demandes', icon: clipboardOutline },
      { label: 'Annonces', href: '/annonces', icon: megaphoneOutline },
      profile,
    ];
  if (role.value === 'company')
    return [
      { label: 'Demandes', href: '/demandes', icon: clipboardOutline },
      { label: 'Mes devis', href: '/mes-devis', icon: documentTextOutline },
      { label: 'Véhicules', href: '/voitures', icon: carOutline },
      { label: 'Annonces', href: '/mes-annonces', icon: megaphoneOutline },
      profile,
    ];
  if (role.value === 'admin')
    return [
      { label: 'Validations', href: '/admin', icon: shieldCheckmarkOutline },
      { label: 'Modération', href: '/admin/moderation', icon: megaphoneOutline },
      profile,
    ];
  return [];
});

function active(href: string): boolean {
  return route.path === href || (href === '/voitures' && route.path.startsWith('/vehicule/'));
}

onMounted(() => {
  stopAuth = onAuthStateChanged(auth, async (user) => {
    role.value = '';
    if (!user) return;
    try {
      if ((await getDoc(doc(db, 'admins', user.uid))).exists()) {
        role.value = 'admin';
        return;
      }
      const profile = await getDoc(doc(db, 'users', user.uid));
      role.value = profile.data()?.role === 'company' ? 'company' : 'client';
    } catch {
      role.value = '';
    }
  });
});

onUnmounted(() => stopAuth?.());
</script>
