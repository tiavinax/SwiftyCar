<template>
  <ion-page>
    <ion-content :fullscreen="true" class="connexion-page">
      <div class="connexion">
        <aside class="panneau-marque">
          <div class="marque"><span class="symbole" aria-hidden="true">S</span><strong>SwiftyCar</strong></div>
          <div class="promesse">
            <h2>La flotte de votre agence, suivie au quotidien.</h2>
            <p>Voitures, entretiens et échéances au même endroit — consultables même sans connexion après synchronisation.</p>
          </div>
          <div class="aperçu" aria-label="Exemple de véhicules de la flotte">
            <div class="aperçu-entete"><span>Aperçu de la flotte</span><span>Prix / jour</span></div>
            <div class="ligne"><span><b>Toyota Hilux</b><small>4521 TBA · 2019</small></span><span>250 000 Ar</span><em class="disponible">Disponible</em></div>
            <div class="ligne"><span><b>Hyundai Tucson</b><small>1187 TBE · 2021</small></span><span>220 000 Ar</span><em class="loue">En location</em></div>
            <div class="ligne"><span><b>Suzuki Swift</b><small>7302 TBC · 2018</small></span><span>120 000 Ar</span><em class="entretien">En entretien</em></div>
          </div>
          <footer><span>© 2026 SwiftyCar</span><span>Antananarivo, Madagascar</span></footer>
        </aside>

        <main class="panneau-formulaire">
          <section class="formulaire">
            <h1>Connexion</h1>
            <p class="intro">Accédez à l’espace de gestion de votre agence.</p>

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
              <span>Nouvelle agence de location ?</span>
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
.connexion-page { --background: #fff; }
.connexion { min-height: 100%; display: grid; grid-template-columns: minmax(380px, 42%) 1fr; color: #16243a; font-family: 'IBM Plex Sans', Arial, sans-serif; }
.panneau-marque { position: relative; display: flex; flex-direction: column; min-height: 100vh; padding: 56px 64px; color: #fff; background: #102b50; }
.marque { display: flex; align-items: center; gap: 10px; font-size: 19px; }
.marque strong { font-weight: 600; }
.symbole { display: grid; width: 30px; height: 30px; place-items: center; border: 1px solid #fff; color: #d99a2b; font-size: 17px; }
.promesse { margin-top: auto; max-width: 470px; }
.promesse h2 { margin: 0; font-size: clamp(30px, 3vw, 38px); line-height: 1.18; }
.promesse p { margin: 18px 0 0; color: #d2dce9; font-size: 16px; line-height: 1.55; }
.aperçu { margin-top: 48px; border: 1px solid #405777; }
.aperçu-entete, .ligne { display: grid; grid-template-columns: minmax(0, 1fr) 105px 105px; align-items: center; gap: 12px; padding: 12px 16px; border-bottom: 1px solid #344d70; }
.aperçu-entete { color: #b9c8da; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; }
.aperçu-entete span:last-child { grid-column: 2 / 4; text-align: right; }
.ligne:last-child { border-bottom: 0; }
.ligne > span:nth-child(2) { color: #e4eaf1; font-size: 12px; text-align: right; white-space: nowrap; }
.ligne b, .ligne small { display: block; }
.ligne b { font-size: 13px; font-weight: 500; }
.ligne small { margin-top: 4px; color: #a8b8cc; font-size: 11px; }
.ligne em { font-size: 12px; font-style: normal; text-align: right; white-space: nowrap; }
.disponible { color: #a8d7b8; }.loue { color: #b9cbe4; }.entretien { color: #f0c77a; }
.panneau-marque > footer { display: flex; justify-content: space-between; margin-top: 56px; color: #a8b8cc; font-size: 12px; }
.panneau-formulaire { position: relative; display: flex; min-height: 100vh; flex-direction: column; }
.formulaire { width: min(420px, calc(100% - 48px)); margin: auto; }
h1 { margin: 0; color: #16243a; font-size: 30px; line-height: 1.25; }
.intro { margin: 8px 0 32px; color: #475569; font-size: 16px; line-height: 1.5; }
.champ { display: flex; flex-direction: column; }
.champ + .champ { margin-top: 20px; }
label { margin-bottom: 8px; color: #16243a; font-size: 14px; font-weight: 600; }
.label-rangee { display: flex; justify-content: space-between; align-items: baseline; }
.actions-mot-de-passe { display: flex; gap: 14px; }
input { width: 100%; height: 48px; padding: 0 14px; border: 1px solid #c5cdd8; border-radius: 2px; background: #fff; color: #16243a; font: inherit; font-size: 16px; }
input::placeholder { color: #8a96a8; }
input:focus { border-color: #102b50; outline: 3px solid rgb(16 43 80 / 14%); }
input:disabled { background: #f1f4f7; }
.champ.invalide input { border-color: #b42318; }
.erreur-champ, .erreur-connexion { margin: 7px 0 0; color: #a1261b; font-size: 13px; line-height: 1.4; }
.erreur-connexion { margin: 18px 0 0; padding: 12px 14px; border: 1px solid #f1b8b2; background: #fef3f2; }
.lien { color: #102b50; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
.discret { align-self: flex-start; margin-bottom: 8px; padding: 0; border: 0; background: transparent; cursor: pointer; font: inherit; font-size: 13px; }
.action { display: flex; width: 100%; min-height: 48px; align-items: center; justify-content: center; gap: 10px; margin-top: 28px; border: 1px solid #102b50; border-radius: 2px; background: #102b50; color: #fff; cursor: pointer; font: inherit; font-weight: 600; }
.action:hover { background: #0b2140; }
.action:disabled { cursor: wait; opacity: .8; }
.indicateur { width: 17px; height: 17px; border: 2px solid #b9c8da; border-top-color: #fff; border-radius: 50%; animation: tourner .8s linear infinite; }
@keyframes tourner { to { transform: rotate(360deg); } }
.creation-compte { display: flex; align-items: baseline; gap: 8px; margin-top: 32px; padding-top: 24px; border-top: 1px solid #e3e8ee; color: #475569; font-size: 14px; }
.note-securite { margin-top: 18px; color: #64748b; font-size: 13px; line-height: 1.5; }
.message-reinitialisation { margin: 16px 0 0; color: #23553a; font-size: 13px; line-height: 1.45; }
.pied-desktop { display: flex; justify-content: space-between; padding: 24px 48px; color: #64748b; font-size: 12px; }
.pied-desktop a { color: #102b50; font-weight: 600; }
@media (max-width: 800px) {
  .connexion { display: block; }
  .panneau-marque { min-height: 176px; height: 176px; padding: 24px 24px 18px; }
  .promesse { display: block; margin-top: 14px; }
  .promesse h2, .aperçu, .panneau-marque > footer { display: none; }
  .promesse p { margin: 0; font-size: 14px; }
  .panneau-formulaire { min-height: calc(100vh - 176px); padding: 0 0 24px; }
  .formulaire { margin: 24px auto; }
  h1 { font-size: 26px; }
  .intro { margin-bottom: 20px; font-size: 15px; }
  .champ + .champ { margin-top: 16px; }
  .oubli { display: none; }
  input { height: 52px; }
  .action { min-height: 52px; margin-top: 22px; }
  .creation-compte { margin-top: 24px; padding-top: 18px; justify-content: center; flex-wrap: wrap; }
  .pied-desktop { display: none; }
}
@media (max-width: 390px) {
  .formulaire { width: calc(100% - 40px); }
  .creation-compte { font-size: 13px; }
}
</style>
