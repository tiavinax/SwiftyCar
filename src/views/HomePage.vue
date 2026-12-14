<template>
  <ion-page>
    <ion-content>
      <main class="welcome-page">
        <div class="brand"><span class="brand-mark" aria-hidden="true">S</span><strong>SwiftyCar</strong></div>
        <section class="welcome-hero">
          <p class="eyebrow">VOS TRAJETS, EN TOUTE SIMPLICITÉ</p>
          <h1>Trouvez le bon véhicule pour votre prochain trajet.</h1>
          <p>Comparez les offres de loueurs vérifiés à Madagascar, échangez en privé et choisissez le devis qui vous convient.</p>
          <div class="hero-actions">
            <ion-button class="button-secondary" router-link="/inscription">Créer un compte</ion-button>
            <ion-button fill="outline" router-link="/login">Se connecter</ion-button>
          </div>
        </section>
        <section class="welcome-feature">
          <div class="feature-icon" aria-hidden="true"><ion-icon :icon="carOutline" /></div>
          <div><h2>Comparez en toute confiance</h2><p>Les entreprises sont validées et votre numéro reste privé jusqu’à votre choix.</p></div>
        </section>
        <ion-button fill="clear" router-link="/annonces">Explorer les annonces</ion-button>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonButton, IonContent, IonIcon, IonPage } from '@ionic/vue';
import { carOutline } from 'ionicons/icons';
</script>

<style scoped>
.welcome-page {
  min-height: 100%;
  padding: max(var(--space-6), env(safe-area-inset-top)) var(--space-6) var(--space-8);
}

.brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  color: var(--swifty-navy);
  font-size: 16px;
}

.brand-mark {
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border-radius: var(--radius-round);
  background: var(--swifty-amber);
  font-size: 22px;
  font-weight: 800;
}

.welcome-hero {
  margin-top: 18vh;
}

h1 {
  max-width: 560px;
  margin: var(--space-2) 0 var(--space-4);
}

.welcome-hero > p:not(.eyebrow) {
  max-width: 500px;
  font-size: 16px;
}

.hero-actions {
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-6);
}

.welcome-feature {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  margin-top: var(--space-8);
  padding: var(--space-4);
  border-radius: var(--radius-card);
  background: var(--swifty-surface);
  box-shadow: var(--shadow-card);
}

.feature-icon {
  display: grid;
  width: 52px;
  height: 52px;
  flex: 0 0 52px;
  place-items: center;
  border-radius: var(--radius-field);
  background: var(--swifty-info-soft);
  color: var(--swifty-navy);
  font-size: 24px;
}

.welcome-feature h2 {
  margin: 0;
  font-size: 16px;
}

.welcome-feature p {
  margin-bottom: 0;
  font-size: 12px;
}

@media (min-width: 700px) {
  .welcome-page {
    width: min(100%, 760px);
    margin-inline: auto;
  }

  .hero-actions {
    display: flex;
  }
}
</style>
