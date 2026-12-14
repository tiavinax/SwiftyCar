# Journal d'implémentation SwiftyCar

## Phase 1 — MVP F01 à F15

Plan : aligner les rôles et les collections Firestore sur l'analyse fonctionnelle, connecter les émulateurs, compléter les services et écrans du parcours demande → devis → choix, puis documenter les vérifications et la compilation Android. Le dépôt est déjà sur `feature/route-mes-locations` avec des changements non commités préexistants ; ils sont conservés pendant cette tâche.

État initial : le projet contient surtout l'ancien parcours de réservation de voitures. Les règles Firestore sont incomplètes pour le nouveau modèle et `README.md` est vide. `docs/Git.md` est disponible ; aucune consigne de branche supplémentaire ne s'applique.

## Phase 1 — état

Implémentation initiale des inscriptions, demandes, contact séparé, véhicules, devis et notifications. `npm run build` et `npm run test:unit` ont réussi. Les tests Firestore n'ont pas pu démarrer : le téléchargement du Firestore Emulator CLI est resté bloqué après une réponse HTTP 200 sans produire le JAR ; les premiers essais ont aussi rencontré le magasin de configuration non accessible et un port 8080 déjà occupé. La suite a été ajoutée (`npm run test:rules`) et le service est configuré sur le port 8085 pour une relance locale.

## Phase 2 — état

Écrans de statut d’entreprise, demandes ouvertes, véhicules, annonces publiques et modération admin ajoutés. Services disponibles pour annulation/retrait et l’échange question/réponse ; leur interface utilisateur n’est pas encore complète. Le cache SQLite F22 et l’APK debug restent à réaliser. La commande E2E a échoué car le navigateur Playwright Chromium n’est pas installé.

## Vérification finale

Le dépôt interdit de modifier `android/` et la génération Capacitor y écrit ; aucune synchronisation Android n’a donc été lancée. Les commits par fonctionnalité sont consignés dans `docs/COMMITS_A_FAIRE.md`, car le dépôt était déjà sale sur une branche feature non issue directement de `develop`.
