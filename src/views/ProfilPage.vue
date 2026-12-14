<template>
  <ion-page>
    <ion-header>
      <ion-toolbar><ion-title>Mon profil</ion-title></ion-toolbar>
    </ion-header>
    <ion-content>
      <main class="page-content safe-bottom">
        <PageHeader eyebrow="Mon espace" title="Profil" subtitle="Gérez votre compte SwiftyCar." />
        <section class="profile-card">
          <div class="avatar" aria-hidden="true">{{ initials }}</div>
          <div class="profile-copy">
            <p class="eyebrow">{{ roleName }}</p>
            <h2>{{ email }}</h2>
            <p>Votre compte est protégé par votre adresse e-mail.</p>
          </div>
        </section>

        <section class="list-stack profile-links">
          <ion-button v-if="role === 'company'" expand="block" fill="outline" router-link="/statut-entreprise">
            Statut de mon entreprise
          </ion-button>
          <ion-button v-if="role === 'client'" expand="block" fill="outline" router-link="/annonces">
            Parcourir les annonces
          </ion-button>
          <AppButton color="danger" expand="block" @click="deconnexion">Se déconnecter</AppButton>
        </section>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useRouter } from 'vue-router';
import { IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/vue';
import { auth, db } from '@/firebase';
import { utilisateurCourant } from '@/auth';
import PageHeader from '@/components/PageHeader.vue';
import AppButton from '@/components/AppButton.vue';

const router = useRouter();
const email = ref('');
const role = ref('client');
const roleName = computed(() => (role.value === 'company' ? 'Loueur' : role.value === 'admin' ? 'Administration' : 'Client'));
const initials = computed(() => email.value.slice(0, 1).toUpperCase() || 'S');

onMounted(async () => {
  const user = await utilisateurCourant();
  email.value = user?.email ?? '';
  if (user?.uid) {
    if ((await getDoc(doc(db, 'admins', user.uid))).exists()) role.value = 'admin';
    else role.value = (await getDoc(doc(db, 'users', user.uid))).data()?.role ?? 'client';
  }
});

async function deconnexion() {
  await signOut(auth);
  await router.replace('/login');
}
</script>

<style scoped>
.profile-card {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-6);
  border-radius: var(--radius-card);
  background: var(--swifty-surface);
  box-shadow: var(--shadow-card);
}

.avatar {
  display: grid;
  width: 64px;
  height: 64px;
  flex: 0 0 64px;
  place-items: center;
  border-radius: var(--radius-round);
  background: var(--swifty-amber);
  color: var(--swifty-ink);
  font-size: 28px;
  font-weight: 750;
}

.profile-copy {
  min-width: 0;
}

.profile-copy h2 {
  overflow-wrap: anywhere;
  margin: 0;
  font-size: 16px;
}

.profile-copy p:last-child {
  margin-bottom: 0;
  font-size: 12px;
}

.profile-links {
  margin-top: var(--space-6);
}
</style>
