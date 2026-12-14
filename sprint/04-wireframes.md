# Wireframes — Sprint 01

Ces wireframes décrivent la structure avant le travail de finition graphique. Le prompt de maquettes associé donne les couleurs, le style et les PNG à exporter.

## 1. Connexion

**Mobile**

```text
┌────────────────────────────┐
│ SwiftyCar                  │
│ Gestion simple de votre    │
│ flotte automobile          │
│                            │
│ Adresse e-mail             │
│ [________________________] │
│ Mot de passe               │
│ [____________________  ◉ ] │
│ [      Se connecter      ] │
│                            │
│ Nouveau sur SwiftyCar ?    │
│ Créer un compte            │
└────────────────────────────┘
```

**Desktop** : panneau de connexion étroit dans une page en deux zones ; côté visuel, titre et bénéfice produit sobre, côté formulaire, les mêmes champs sur une seule colonne. La page ne devient pas un tableau de bord complet.

## 2. Inscription

**Mobile** : retour vers connexion, titre « Créer mon compte », champs nom de l'entreprise, ville, e-mail et mot de passe ; bouton « Créer mon compte » puis lien « J'ai déjà un compte ». Une seule colonne, libellés visibles.

**Desktop** : formulaire centré dans une colonne lisible, contenu explicatif court sur les informations demandées ; mêmes champs et même ordre que sur mobile.

## 3. Ma flotte

**Mobile**

```text
┌────────────────────────────┐
│ SwiftyCar          Profil  │
│ Ma flotte                  │
│ [ + Ajouter une voiture ]  │
│ [ Rechercher…            ] │
│ 3 voitures · 2 disponibles │
│ ┌────────────────────────┐ │
│ │ [photo] Toyota Hilux   │ │
│ │         250 000 Ar/j   │ │
│ │         Disponible   › │ │
│ └────────────────────────┘ │
│ ┌────────────────────────┐ │
│ │ [photo] Hyundai Starex │ │
│ │         200 000 Ar/j   │ │
│ │         En maintenance │ │
│ └────────────────────────┘ │
│ Flotte             Profil  │
└────────────────────────────┘
```

**Desktop** : navigation latérale sobre, en-tête avec entreprise et profil, titre/compteurs, action « Ajouter une voiture », recherche, puis liste en lignes/table avec photo, véhicule, prix et statut. Une flotte vide remplace les lignes par un message utile et la même action principale.

## 4. Ajouter une voiture

**Mobile** : barre d'en-tête avec retour et titre ; champs marque, modèle, prix/jour ; zone photo avec icône simple, action « Choisir une photo », indication formats/limite ; aperçu et action remplacer après sélection ; bouton d'enregistrement fixe en bas si cela ne masque pas les champs.

**Desktop** : navigation latérale conservée ; formulaire dans une colonne principale de largeur modérée, aperçu de photo à droite seulement si l'espace le permet. Les labels restent au-dessus des champs et les erreurs se placent directement dessous.

## 5. Fiche voiture

**Mobile** : retour « Ma flotte », photo en haut, marque/modèle, statut écrit, prix/jour et détails essentiels en sections verticales. Réserver un emplacement « Entretien » pour une évolution future, sans faux historique.

**Desktop** : navigation latérale, fil d'Ariane, photo et données principales en deux colonnes, informations secondaires alignées dessous. Conserver le même ordre de priorité que sur mobile.

## Composants et états communs

- Fond très pâle, surface blanche, texte bleu marine, bordures fines ; accent réservé à l'action principale et aux liens actifs.
- Utiliser une légère séparation et l'espacement pour structurer plutôt que des cartes aux grands arrondis.
- Boutons d'au moins une hauteur confortable ; icônes toujours accompagnées d'un libellé si leur sens n'est pas évident.
- Ajouter pour chaque écran un état chargement, succès ou erreur pertinent dans les maquettes ou une annotation de variante.
- PNG finaux : un fichier par écran et par viewport, donc cinq écrans × mobile/desktop.

