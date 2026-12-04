# SwiftyCar

Application mobile de location de voitures (Vue + Ionic + Capacitor + Firebase).

## Sommaire

- **[1. Contexte](#1-contexte)**
- **[2. Stack technique](#2-stack-technique)**
- **[3. Lancer le projet](#3-lancer-le-projet)**
- **[4. Structure du projet](#4-structure-du-projet)**
- **[5. Contrat de données et de fonctions](#5-contrat-de-données-et-de-fonctions)**
- **[6. Répartition du travail](#6-répartition-du-travail)**
- **[7. Règles de travail (humains et agents IA)](#7-règles-de-travail-humains-et-agents-ia)**
- **[8. Conventions de code](#8-conventions-de-code)**
- **[9. Pièges connus](#9-pièges-connus)**
- **[10. Définition de « terminé »](#10-définition-de--terminé-)**

---

## 1. Contexte

Projet du cours de pratique mobile (ITU, L3/S5), réalisé en binôme par **Tiavina** et **Celina**. Date limite : **4 décembre 2026**.

Exigences du professeur :
- une **connexion** (authentification) ;
- une **liste** ;
- une **fiche** (détail d'un élément) ;
- une **notification** ;
- stack imposée : Vue + Ionic + Capacitor + Firebase + persistance NoSQL.

Nous avons choisi une application de **location de voitures** : l'utilisateur se connecte, voit la liste des voitures, ouvre la fiche d'une voiture, la réserve, et reçoit une notification de confirmation. Le résultat final doit être une **vraie application Android (APK)**, simple mais fonctionnelle.

Parcours de démonstration : connexion → liste → fiche → réservation → notification → « Mes locations ».

**[↑ Retour au sommaire](#sommaire)**

---

## 2. Stack technique

| Élément | Choix |
|---|---|
| Interface | Vue 3 (Composition API, `<script setup lang="ts">`) + Ionic Vue 9 |
| Application mobile | Capacitor 9 (Android) |
| Authentification | Firebase Auth (e-mail et mot de passe) |
| Base NoSQL | Cloud Firestore, avec cache local persistant (fonctionne hors ligne) |
| Notification | `@capacitor/local-notifications` (notification locale) |
| Outils | Vite, TypeScript, Node 24 (via nvm), Java 21 pour compiler l'APK |

**[↑ Retour au sommaire](#sommaire)**

---

## 3. Lancer le projet

```bash
git clone git@github.com:UTILISATEUR/SwiftyCar.git
cd SwiftyCar
git switch develop
cp .env.example .env     # puis remplir avec les valeurs reçues de Tiavina
npm install
ionic serve              # http://localhost:8100
```

Le fichier `.env` n'est **jamais** commité. Un agent ne doit ni l'afficher ni le modifier.

Compilation de l'APK (réservée à Tiavina, elle demande une installation Android locale) :

```bash
java21
npm run build
npx cap sync
cd android
./gradlew assembleDebug
```

**[↑ Retour au sommaire](#sommaire)**

---

## 4. Structure du projet

```text
SwiftyCar/
├── docs/
│   ├── Git.md          méthode de travail Git (À LIRE)
│   ├── Tiavina.md      tâches de Tiavina
│   ├── Celina.md       tâches de Celina (À LIRE)
│   └── Todo.md         liste globale des fonctionnalités
├── src/
│   ├── main.ts         démarrage de Vue et d'Ionic
│   ├── App.vue         ion-app + ion-router-outlet
│   ├── firebase.ts     exporte `auth` et `db`
│   ├── auth.ts         utilisateurCourant() : attend la session Firebase
│   ├── router/index.ts routes et garde de connexion
│   ├── views/          pages (LoginPage, VoituresPage, VoitureDetailPage, MesLocationsPage)
│   └── services/       accès à Firestore et aux notifications (à créer)
├── android/            projet Android généré par Capacitor
└── capacitor.config.ts appId : com.swiftycar.app
```

**[↑ Retour au sommaire](#sommaire)**

---

## 5. Contrat de données et de fonctions

**À ne pas modifier sans prévenir l'autre personne.** Les deux parties du travail s'appuient dessus.

Collection Firestore `cars` (un document par voiture) :

| Champ | Type | Exemple |
|---|---|---|
| `marque` | string | `Toyota` |
| `modele` | string | `Land Cruiser` |
| `prixParJour` | number | `250000` |
| `image` | string (URL, peut être vide) | `https://...` |
| `disponible` | boolean | `true` |

Collection Firestore `rentals` (une réservation par document) :

| Champ | Type | Exemple |
|---|---|---|
| `userId` | string | `auth.currentUser.uid` |
| `carId` | string | identifiant du document dans `cars` |
| `dateDebut` | string (ISO, valeur d'`ion-datetime`) | `2026-12-10T08:00:00` |
| `dateFin` | string (ISO) | `2026-12-12T08:00:00` |
| `statut` | string | `confirmee` ou `annulee` |

Fonctions écrites par **Celina**, appelées par la fiche voiture de **Tiavina** :

```typescript
// src/services/reservations.ts
export async function reserver(carId: string, dateDebut: string, dateFin: string): Promise<string>
// crée le document dans `rentals`, passe la voiture à `disponible: false`, renvoie l'id de la réservation

export async function mesReservations(): Promise<Array<{ id: string; carId: string; dateDebut: string; dateFin: string; statut: string }>>
// réservations de l'utilisateur connecté

// src/services/notifications.ts
export async function notifierReservation(nomVoiture: string): Promise<void>
// demande la permission si nécessaire, puis affiche une notification locale de confirmation
```

**[↑ Retour au sommaire](#sommaire)**

---

## 6. Répartition du travail

| Personne | Fonctionnalités | Fichier de suivi |
|---|---|---|
| Tiavina | Connexion, liste des voitures, fiche voiture, intégration, APK | `docs/Tiavina.md` |
| Celina | Réservation (service + page « Mes locations »), notification | `docs/Celina.md` |

Chaque personne coche ses tâches (`- [x]`) dans son propre fichier de suivi, dans la même Pull Request que le code correspondant.

**[↑ Retour au sommaire](#sommaire)**

---

## 7. Règles de travail (humains et agents IA)

1. **Lire d'abord** `docs/Git.md` et le fichier de suivi de la personne concernée.
2. **Une branche par fonctionnalité**, créée depuis `develop` : `feature/<nom>`. Jamais de commit direct sur `main` ni sur `develop`. Les Pull Requests ciblent `develop`.
3. **Ne modifier que ses propres fichiers.** Les fichiers partagés (`src/router/index.ts`, `package.json`, `package-lock.json`) ne reçoivent que des ajouts. Dans le routeur, chaque personne écrit ses routes dans son bloc (`// --- Tiavina ---` / `// --- Celina ---`).
4. **Ne pas changer le contrat** de la section 5 (champs, types, signatures) sans accord de l'autre personne.
5. **Pas de nouvelle dépendance** sans prévenir. Ne jamais lancer `npm audit fix --force`, ni mettre à jour Ionic, Capacitor ou Firebase.
6. **Ne pas toucher à `android/`** ni à `capacitor.config.ts`. Ne pas lancer `./gradlew`.
7. **Ne jamais commiter** `.env`, `node_modules/`, `dist/`, ni un dossier de build.
8. **`git pull origin develop`** avant d'ouvrir une Pull Request.
9. **Changements ciblés** : ne pas reformater un fichier entier, ne pas réorganiser les imports d'un fichier qui n'est pas le sien.
10. **Projet pédagogique** : les étudiants doivent comprendre et pouvoir expliquer chaque ligne. Écrire du code simple, expliquer brièvement ce qui est fait et pourquoi, et ne pas ajouter de fonctionnalités non demandées.

**[↑ Retour au sommaire](#sommaire)**

---

## 8. Conventions de code

- Vue 3 avec `<script setup lang="ts">`.
- Composants Ionic importés un par un : `import { IonPage, IonContent } from '@ionic/vue'`.
- Alias `@/` pour `src/` : `import { db } from '@/firebase'`.
- Toujours utiliser `auth` et `db` exportés par `@/firebase`, ne pas réinitialiser Firebase ailleurs.
- Une page = un fichier de `src/views/`, avec `<ion-page>` à la racine du template.
- Accès à Firestore et aux notifications dans `src/services/`, pas dans les pages (sauf lecture simple).
- Erreurs : `try/catch` et message avec `toastController` (voir `LoginPage.vue`).
- Textes de l'interface en français.
- Toute route qui exige une connexion porte `meta: { requiresAuth: true }`.

**[↑ Retour au sommaire](#sommaire)**

---

## 9. Pièges connus

- Au démarrage, `auth.currentUser` vaut `null` un court instant. Pour connaître l'utilisateur de façon fiable, utiliser `await utilisateurCourant()` de `@/auth`.
- Dans Firestore, `prixParJour` est un **number** et `disponible` un **boolean** : ne jamais les écrire en texte.
- Les notifications locales **ne s'affichent pas dans le navigateur** : elles ne se testent que sur le téléphone, avec l'APK compilé par Tiavina.
- Pour une valeur de secours, utiliser `??` (et non `||`), pour ne pas écraser un `0`.
- Lecture d'un document inexistant : `getDoc(...).exists()` vaut `false`, il faut gérer ce cas.

**[↑ Retour au sommaire](#sommaire)**

---

## 10. Définition de « terminé »

Une fonctionnalité est terminée quand :
- [ ] elle fonctionne dans le navigateur (`ionic serve`) ;
- [ ] les cas d'erreur affichent un message (pas d'écran vide ni de console en erreur) ;
- [ ] les cases correspondantes sont cochées dans le fichier de suivi ;
- [ ] la Pull Request vers `develop` est ouverte, relue par l'autre personne, puis fusionnée.

**[↑ Retour au sommaire](#sommaire)**