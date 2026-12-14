# Modèle conceptuel — Sprint 01

Le modèle vient du parcours « créer un compte → créer une voiture → ajouter son image → consulter la flotte ». Il décrit le métier avant les collections Firebase ou les tables Supabase.

```mermaid
erDiagram
  UTILISATEUR ||--o| ENTREPRISE : gere
  ENTREPRISE ||--o{ VOITURE : possede
  VOITURE ||--o| PHOTO_PRINCIPALE : illustree_par

  UTILISATEUR {
    id identifiant
    email adresse
  }
  ENTREPRISE {
    id identifiant
    ownerId utilisateur
    nom texte
    ville texte
  }
  VOITURE {
    id identifiant
    companyId entreprise
    marque texte
    modele texte
    prixParJour entier
    statut enum
    photoData contenu_ou_reference
    createdAt date_heure
  }
  PHOTO_PRINCIPALE {
    mimeType type_mime
    sizeBytes taille
  }
```

## Cardinalités et contraintes

- Un compte de gérant est associé à zéro ou une entreprise pendant l'inscription, puis à une entreprise après création du profil.
- Une entreprise possède zéro à plusieurs voitures.
- Une voiture a zéro ou une photo principale dans le premier sprint. L'image est facultative dans le modèle jusqu'à ce que les retours utilisateur confirment qu'elle doit être obligatoire.
- Le prix est un entier strictement positif en Ariary ; ne pas le stocker comme texte.
- Le statut initial est `disponible` ; les valeurs futures possibles sont `louee` et `maintenance`.
- La notification de confirmation est un effet de l'action réussie ; elle n'est pas une entité métier persistée.
- La photo reste un média lié à la voiture. Son stockage varie selon le fournisseur ; le modèle métier ne dépend pas d'une URL Firebase.

## Traduction technique prévue, indépendante du modèle

**Firebase pour le cours**

- Auth : identité et session du gérant.
- Firestore : `users/{uid}`, `companies/{companyId}`, `companies/{companyId}/cars/{carId}`.
- Pour la V1 sur Spark : photo JPEG compressée et encodée en data URL dans `photoData` du document voiture. La limite de 150 Ko avant encodage garde le document sous la limite Firestore.
- Les règles Firestore vérifient que l'identité connectée appartient à l'entreprise ciblée et limitent la longueur de `photoData`.

**Adaptation Supabase ultérieure**

- Tables `users/profiles`, `companies`, `cars`, avec une clé étrangère `cars.company_id`.
- Bucket d'images privé ou public selon le besoin ; la table voiture conservera alors `photo_path` plutôt que les octets de l'image.
- Les opérations d'authentification et de stockage passent par des services applicatifs pour éviter de disperser les SDK dans les pages.

## Décisions ouvertes

- Un compte peut-il gérer plusieurs entreprises ? Le modèle du sprint choisit une seule entreprise par gérant pour rester simple.
- L'image est-elle obligatoire ? À décider après un échange avec d'autres loueurs.
- Les formats acceptés sont JPG, PNG et WebP en entrée, convertis en JPEG ; le fichier compressé est limité à 150 Ko.
- La notification après ajout est-elle suffisante pour l'évaluation, ou le professeur exige-t-il un rappel planifié ? À confirmer avec l'énoncé exact.

