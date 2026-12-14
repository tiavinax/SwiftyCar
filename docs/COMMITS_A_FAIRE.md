# Commits à faire

La reprise a commencé avec un arbre propre sur `feature/platforme`, à la même révision que `develop`. L’index Git est en lecture seule dans cet environnement, donc les changements ci-dessous restent à commiter localement, séparément par fonctionnalité :

```bash
git add src/router/index.ts src/views/DemandesOuvertesPage.vue src/services/suite.ts
git commit -m "Annonces et questions : compléter le parcours entreprise (F16-F21)"

git add package.json package-lock.json src/services/cacheLocal.ts src/services/marketplace.ts README.md docs/CONFIGURATION_A_FAIRE.md docs/JOURNAL.md
git commit -m "Cache : demandes et devis hors ligne avec SQLite (F22)"

git add src/firebase.ts tests/rules.test.mjs
git commit -m "Emulateur : aligner le port Firestore sur 8085"
```

Historique des fonctionnalités déjà présentes avant cette reprise :

1. `Comptes : rôles et profils entreprise (F01-F04)`
2. `Demandes : publication et consultation (F05-F06)`
3. `Véhicules : ajout avec photo compressée (F07-F08)`
4. `Devis : envoi privé, comparaison et décision (F09-F12)`
5. `Notifications et états réseau (F13-F15)`
6. `Suite : annonces et cache local (F16-F22)`
