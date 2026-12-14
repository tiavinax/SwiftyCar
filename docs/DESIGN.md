# Refonte visuelle SwiftyCar

## Inventaire initial

| Vue | Route actuelle | Parcours |
|---|---|---|
| `LoginPage.vue` | `/login` | Connexion |
| `InscriptionPage.vue` | `/inscription` | Inscription client ou loueur |
| `MesDemandesPage.vue` | `/mes-demandes` | Client : publier trajet, comparer devis |
| `AnnoncesPage.vue` | `/annonces` | Annonces approuvées |
| `DemandesOuvertesPage.vue` | `/demandes` | Loueur : demandes et devis |
| `StatutEntreprisePage.vue` | `/statut-entreprise` | Statut du compte loueur |
| `MesVehiculesPage.vue` | `/voitures` | Véhicules du loueur |
| `AjouterVehiculePage.vue` | `/vehicule/nouveau` | Ajout véhicule et photo |
| `MesAnnoncesPage.vue` | `/mes-annonces` | Publication et suivi d’annonce |
| `AdminPage.vue` | `/admin` | Validation loueurs et modération |
| `VoituresPage.vue` | `/home-legacy` | Ancien parcours de flotte conservé |
| `AjouterVoiturePage.vue` | `/voiture/nouvelle` | Ancien formulaire conservé |
| `VoitureDetailPage.vue` | `/voiture/:id` | Ancienne fiche conservée |
| `MesLocationsPage.vue` | `/mes-locations` | Ancien parcours de réservation conservé |
| `HomePage.vue` | aucune | Maquette Ionic par défaut, inutilisée |

## Décisions de design

- Garder les contrats Firebase et les règles métier. Les écrans historiques restent accessibles, mais les textes sont adaptés au service de mise en relation.
- Installer Inter comme ressource locale, appliquer les couleurs, rayons, espacements et tailles demandés via les variables du thème.
- Utiliser une barre inférieure fixe commune, filtrée par rôle, et ajouter des destinations distinctes pour les devis et le profil.
- Les confirmations d’acceptation utilisent une feuille Ionic; la navigation retire le focus du contrôle actif avant le changement de route.
- Les états vides, chargement, erreur et hors ligne sont des composants partagés pour garder les listes cohérentes.

## Progression et vérification

À compléter pendant l’implémentation, avec les routes couvertes, les vérifications et les limites de l’environnement.
