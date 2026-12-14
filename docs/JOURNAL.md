# Journal d'implémentation SwiftyCar

## Phase 1 — MVP F01 à F15

Plan : aligner les rôles et les collections Firestore sur l'analyse fonctionnelle, connecter les émulateurs, compléter les services et écrans du parcours demande → devis → choix, puis documenter les vérifications et la compilation Android. Le dépôt est déjà sur `feature/route-mes-locations` avec des changements non commités préexistants ; ils sont conservés pendant cette tâche.

État initial : le projet contient surtout l'ancien parcours de réservation de voitures. Les règles Firestore sont incomplètes pour le nouveau modèle et `README.md` est vide. `docs/Git.md` est disponible ; aucune consigne de branche supplémentaire ne s'applique.

## Phase 1 — état

Implémentation initiale des inscriptions, demandes, contact séparé, véhicules, devis et notifications. `npm run build` et `npm run test:unit` ont réussi. Les tests Firestore n'ont pas pu démarrer : le téléchargement du Firestore Emulator CLI est resté bloqué après une réponse HTTP 200 sans produire le JAR ; les premiers essais ont aussi rencontré le magasin de configuration non accessible et un port 8080 déjà occupé. La suite a été ajoutée (`npm run test:rules`) et le service est configuré sur le port 8085 pour une relance locale.

## Phase 2 — état

Écrans de statut d’entreprise, demandes ouvertes, véhicules, annonces publiques et modération admin ajoutés. Services disponibles pour annulation/retrait et question/réponse ; à la vérification de reprise, l’interface entreprise pour répondre à une question et la route des annonces manquaient et ont été ajoutées. Le cache SQLite F22 a été ajouté lors de la reprise. La commande E2E a échoué car le navigateur Playwright Chromium n’est pas installé.

## Vérification finale

Le dépôt interdit de modifier `android/` et la génération Capacitor y écrit ; aucune synchronisation Android n’a donc été lancée. Les commits par fonctionnalité sont consignés dans `docs/COMMITS_A_FAIRE.md`, car le dépôt était déjà sale sur une branche feature non issue directement de `develop`.

## Reprise — état vérifié

Avant reprise, `git status --short` était vide et `HEAD` était `93d60ef` (`feature/platforme`, également présent sur `develop`). Les commits précédents contiennent déjà les services et écrans du parcours demande/devis, annonces/modération, ainsi que les actions annuler/retirer et question/réponse. L’écran client permettait déjà de poser une question ; l’écran entreprise ne permettait pas encore de l’afficher ni d’y répondre.

Le cache F22 était réellement absent : pas de dépendance SQLite ni de service local. Plan de phase 3 : ajouter SQLite Capacitor, mettre en cache les dernières demandes et les devis séparément par utilisateur, lire ce cache si Firestore est indisponible, puis exécuter les vérifications web/règles disponibles. La synchronisation Capacitor et l’APK ne sont pas exécutables ici, car la consigne du dépôt interdit toute écriture dans `android/`.

État : dépendance SQLite ajoutée et service de cache branché sur les lectures des demandes/devis. Le cache est local, en lecture seule pour les écrans, indexé par UID et ne contient pas le contact téléphonique. `npm run build` réussit ; les tests unitaires (1 test) et les règles Firestore passent. `npm run lint` passe ESLint et le contrôle TypeScript E2E, mais son contrôle Prettier global reste en échec à cause de neuf fichiers préexistants hors des changements de cette reprise.

Le premier test des règles a mis au jour un port Firestore (8080) incohérent avec `firebase.json` (8085) ; l’application et le test ont été corrigés. La synchronisation native et la vérification en mode avion sur l’APK restent à faire sur le poste Android.
