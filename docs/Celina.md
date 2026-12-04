# Celina — SwiftyCar

Responsable : réservation (service + page « Mes locations »), notification.

## Pour démarrer

- [ ] Cloner le dépôt et copier `.env.example` en `.env` (valeurs reçues de Tiavina)
- [ ] `npm install`, puis `ionic serve`
- [ ] Créer une compte avec la page de connexion
- [ ] Travailler dans une branche à toi (`git switch -c reservation`)

## Contrat partagé (à ne pas modifier sans prévenir l'autre)

Collection `cars` : `marque`, `modele`, `prixParJour`, `image`, `disponible`
Collection `rentals` : `userId`, `carId`, `dateDebut`, `dateFin`, `statut`

Fonctions que la fiche de Tiavina appellera :
- `reserver(carId, dateDebut, dateFin)` dans `src/services/reservations.ts`
- `notifierReservation(nomVoiture)` dans `src/services/notifications.ts`

---

## 4. Réservation

Enregistre la réservation de l'utilisateur connecté dans Firestore.

- [ ] Créer `src/services/reservations.ts`
- [ ] `reserver(...)` : `addDoc(collection(db, 'rentals'), {...})` avec `auth.currentUser.uid`
- [ ] Mettre la voiture à `disponible: false` avec `updateDoc`
- [ ] Fonction pour lire les réservations de l'utilisateur (`query` + `where`)
- [ ] Créer `src/views/MesLocationsPage.vue`
- [ ] Route `/mes-locations` avec `meta: { requiresAuth: true }`
- [ ] Tester avec un bouton temporaire (à supprimer avant le merge)

## 5. Notification

Notification locale qui confirme la réservation.

- [ ] Créer `src/services/notifications.ts`
- [ ] Demander la permission avec `LocalNotifications.requestPermissions()`
- [ ] `notifierReservation(nomVoiture)` avec `LocalNotifications.schedule(...)`
- [ ] Tester sur le téléphone (rien ne s'affiche dans le navigateur) : demander l'APK à Tiavina après la fusion

## Avant de pousser

- [ ] `git pull` sur `main` pour récupérer le travail de Tiavina
- [ ] Ajouter ses routes dans `src/router/index.ts` sans effacer celles de Tiavina
- [ ] Ouvrir une Pull Request vers `main`