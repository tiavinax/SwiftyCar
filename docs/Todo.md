# SwiftyCar — Fonctionnalités et tâches

Application mobile de location de voitures
Stack : Vue + Ionic + Capacitor + Firebase (Auth + Firestore)

---

## 0. Environnement

Projet Ionic Vue, Firebase et Android prêts à compiler.

- [x] Projet Firebase créé (Auth e-mail/mot de passe, Firestore en mode test)
- [x] Projet Ionic créé dans `~/WEB/MOBILE/swiftycar`
- [x] `src/firebase.ts` configuré (`auth`, `db`, cache hors ligne)
- [x] Capacitor et plateforme Android ajoutés (`android/`)
- [x] SDK Android installé
- [ ] Premier APK compilé (`./gradlew assembleDebug`)
- [ ] APK installé et lancé sur le téléphone (`adb install -r`)

---

## 1. Connexion

L'utilisateur crée un compte ou se connecte avec e-mail et mot de passe.
Les pages protégées sont inaccessibles sans connexion.

- [ ] Créer `src/views/LoginPage.vue` (deux `ion-input`, deux `ion-button`)
- [ ] Ajouter la route `/login` dans `src/router/index.ts`
- [ ] Brancher `signInWithEmailAndPassword` et `createUserWithEmailAndPassword`
- [ ] Afficher les erreurs dans un `toastController`
- [ ] Vérifier qu'un compte apparaît dans *Authentication → Users*
- [ ] Protéger les routes avec `router.beforeEach` et `auth.currentUser`
- [ ] Ajouter un bouton « Déconnexion » avec `signOut(auth)`

---

## 2. Liste des voitures

Affiche toutes les voitures stockées dans Firestore (collection `cars`).

- [ ] Définir le modèle : `marque`, `modele`, `prixParJour`, `image`, `disponible`
- [ ] Ajouter 5 voitures de test dans la console Firestore
- [ ] Créer `src/views/VoituresPage.vue`
- [ ] Lire la collection avec `getDocs(collection(db, 'cars'))`
- [ ] Afficher chaque voiture dans un `ion-card` ou `ion-item`
- [ ] Ajouter l'état « chargement » avec `ion-spinner`
- [ ] Ajouter une route `/home` vers cette page
- [ ] Vérifier le mode hors ligne (données visibles sans réseau)

---

## 3. Fiche voiture

Détail d'une voiture, atteint en touchant un élément de la liste.

- [ ] Créer `src/views/VoitureDetailPage.vue`
- [ ] Ajouter la route `/voiture/:id`
- [ ] Récupérer l'id avec `useRoute().params.id`
- [ ] Lire le document avec `getDoc(doc(db, 'cars', id))`
- [ ] Afficher l'image, le nom, le prix et la disponibilité
- [ ] Ajouter le bouton de retour (`ion-back-button`)
- [ ] Gérer le cas « voiture introuvable » (`?.` et `??`)

---

## 4. Réservation

L'utilisateur connecté réserve une voiture ; la réservation est enregistrée
dans Firestore (collection `rentals`).

- [ ] Définir le modèle : `userId`, `carId`, `dateDebut`, `dateFin`, `statut`
- [ ] Ajouter deux sélecteurs de dates (`ion-datetime`) sur la fiche
- [ ] Enregistrer avec `addDoc(collection(db, 'rentals'), {...})`
- [ ] Marquer la voiture comme non disponible (`updateDoc`)
- [ ] Désactiver le bouton si la voiture est indisponible
- [ ] Créer `src/views/MesLocationsPage.vue` (réservations de l'utilisateur)

---

## 5. Notification

Une notification locale confirme la réservation.

- [ ] Demander la permission avec `LocalNotifications.requestPermissions()`
- [ ] Planifier la notification avec `LocalNotifications.schedule(...)`
- [ ] Déclencher la notification après `addDoc` réussi
- [ ] Tester sur le téléphone (la notification n'apparaît pas dans le navigateur)

---

## 6. Finitions et livraison

- [ ] Changer l'icône et le nom de l'application
- [ ] Régler les règles Firestore (lecture/écriture réservées aux utilisateurs connectés)
- [ ] Compiler l'APK final : `npm run build`, `npx cap sync`, `./gradlew assembleDebug`
- [ ] Installer l'APK sur le téléphone et tester le parcours complet
- [ ] Préparer la démonstration (connexion → liste → fiche → réservation → notification)
- [ ] Copier `app-debug.apk` pour le rendu