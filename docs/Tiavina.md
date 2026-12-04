# Tiavina — SwiftyCar

Responsable : connexion, liste des voitures, fiche voiture, intégration finale, APK.

## Contrat partagé (à ne pas modifier sans prévenir l'autre)

Collection `cars` : `marque`, `modele`, `prixParJour`, `image`, `disponible`
Collection `rentals` : `userId`, `carId`, `dateDebut`, `dateFin`, `statut`

Fonctions écrites par Celina, appelées par la fiche :
- `src/services/reservations.ts` : `reserver(carId, dateDebut, dateFin)`
- `src/services/notifications.ts` : `notifierReservation(nomVoiture)`

---

## 1. Connexion

- [x] `src/views/LoginPage.vue` (e-mail, mot de passe, deux boutons)
- [x] Route `/login`
- [x] Garde de routes (`src/auth.ts` + `router.beforeEach`)
- [x] Testé sur le navigateur et sur le téléphone (APK)
- [ ] Vérifier qu'un compte apparaît dans *Authentication → Users*
- [ ] Bouton « Déconnexion » avec `signOut(auth)`

## 2. Liste des voitures

Page d'accueil : lit la collection `cars` dans Firestore.

- [ ] Ajouter 5 voitures de test dans la console Firestore
- [ ] Créer `src/views/VoituresPage.vue`
- [ ] Lire avec `getDocs(collection(db, 'cars'))`
- [ ] Afficher chaque voiture dans un `ion-card`
- [ ] Spinner pendant le chargement
- [ ] Remplacer `/home` par cette page (avec `requiresAuth`)

    |Champ	|Type| Exemple|
    -----------------------
    |marque	|string| Toyota|
    |modele	|string| Land Cruiser|
    |prixParJour	|number| 250000|
    |image	|string| (URL, peut rester vide) https://...|
    |disponible	|boolean| true|

## 3. Fiche voiture

- [ ] Créer `src/views/VoitureDetailPage.vue`
- [ ] Route `/voiture/:id` avec `requiresAuth`
- [ ] Lire avec `getDoc(doc(db, 'cars', id))`
- [ ] Afficher image, nom, prix, disponibilité
- [ ] `ion-back-button`
- [ ] Cas « voiture introuvable »

## 4. Intégration (après la fusion du travail de Celina)

- [ ] Bouton « Réserver » sur la fiche : appeler `reserver(...)`
- [ ] Puis appeler `notifierReservation(...)`
- [ ] Désactiver le bouton si `disponible` est faux

## 5. Livraison

- [ ] Règles Firestore (accès réservé aux utilisateurs connectés)
- [ ] Nom et icône de l'application
- [ ] `npm run build`, `npx cap sync`, puis `./gradlew assembleDebug`
- [ ] Test complet sur le téléphone
- [ ] Préparer la démonstration