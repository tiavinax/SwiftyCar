<template>
  <ion-page>
    <ion-header class="auth-header"
      ><ion-toolbar
        ><ion-buttons slot="start"><ion-back-button default-href="/login" /></ion-buttons
        ><ion-title>Créer un compte</ion-title></ion-toolbar
      ></ion-header
    >
    <ion-content class="ion-padding">
      <main class="formulaire auth-form-panel">
        <p class="sur-titre">REJOIGNEZ SWIFTYCAR</p>
        <h1>Créer mon compte</h1>
        <p class="intro">Comparez des devis ou répondez aux demandes de location.</p>
        <form @submit.prevent="inscrire">
          <ion-select v-model="role" label="Je suis" label-placement="stacked" fill="outline" :disabled="chargement">
            <ion-select-option value="client">Un client</ion-select-option
            ><ion-select-option value="company">Un loueur</ion-select-option>
          </ion-select>
          <template v-if="role === 'company'">
            <ion-input
              v-model="nom"
              class="espace-champ"
              label="Nom de l’entreprise ou du loueur"
              label-placement="stacked"
              fill="outline"
              required
            />
            <ion-select v-model="type" class="espace-champ" label="Type" label-placement="stacked" fill="outline"
              ><ion-select-option value="agence">Agence</ion-select-option
              ><ion-select-option value="particulier">Particulier avec chauffeur</ion-select-option></ion-select
            >
            <ion-input
              v-model="ville"
              class="espace-champ"
              label="Ville"
              label-placement="stacked"
              fill="outline"
              required
            />
            <ion-input
              v-model="telephone"
              class="espace-champ"
              label="Téléphone"
              label-placement="stacked"
              fill="outline"
              type="tel"
              required
            />
          </template>
          <AppField
            v-model="email"
            class="espace-champ"
            type="email"
            label="Adresse e-mail"
            inputmode="email"
            required
          />
          <AppField
            v-model="motDePasse"
            class="espace-champ"
            type="password"
            label="Mot de passe (6 caractères minimum)"
            required
            :minlength="6"
          />
          <p v-if="erreur" class="erreur" role="alert">{{ erreur }}</p>
          <ion-button class="action" type="submit" expand="block" :disabled="chargement">{{
            chargement ? 'Création en cours…' : 'Créer mon compte'
          }}</ion-button>
        </form>
        <p class="lien-compte">Vous avez déjà un compte ? <router-link to="/login">Se connecter</router-link></p>
      </main>
    </ion-content>
  </ion-page>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonPage,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import { creerCompte } from '@/services/comptes';
import AppField from '@/components/AppField.vue';

const router = useRouter();
const role = ref<'client' | 'company'>('client');
const type = ref<'agence' | 'particulier'>('agence');
const nom = ref('');
const ville = ref('');
const telephone = ref('');
const email = ref('');
const motDePasse = ref('');
const chargement = ref(false);
const erreur = ref('');
async function inscrire() {
  erreur.value = '';
  chargement.value = true;
  try {
    await creerCompte({
      email: email.value,
      motDePasse: motDePasse.value,
      role: role.value,
      entreprise:
        role.value === 'company'
          ? { nom: nom.value.trim(), type: type.value, ville: ville.value.trim(), telephone: telephone.value.trim() }
          : undefined,
    });
    await router.replace(role.value === 'company' ? '/statut-entreprise' : '/mes-demandes');
  } catch (e: unknown) {
    const code = typeof e === 'object' && e !== null && 'code' in e ? String(e.code) : '';
    const messages: Record<string, string> = {
      'auth/email-already-in-use': 'Cette adresse e-mail est déjà utilisée.',
      'auth/invalid-email': 'Adresse e-mail invalide.',
      'auth/weak-password': 'Le mot de passe doit contenir au moins 6 caractères.',
      'auth/network-request-failed': 'Connexion impossible. Vérifiez votre accès à Internet.',
    };
    erreur.value = messages[code] ?? 'La création du compte a échoué. Vérifiez les champs et réessayez.';
  } finally {
    chargement.value = false;
  }
}
</script>
<style scoped>
.formulaire {
  width: min(100%, 480px);
  margin: var(--space-8) auto;
}
.sur-titre {
  color: var(--swifty-info);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
}
h1 {
  margin: var(--space-2) 0;
  color: var(--swifty-ink);
  font-size: 28px;
}
.intro {
  margin: 0 0 var(--space-6);
  color: var(--swifty-muted);
  line-height: 1.5;
}
.espace-champ {
  margin-top: var(--space-4);
}
.action {
  margin-top: var(--space-6);
}
.erreur {
  color: var(--swifty-danger);
}
.lien-compte {
  margin-top: var(--space-6);
  text-align: center;
}
</style>
