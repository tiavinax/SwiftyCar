# SwiftyCar

SwiftyCar met en relation les clients et les loueurs de voitures à Madagascar. Le MVP permet à un client de publier un trajet, de comparer les devis privés de loueurs validés, puis d’en accepter un. Le téléphone reste dans un document séparé et n’est visible qu’au client et au loueur choisi.

## Prérequis

- Node.js 22 ou version compatible avec Vite 8
- Java 21 et Gradle pour la compilation Android
- Firebase CLI pour les émulateurs locaux

## Lancer la démo

```bash
npm install
cp .env.example .env
npm run emulators
```

Dans un second terminal :

```bash
npm run seed:demo
npm run dev
```

Comptes créés par le script, mot de passe `demo1234` : `client@demo.test`, `agence-a@demo.test`, `agence-b@demo.test` et `attente@demo.test`. Le script crée un admin, un client, deux entreprises validées et une entreprise en attente.

Le projet utilise les émulateurs Auth (`127.0.0.1:9098`) et Firestore (`127.0.0.1:8085`) avec le projet `demo-swiftycar`. L’interface de l’émulateur est disponible sur le port 4000.

## Vérifications

```bash
npm run lint
npm run test:unit
npm run test:rules
npm run build
```

## Parcours inclus

- Inscription avec rôle client ou entreprise, sans attribution possible du rôle admin.
- Validation d’entreprise, demandes de trajet et contact privé.
- Ajout de véhicule avec photo JPEG compressée sous 200 Ko.
- Devis privés, comparaison, acceptation atomique et notification locale pendant que l’application écoute.
- Première base d’annonces publiques modérées, d’administration et de question/réponse.

Les notifications ne sont pas garanties lorsque l’application est fermée. F22 met en cache localement les dernières demandes et les devis consultés avec SQLite sur Android ; les données en cache restent en lecture seule. La synchronisation et la vérification sur appareil restent à faire. Les fonctionnalités F23 à F25 ne sont pas dans le MVP. Le déploiement n’est pas configuré.

## APK Android

Depuis une machine où Android SDK, Java 21 et Gradle sont configurés :

```bash
npm run build
npx cap sync android
cd android && ./gradlew assembleDebug
```

L’APK debug est normalement généré dans `android/app/build/outputs/apk/debug/app-debug.apk`. `android/` reste hors des fichiers modifiables par Codex dans cet environnement ; la synchronisation et la génération doivent donc être exécutées localement.

Les étapes Firebase restantes sont détaillées dans [`docs/CONFIGURATION_A_FAIRE.md`](docs/CONFIGURATION_A_FAIRE.md).
