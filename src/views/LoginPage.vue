<template>
  <ion-page>
    <ion-content :fullscreen="true" class="connexion-page">
      <div class="connexion">
        <aside class="panneau-marque">
          <div class="marque"><span class="symbole" aria-hidden="true">S</span><strong>SwiftyCar</strong></div>
          <div class="promesse">
            <p class="sur-titre">LE BON TRAJET COMMENCE ICI</p>
            <h2>Trouvez la voiture qu’il vous faut.</h2>
            <p>Comparez les offres de loueurs près de vous et choisissez en toute confiance.</p>
            <div class="promesse-points"><span>Loueurs vérifiés</span><span>Devis privés</span><span>Prix en Ariary</span></div>
          </div>
          <footer><span>© SwiftyCar</span><span>Madagascar</span></footer>
        </aside>

        <main class="panneau-formulaire">
          <section class="formulaire form-panel">
            <p class="sur-titre">BON RETOUR</p>
            <h1>Connexion</h1>
            <p class="intro">Connectez-vous pour suivre vos demandes et vos offres.</p>

            <form novalidate @submit.prevent="connecter">
              <div class="champ" :class="{ invalide: erreurs.email }">
                <label for="email">Adresse e-mail</label>
                <input id="email" v-model.trim="email" type="email" inputmode="email" autocomplete="username"
                  placeholder="nom@entreprise.mg" :disabled="chargement" :aria-invalid="Boolean(erreurs.email)"
                  :aria-describedby="erreurs.email ? 'email-erreur' : undefined" @input="effacerErreur('email')" />
                <p v-if="erreurs.email" id="email-erreur" class="erreur-champ" role="alert">{{ erreurs.email }}</p>
              </div>

              <div class="champ">
                <div class="label-rangee">
                  <label for="mot-de-passe">Mot de passe</label>
                  <div class="actions-mot-de-passe">
                    <button type="button" class="lien discret oubli" :disabled="chargement || reinitialisationEnCours"
                      @click="reinitialiserMotDePasse">Mot de passe oublié ?</button>
                    <button type="button" class="lien discret" @click="afficherMotDePasse = !afficherMotDePasse">
                      {{ afficherMotDePasse ? 'Masquer' : 'Afficher' }}
                    </button>
                  </div>
                </div>
                <input id="mot-de-passe" v-model="motDePasse" :type="afficherMotDePasse ? 'text' : 'password'"
                  autocomplete="current-password" placeholder="Saisir votre mot de passe" :disabled="chargement"
                  :aria-invalid="Boolean(erreurs.motDePasse)"
                  :aria-describedby="erreurs.motDePasse ? 'mot-de-passe-erreur' : undefined"
                  @input="effacerErreur('motDePasse')" />
                <p v-if="erreurs.motDePasse" id="mot-de-passe-erreur" class="erreur-champ" role="alert">{{ erreurs.motDePasse }}</p>
              </div>

              <p v-if="erreurConnexion" class="erreur-connexion" role="alert">{{ erreurConnexion }}</p>
              <p v-if="messageReinitialisation" class="message-reinitialisation" role="status">{{ messageReinitialisation }}</p>
              <button class="action" type="submit" :disabled="chargement" :aria-busy="chargement">
                <span v-if="chargement" class="indicateur" aria-hidden="true"></span>
                {{ chargement ? 'Connexion en cours…' : 'Se connecter' }}
              </button>
            </form>

            <div class="creation-compte">
              <span>Pas encore de compte ?</span>
              <router-link to="/inscription" class="lien">Créer un compte</router-link>
            </div>
            <p class="note-securite">Connectez-vous avec l’adresse e-mail utilisée lors de votre inscription.</p>
          </section>
          <footer class="pied-desktop"><span>Besoin d’aide ? <a href="mailto:support@swiftycar.mg">support@swiftycar.mg</a></span><span>Version 1.0</span></footer>
        </main>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { IonContent, IonPage } from '@ionic/vue'
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth'

import { auth } from '@/firebase'

const router = useRouter()
const email = ref('')
const motDePasse = ref('')
const afficherMotDePasse = ref(false)
const chargement = ref(false)
const reinitialisationEnCours = ref(false)
const messageReinitialisation = ref('')
const erreurConnexion = ref('')
const erreurs = reactive({ email: '', motDePasse: '' })

function effacerErreur(champ: 'email' | 'motDePasse') {
  erreurs[champ] = ''
  erreurConnexion.value = ''
  messageReinitialisation.value = ''
}

async function reinitialiserMotDePasse() {
  erreurs.email = email.value ? '' : 'Saisissez votre adresse e-mail pour recevoir un lien.'
  messageReinitialisation.value = ''
  if (erreurs.email) return

  reinitialisationEnCours.value = true
  try {
    await sendPasswordResetEmail(auth, email.value)
    messageReinitialisation.value = 'Si un compte correspond à cette adresse, un lien de réinitialisation a été envoyé.'
  } catch {
    messageReinitialisation.value = 'Impossible d’envoyer le lien. Vérifiez l’adresse e-mail et votre connexion.'
  } finally {
    reinitialisationEnCours.value = false
  }
}

async function connecter() {
  erreurs.email = email.value ? '' : 'Saisissez votre adresse e-mail pour vous connecter.'
  erreurs.motDePasse = motDePasse.value ? '' : 'Saisissez votre mot de passe.'
  erreurConnexion.value = ''
  if (erreurs.email || erreurs.motDePasse) return

  chargement.value = true
  try {
    await signInWithEmailAndPassword(auth, email.value, motDePasse.value)
    await router.replace('/home')
  } catch (e: unknown) {
    const code = typeof e === 'object' && e !== null && 'code' in e ? String(e.code) : ''
    if (code === 'auth/invalid-email') erreurs.email = 'Saisissez une adresse e-mail valide.'
    else if (code === 'auth/network-request-failed') erreurConnexion.value = 'Connexion impossible. Vérifiez votre accès à Internet.'
    else erreurConnexion.value = 'L’adresse e-mail ou le mot de passe est incorrect. Vérifiez vos informations, puis réessayez.'
  } finally {
    chargement.value = false
  }
}
</script>

<style scoped>
.connexion-page {
  --background: var(--swifty-page);
}

.connexion {
  display: grid;
  min-height: 100%;
  grid-template-columns: minmax(320px, 42%) 1fr;
  color: var(--swifty-ink);
}

.panneau-marque {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  padding: var(--space-8);
  border-radius: 0 var(--radius-panel) var(--radius-panel) 0;
  background: var(--swifty-navy);
  color: white;
}

.marque {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-size: 16px;
}

.symbole {
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border-radius: var(--radius-round);
  background: var(--swifty-amber);
  color: var(--swifty-ink);
  font-size: 22px;
  font-weight: 800;
}

.promesse {
  max-width: 420px;
  margin: auto 0;
}

.sur-titre {
  color: var(--swifty-amber);
  font-size: 12px;
  font-weight: 750;
  letter-spacing: 0.08em;
}

.promesse h2 {
  margin: var(--space-2) 0;
  color: white;
  font-size: 28px;
}

.promesse p:not(.sur-titre) {
  color: #e1e8f1;
  font-size: 16px;
}

.promesse-points {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-6);
}

.promesse-points span {
  padding: var(--space-2) var(--space-3);
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: var(--radius-round);
  color: white;
  font-size: 12px;
}

.panneau-marque > footer {
  display: flex;
  justify-content: space-between;
  color: #e1e8f1;
  font-size: 12px;
}

.panneau-formulaire {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  justify-content: center;
  padding: var(--space-8);
}

.formulaire {
  width: min(440px, 100%);
  margin: auto;
  padding: var(--space-8);
}

.formulaire h1 {
  margin: 0;
}

.intro {
  margin: var(--space-2) 0 var(--space-6);
  font-size: 14px;
}

.champ {
  display: flex;
  flex-direction: column;
}

.champ + .champ {
  margin-top: var(--space-4);
}

label {
  margin-bottom: var(--space-2);
  color: var(--swifty-ink);
  font-size: 14px;
  font-weight: 650;
}

.label-rangee {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
}

.actions-mot-de-passe {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--space-2);
}

input {
  width: 100%;
  min-height: 52px;
  padding: 0 var(--space-4);
  border: 1px solid var(--swifty-border);
  border-radius: var(--radius-field);
  background: white;
  color: var(--swifty-ink);
  font: inherit;
  font-size: 14px;
}

input::placeholder {
  color: var(--swifty-muted);
}

input:focus-visible {
  border-color: var(--swifty-navy);
  outline: 3px solid rgb(16 41 77 / 14%);
}

.champ.invalide input {
  border-color: var(--swifty-danger);
}

.erreur-champ,
.erreur-connexion {
  margin: var(--space-2) 0 0;
  color: var(--swifty-danger);
  font-size: 12px;
}

.erreur-connexion {
  border-radius: var(--radius-field);
  background: var(--swifty-danger-soft);
  padding: var(--space-3);
}

.lien {
  color: var(--swifty-navy);
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: var(--space-1);
}

.discret {
  min-height: 48px;
  padding: var(--space-2);
  border: 0;
  border-radius: var(--radius-badge);
  background: transparent;
  color: var(--swifty-navy);
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  font-weight: 650;
}

.action {
  display: flex;
  width: 100%;
  min-height: 52px;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  margin-top: var(--space-6);
  border: 0;
  border-radius: var(--radius-field);
  background: var(--swifty-amber);
  color: var(--swifty-ink);
  cursor: pointer;
  font: inherit;
  font-weight: 700;
}

.action:disabled {
  cursor: wait;
  opacity: 0.75;
}

.indicateur {
  width: 17px;
  height: 17px;
  border: 2px solid rgb(23 32 51 / 28%);
  border-top-color: var(--swifty-ink);
  border-radius: var(--radius-round);
  animation: tourner 0.8s linear infinite;
}

@keyframes tourner {
  to { transform: rotate(360deg); }
}

.creation-compte {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  margin-top: var(--space-6);
  padding-top: var(--space-4);
  border-top: 1px solid var(--swifty-border);
  color: var(--swifty-muted);
  font-size: 14px;
}

.note-securite {
  margin-bottom: 0;
  font-size: 12px;
}

.message-reinitialisation {
  border-radius: var(--radius-field);
  background: var(--swifty-success-soft);
  color: var(--swifty-success);
  padding: var(--space-3);
  font-size: 12px;
}

@media (max-width: 700px) {
  .connexion {
    display: block;
  }

  .panneau-marque {
    min-height: auto;
    padding: max(var(--space-6), env(safe-area-inset-top)) var(--space-6) var(--space-8);
    border-radius: 0 0 var(--radius-panel) var(--radius-panel);
  }

  .promesse {
    margin-top: var(--space-6);
  }

  .promesse h2 {
    font-size: 22px;
  }

  .promesse p:not(.sur-titre) {
    margin-bottom: 0;
    font-size: 14px;
  }

  .promesse-points,
  .panneau-marque > footer {
    display: none;
  }

  .panneau-formulaire {
    min-height: auto;
    padding: 0 var(--space-4) var(--space-6);
  }

  .formulaire {
    position: relative;
    margin: calc(-1 * var(--space-4)) auto 0;
    padding: var(--space-6);
  }
}

@media (max-width: 380px) {
  .actions-mot-de-passe {
    gap: 0;
  }

  .creation-compte {
    flex-wrap: wrap;
    font-size: 12px;
  }
}
</style>
