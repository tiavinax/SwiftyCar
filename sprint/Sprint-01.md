# Sprint 01 — Socle du gestionnaire de flotte

## Objectif

Présenter un parcours mobile fonctionnel et utile à un loueur : se connecter, consulter sa flotte, ajouter une voiture avec sa photo et recevoir un retour de confirmation. La conception doit rester portable vers Supabase plus tard ; Firebase est utilisé pour le rendu du cours.

## Périmètre

**Inclus dans ce sprint**

- Connexion, inscription et déconnexion avec Firebase Auth.
- Liste et fiche des voitures d'une entreprise.
- Ajout d'une voiture avec une photo importée, compressée et liée à sa fiche.
- Notification locale de confirmation après l'ajout réussi d'une voiture. La demande de permission et le refus doivent être gérés clairement.
- Modèle conceptuel, user flow, wireframes et maquettes PNG pour les écrans du parcours.
- Affichage adaptatif mobile et desktop.

**Hors périmètre immédiat**

- Comptes clients et demandes/offres de réservation.
- Validation des entreprises par un administrateur.
- Synchronisation SQLite et écriture hors ligne.
- Modification/suppression de voiture, entretien et rappels planifiés d'échéance.

Ces éléments restent dans la vision du produit et pourront être ajoutés dans des sprints ultérieurs.

## Parcours de démonstration

`Connexion → Flotte → Ajouter une voiture → Choisir une photo → Enregistrer → Confirmation + notification → Fiche de la voiture`

Le parcours doit aussi montrer les états d'erreur (identifiants invalides, formulaire incomplet, enregistrement échoué), chargement, flotte vide et permission de notification refusée.

## Modèle conceptuel à valider avant le code

```text
Entreprise 1 ─── N Voiture
Utilisateur 1 ─── 1 Entreprise (gérant dans le périmètre du sprint)
Voiture 1 ─── 0..1 Photo principale
```

Attributs de départ à confirmer dans le modèle :

- `Utilisateur` : identifiant fournisseur, e-mail.
- `Entreprise` : identifiant, nom, propriétaire (`ownerId`).
- `Voiture` : identifiant, `companyId`, marque, modèle, prix/jour, statut, `photoData` ou référence de média, `createdAt`.
- `Photo` : contenu ou référence, type MIME, taille compressée, voiture associée.

Le modèle logique doit séparer les données métier de la façon dont Firebase les stocke. Sur le forfait Spark, la photo compressée est enregistrée dans Firestore avec la voiture. Le service isole cette décision afin de pouvoir utiliser un bucket Supabase plus tard sans changer le modèle métier.

## Maquettes

Créer un PNG distinct par écran et par format (mobile et desktop), à partir de la direction visuelle décrite dans [Prompt-Claude-Maquettes.md](./Prompt-Claude-Maquettes.md). Écrans à couvrir :

1. Connexion.
2. Inscription.
3. Liste de la flotte (avec état vide et état rempli dans la même maquette ou variantes clairement identifiées).
4. Ajout d'une voiture avec choix et aperçu de la photo.
5. Fiche voiture avec image, statut et action de retour.

Les maquettes doivent montrer les vrais états utiles, avec du texte français réaliste. Ne pas dessiner un écran de réservation client pour ce sprint.

## Tâches

### Conception

- [x] Confirmer l'acteur principal, ses droits et les limites du premier rendu.
- [x] Rédiger l'inventaire initial des besoins et le modèle conceptuel (entités, cardinalités, attributs, contraintes).
- [x] Dessiner le user flow nominal et les erreurs principales.
- [x] Décrire les wireframes mobile et desktop des cinq écrans.
- [ ] Exporter les maquettes finales en PNG séparés, un par écran et format.

### Application

- [ ] Garder l'authentification Firebase existante et vérifier inscription, connexion, garde de route et déconnexion.
- [x] Ajouter le formulaire « Ajouter une voiture » avec validation des champs essentiels.
- [x] Importer la photo, la compresser à 150 Ko maximum et enregistrer ses données avec la voiture dans Firestore (compatible avec le forfait Spark).
- [x] Afficher le chargement, les erreurs, le succès de navigation et l'état vide.
- [x] Filtrer les voitures par entreprise connectée (requête et règles de sécurité, pas seulement masquage visuel).
- [x] Afficher les photos et détails dans la liste et la fiche.
- [x] Réutiliser Capacitor Local Notifications pour notifier après un ajout réussi ; gérer permission accordée/refusée et plateforme web.
- [ ] Vérifier le parcours dans le navigateur et sur Android, selon le matériel disponible.

### Livraison

- [ ] Préparer des données de démonstration simples et non sensibles.
- [ ] Rédiger les choix de conception et les limites connues, notamment la taille des documents Firestore.
- [ ] Faire une démonstration complète du parcours sans exposer de secrets.

## Direction visuelle

- Bleu marine comme couleur principale, un accent discret (bleu clair ou ambre), fonds blancs/gris très pâles.
- Interface professionnelle, sobre, peu de couleurs, sans grands rayons d'arrondi ni dégradés décoratifs.
- Priorité mobile ; version desktop pensée comme une vraie mise en page large, pas un téléphone agrandi.
- Formulaires en colonne unique, labels visibles au-dessus, champs adaptés au type de donnée, aides près du champ et erreurs explicites.
- Boutons nommés selon leur action (« Se connecter », « Enregistrer la voiture »), état de chargement et double soumission empêchée.
- Contraste lisible, zones tactiles confortables, aucune information portée par la couleur seule.

## Critères de fin

- Le loueur peut se connecter et voir uniquement les voitures associées à son entreprise.
- Il peut enregistrer une voiture, téléverser une image, puis retrouver les deux après rechargement.
- La notification de confirmation s'affiche sur Android si la permission est accordée ; le parcours reste compréhensible si elle est refusée ou si l'app tourne dans un navigateur.
- Les erreurs, chargements et états vides ont un retour visible et compréhensible.
- Le modèle, le flow et les PNG mobile/desktop correspondent au parcours implémenté.

## Constats de l'audit initial (8 décembre 2026)

- Le dépôt contient déjà une connexion/inscription Firebase, des routes protégées, une liste et une fiche de voitures dans la collection racine `cars`.
- Les réservations écrivent dans `rentals`; une notification locale immédiate est appelée après réservation et ne s'affiche que sur une plateforme native.
- Les voitures peuvent afficher un champ `image`, mais aucun téléversement d'image n'existe dans le code inspecté.
- L'inscription ne crée pas encore de document `users` ou `companies`; la liste lit toutes les voitures sans filtre par propriétaire.
- `HomePage.vue` est encore l'écran Ionic « Blank » et n'est pas utilisé dans le parcours.
- La branche observée est `feature/route-mes-locations`; plusieurs fichiers du dépôt sont déjà modifiés ou supprimés localement. Ils doivent être préservés pendant le sprint.
- La console Firebase du projet indique que l'activation de Cloud Storage exige le forfait Blaze. La V1 suit donc le cahier des charges et stocke une photo JPEG compressée dans Firestore ; aucun bucket n'est requis.

## Avancement

- [x] Maquettes pilote connexion mobile et desktop consultées dans `Maquette/` ; PNG exportés aux dimensions 390 × 844 et 1440 × 1000.
- [x] Modèle d'entreprise et de flotte ajouté dans le code : profil `users/{uid}`, entreprise et sous-collection de voitures.
- [x] Formulaire d'ajout avec les champs F05, validation de base et compression photo cible de 150 Ko.
- [x] Notifications locales après ajout, avec poursuite du parcours si l'autorisation est indisponible ou refusée.
- [x] Règles Firestore pour l'accès par entreprise écrites dans `docs/firestore.rules`, avec configuration CLI `firebase.json`.
- [ ] Le rendu web et le parcours Android restent à vérifier ; les règles Firestore doivent être publiées sur le projet Firebase.
- [ ] Maquettes inscription, flotte, ajout et fiche encore à produire après validation du pilote connexion.

**Point d'attention :** les photos sont des chaînes data URL dans les documents Firestore. La compression limite le JPEG à 150 Ko (environ 200 Ko une fois encodé), sous la limite d'un document Firestore. L'ancien parcours client utilise encore les collections racine `cars` et `rentals`; le nouveau parcours entreprise utilise `companies/{companyId}/cars`. Les deux structures coexistent pendant la transition ; les données existantes ne sont pas migrées dans ce sprint.

## Recommandations documentaires appliquées

- `docs/pdf/Besoins_fondamentaux_application.pdf` : prévoir authentification et autorisation, navigation claire, liste/détail, formulaire validé, feedback, états vides/chargement et erreurs compréhensibles.
- `docs/pdf/Cahier_des_charges_application.pdf` : préciser les rôles et droits, le modèle de données, les livrables de conception, la démonstration et les choix/points ouverts.
- Les quatre PDF sous `docs/pdf/formulaire/` : demander uniquement les données nécessaires, mobile-first, colonne unique, labels visibles, champs et claviers adaptés, messages d'erreur localisés, aide sur format/poids des fichiers, actions explicites et retours de chargement/succès.

