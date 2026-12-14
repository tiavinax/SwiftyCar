# Inventaire initial — Sprint 01

## Produit et objectif

SwiftyCar aide un loueur de voitures à garder les informations de sa flotte au même endroit. Le premier parcours doit être utile sans construire la plateforme client complète : le gérant crée son accès, enregistre une voiture avec une photo, puis retrouve cette voiture dans sa flotte. Firebase sert au rendu du cours ; le vocabulaire et le modèle restent adaptables à Supabase.

## Acteur et droits

| Acteur | Besoin dans ce sprint | Droits |
|---|---|---|
| Gérant/loueur connecté | Accéder à sa flotte et ajouter une voiture avec photo | Lire et créer uniquement les voitures de son entreprise |
| Visiteur | Comprendre comment accéder au service | S'inscrire ou se connecter ; aucune lecture de flotte |

Les rôles administrateur et client sont hors périmètre de ce premier sprint. Le contrôle d'accès est fait côté Firebase Security Rules en plus des routes de l'interface.

## Besoins priorisés

| ID | Besoin | Priorité | Résultat observable |
|---|---|---|---|
| B01 | Créer un compte de gérant | Essentiel | Un utilisateur Auth et son entreprise sont créés et reliés |
| B02 | Se connecter / se déconnecter | Essentiel | Une session ouvre la flotte ; les pages privées redirigent un visiteur |
| B03 | Consulter sa flotte | Essentiel | Le gérant voit ses voitures, un état vide ou une erreur compréhensible |
| B04 | Ajouter une voiture | Essentiel | Les champs essentiels sont validés avant écriture |
| B05 | Joindre une photo | Essentiel | Le fichier est compressé puis enregistré avec la fiche dans Firestore |
| B06 | Recevoir un retour de réussite | Essentiel | Confirmation visible dans l'interface et notification native si autorisée |
| B07 | Ouvrir la fiche d'une voiture | Essentiel | L'image, le nom, le prix et le statut sont visibles |

## Hypothèses à vérifier

- La première cible est un petit loueur qui gère lui-même une partie ou toute sa flotte.
- Un compte de gérant appartient à une entreprise dans le périmètre du sprint.
- Une photo principale suffit pour la première démonstration ; plusieurs photos pourront être ajoutées plus tard.
- Une notification locale après l'ajout démontre la capacité exigée par le cours. Les rappels d'entretien planifiés restent une évolution métier ultérieure.
- La console indique que Cloud Storage exige le forfait Blaze. Pour ce sprint, utiliser le choix déjà prévu au cahier des charges : photo compressée directement dans Firestore.

## Non-besoins maintenant

Réservation par un client, recherche publique, offres, chat, paiement, rôles administrateur, maintenance complète, rappels calendaires, SQLite, fonctionnement hors ligne à l'écriture, suppression/modification de voiture.

