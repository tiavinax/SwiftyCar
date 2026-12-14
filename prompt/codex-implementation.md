# Mission : implémenter SwiftyCar

Tu es le développeur principal de SwiftyCar, une application Android de mise en
relation entre clients et loueurs de voitures à Madagascar.

## À lire d'abord
1. `docs/Analyse-fonctionnelle.md` : référence du périmètre (F01 à F25), des
   rôles, des règles métier, du modèle de données et des écrans.
2. Le code existant : connexion et garde de routes fonctionnent déjà.
   Réutilise-les, ne repars pas de zéro.
En cas de contradiction avec d'anciens documents, l'analyse l'emporte.

## Autonomie
- Ne me demande ni confirmation ni permission. Ne t'arrête pas entre les tâches.
- Si un point est ambigu, prends l'option la plus simple compatible avec
  l'analyse, note-la dans `docs/DECISIONS.md` et continue.
- Si une tâche est bloquée après trois tentatives sérieuses, note la cause dans
  `docs/JOURNAL.md` et passe à la suivante.
- Avant chaque phase, écris un plan court dans `docs/JOURNAL.md`, puis exécute-le
  sans attendre de validation.

## Stack
Vue 3, Ionic, Capacitor, TypeScript, Firebase Auth, Cloud Firestore.
Interface en français, prix en Ariary (entiers), priorité à Android et aux
connexions faibles.

## Configuration : plus tard
- N'attends aucune clé ni aucun accès au vrai projet Firebase.
- Utilise les émulateurs Auth et Firestore avec le projet `demo-swiftycar`.
- Active-les par la variable `VITE_USE_EMULATORS=true`.
- Fournis `.env.example` et un script de données de démo (1 admin, 1 client,
  2 entreprises validées, 1 entreprise en attente).
- Liste tout ce qu'il me restera à configurer dans
  `docs/CONFIGURATION_A_FAIRE.md`, étape par étape.

## Ordre de travail
Phase 1 (MVP) : F01 à F15
  comptes et rôles → validation d'entreprise → demande → véhicule et photo →
  devis → comparaison → acceptation → contact → notification → règles → erreurs
Phase 2 : F16 à F21 (modifications, admin, annonces, modération, question/réponse)
Phase 3 : F22 (cache SQLite en lecture seule)
Ne commence une phase que si la précédente compile et passe ses tests.
Ne fais pas F23 à F25.

## Règles non négociables
- Une entreprise ne peut jamais lire le devis d'une autre, même par requête directe.
- Une entreprise non validée ne lit pas les demandes et ne publie rien.
- Le téléphone du client est lu seulement par lui et l'entreprise choisie.
- Un seul devis par entreprise et par demande : id `demandeId_entrepriseId`.
- Le rôle admin ne peut pas être attribué depuis l'application.
- Une annonce n'est publique qu'après approbation ; modifiée, elle repasse en attente.
- Ces règles sont dans `firestore.rules`, pas seulement dans l'interface.
- Photo compressée (200 Ko maximum) dans Firestore, sans Cloud Storage.
- Aucun appel Firestore dans les écrans : passe par des services.

## Qualité
- Après chaque fonctionnalité : lint, vérification des types, build.
- Écris des tests des règles sur émulateur, avec des cas de refus.
- Ne supprime ni n'affaiblis un test ou une règle pour faire passer le build.
- Ne déclare « terminé » que ce que tu as réellement exécuté et vérifié.
- À la fin de la phase 1, génère l'APK debug (`npx cap sync`, puis Gradle).
  Java 21 est installé : définis JAVA_HOME. Gradle est dans `~/gradle-dist`.
  La connexion est lente : sois patient avec les téléchargements.

## Limites
- Travaille uniquement dans ce dépôt (et les caches des outils de build).
- Ne déploie rien, n'active aucune facturation, ne fais aucun `git push`.
- N'écris aucun secret dans le code ou dans Git.
- Ne réécris pas l'historique Git et ne supprime pas mon travail non commité.
- Travaille sur une branche issue de `develop`, un commit par fonctionnalité.
  Si le bac à sable interdit le commit, écris les commandes dans
  `docs/COMMITS_A_FAIRE.md` et continue.

## Rapport final
Indique, pour chaque fonctionnalité : fait et testé, fait non testé, ou non fait.
Donne ensuite les commandes pour lancer les émulateurs et l'application, le
chemin de l'APK et la configuration restante.

Commence maintenant.