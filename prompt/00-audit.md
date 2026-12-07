# 00 - Audit de l'état actuel (lecture seule)

## Contexte
SwiftyCar : application mobile de location de voitures (Vue 3 + Ionic Vue + Capacitor + Firebase Auth + Firestore), projet pédagogique en binôme (Tiavina et Celina, ITU L3/S5).
Lis d'abord `AGENTS.md`, `README.md` (surtout sections 5, 7, 8, 9) et `docs/Maquette.png`.

Décisions de conception validées :
- Un seul rôle : le client. Les voitures sont ajoutées à la main dans la console Firebase.
- Page d'inscription dans l'app (e-mail et mot de passe) en plus de la connexion.
- Réservation : date de fin après date de début, pas de date passée, la voiture passe à `disponible: false`, pas de gestion de chevauchement.
- Pas de bouton d'annulation. Le statut `annulee` reste dans le contrat et s'affiche en pastille dans « Mes locations ».
- Prix total affiché sur la fiche : `prixParJour × nombre de jours`.
- Notification locale immédiate : « Réservation confirmée : {voiture} ». Elle n'apparaît que sur téléphone.
- Bouton de déconnexion dans la page Voitures.
- Données de démo : 6 voitures, dont 1 indisponible, prix en Ariary.
- Hors ligne : la liste déjà chargée reste visible grâce au cache Firestore. SQLite est souhaité pour pouvoir utiliser l'app sans connexion (à analyser, pas à installer).
- Textes de l'interface en français.

## Objectif
Produire un rapport d'audit `docs/Audit.md` qui dit, fonctionnalité par fonctionnalité, ce qui est fait, partiel, manquant ou non conforme. Tu ne corriges rien.

## Fichiers autorisés
- Lecture : tout le dépôt, sauf `.env`, `node_modules/`, `dist/`, `android/build/`.
- Écriture : uniquement `docs/Audit.md` (à créer).

## Fichiers interdits
- Ne jamais ouvrir, afficher ni modifier `.env`.
- Ne modifier aucun autre fichier : ni `src/`, ni `package.json`, ni `package-lock.json`, ni `android/`, ni `capacitor.config.ts`.
- Pas de `npm install`, pas de `npm audit fix`, pas de `./gradlew`, pas de commit.

## Étapes
1. Lis `package.json` pour connaître les scripts et les dépendances. Lis `docs/Git.md`, `docs/Tiavina.md`, `docs/Celina.md`, `docs/Todo.md` s'ils existent.
2. Inventorie `src/` : rôle de chaque fichier, taille, code mort ou doublons. Dis à quoi sert `HomePage.vue`, et s'il est dans le parcours prévu.
3. Compare le code au contrat du README (section 5) : noms de collections, champs, types (`prixParJour` number, `disponible` boolean) et signatures de `reserver`, `mesReservations`, `notifierReservation`. Liste chaque écart.
4. Pour chaque écran de `docs/Maquette.png` (connexion avec erreur, liste avec état vide, fiche avec voiture indisponible, mes locations avec état vide, notification, inscription), indique : présent / partiel / absent, avec le fichier et les lignes concernées.
5. Vérifie les règles de réservation, le prix total, la déconnexion, la garde de connexion (`meta.requiresAuth`) et l'usage de `utilisateurCourant()`.
6. Vérifie les conventions de la section 8 (`<script setup lang="ts">`, import des composants Ionic un par un, alias `@/`, accès Firestore dans `services/`, `try/catch` + `toastController`, textes en français) et les pièges de la section 9 (`??` et non `||`, `getDoc().exists()`).
7. Hors ligne : indique comment Firestore est initialisé (cache persistant ou non) et ce qui se passe aujourd'hui sans connexion pour la liste, la fiche, la réservation et « Mes locations ». Ne propose pas encore le code. Dis seulement où une base SQLite s'insérerait (`src/services/`), ce qu'elle stockerait, comment elle se synchroniserait avec Firestore, et ce qui manquerait pour `ionic serve` (navigateur). Une nouvelle dépendance est interdite sans accord : liste-la seulement.
8. Sécurité : vérifie que `.env` est dans `.gitignore`, qu'aucune clé n'est écrite en dur, et signale si des règles Firestore sont présentes dans le dépôt.
9. Tests : regarde `tests/` et `playwright.config.ts` (ce qui est couvert, ce qui manque).
10. Termine par une liste priorisée des tâches (P1 bloquant pour la démo, P2 important, P3 bonus), chacune assez petite pour devenir un fichier de `prompt/`, avec le fichier de suivi concerné (Tiavina ou Celina).

## Critères d'acceptation
- `docs/Audit.md` existe et contient : résumé en 10 lignes maximum, tableau « fonctionnalité / statut / preuve (fichier:ligne) », écarts au contrat, écrans de la maquette, hors ligne et SQLite, sécurité, tests, tâches priorisées.
- Chaque affirmation cite un fichier et une ligne. Rien n'est supposé : ce que tu ne peux pas vérifier est marqué « non vérifié ».
- Aucun autre fichier du dépôt n'a changé.

## Vérification
Lance seulement ce qui ne modifie rien, en lisant d'abord les scripts de `package.json` :
- le lint (`npm run lint` s'il existe) ;
- la vérification de types (`npx vue-tsc --noEmit`) ;
- `git status` doit n'afficher que `docs/Audit.md` comme nouveau fichier.
Reporte le résultat de chaque commande dans l'audit, y compris les erreurs.