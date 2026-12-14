# User flow — Sprint 01

## Parcours nominal

```mermaid
flowchart TD
  A[Ouvrir SwiftyCar] --> B{Session active ?}
  B -- Non --> C[Connexion]
  C --> D{Identifiants valides ?}
  D -- Non --> C1[Erreur près du formulaire] --> C
  D -- Oui --> F[Ma flotte]
  C -->|Créer un compte| E[Inscription]
  E --> E1[Créer identité et profil entreprise]
  E1 --> F
  B -- Oui --> F
  F --> G{Flotte vide ?}
  G -- Oui --> H[État vide : Ajouter une voiture]
  G -- Non --> I[Liste de mes voitures]
  H --> J[Formulaire voiture]
  I --> K[Ouvrir une fiche]
  I --> J
  J --> L{Champs valides ?}
  L -- Non --> J1[Afficher erreurs par champ] --> J
  L -- Oui --> M[Choisir une photo]
  M --> N{Fichier accepté ?}
  N -- Non --> M1[Expliquer formats et limite] --> M
  N -- Oui --> O[Compresser la photo]
  O --> P[Enregistrer la photo et la voiture dans Firestore]
  P --> R{Enregistrement réussi ?}
  R -- Non --> R1[Afficher l'erreur et garder les champs saisis] --> J
  R -- Oui --> S[Confirmation dans l'interface]
  S --> T{Permission notification accordée ?}
  T -- Oui --> U[Notification locale de confirmation]
  T -- Non --> V[Continuer sans notification]
  U --> W[Fiche de la voiture]
  V --> W
  K --> F
```

## Parcours de retour et états à concevoir

- **Connexion** : chargement, identifiants invalides, réseau indisponible, lien vers inscription.
- **Inscription** : champs manquants, e-mail déjà utilisé, création réussie ; éviter les doubles soumissions.
- **Flotte** : chargement, liste remplie, état vide, erreur de lecture, déconnexion.
- **Ajout** : validation de chaque champ, fichier refusé, compression, écriture Firestore échouée, succès.
- **Notification** : première demande d'autorisation, autorisée, refusée ; le succès de l'ajout ne dépend pas de l'autorisation.
- **Fiche** : voiture existante, image absente, document introuvable, retour vers la flotte.

## Flow d'autorisation à garder en tête

Un utilisateur authentifié n'a accès qu'aux données de son entreprise. La route protégée améliore la navigation, mais les règles Firestore restent l'autorité pour les lectures et écritures.

