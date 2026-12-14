# Prompt pour Claude — maquettes SwiftyCar

Conçois les maquettes haute fidélité d'une application de gestion de flotte automobile appelée **SwiftyCar**. Ce produit aide un petit loueur malgache à suivre ses voitures. Le rendu du cours doit aussi démontrer une connexion, une notification native et l'envoi d'une image.

## Mode de travail et livrables

Avance par validation. **Commence uniquement par l'écran de connexion** et montre-le avant de concevoir les autres écrans. Pour cette première étape, livre les deux éléments suivants :

1. `connexion.html` : template autonome avec deux frames HTML aux dimensions exactes, une mobile de **390 × 844 px** et une desktop de **1440 × 1000 px**. N'utilise pas de mise à l'échelle CSS pour faire tenir une frame dans l'autre.
2. `connexion-mobile.png` et `connexion-desktop.png` : exports PNG de chaque frame à sa taille native exacte, sans marge ajoutée, recadrage approximatif, perspective d'appareil ou watermark.

Après livraison, attends le retour sur le style et les dimensions. Ne génère pas encore les autres écrans. Après validation de la connexion, applique la direction validée aux écrans suivants et fournis pour chacun un template HTML aux dimensions fixes ainsi que les PNG mobile et desktop : inscription, flotte, ajout d'une voiture et fiche voiture.

## Écran pilote : connexion

Contenu : marque et phrase d'accueil concise, champ e-mail, champ mot de passe avec visibilité, bouton principal « Se connecter », lien « Créer un compte ». Un lien « Mot de passe oublié ? » peut être présent si la composition reste sobre. La page doit sembler crédible pour un gérant de flotte, pas une page marketing.

États à prévoir dans le HTML comme variantes séparées ou éléments explicitement annotés :

- état initial ;
- champs manquants avec message explicite près du champ ;
- identifiants refusés avec message générique et non révélateur ;
- chargement : bouton désactivé et indicateur visible, empêchant une double soumission ;
- lien vers l'inscription.

Les PNG de présentation peuvent montrer l'état initial ; les autres états doivent rester visibles dans le template ou dans des variantes nommées clairement.

## Écrans suivants après validation

- **Inscription** : nom de l'entreprise, ville, e-mail, mot de passe. Bouton « Créer mon compte » et lien « J'ai déjà un compte ».
- **Flotte** : liste avec photos, marque/modèle, prix et statut écrit ; recherche et action d'ajout ; variante vide avec appel à ajouter une voiture.
- **Ajout d'une voiture** : inclure tous les champs de F05 dans `docs/Fonctionnalites.md` : marque, modèle, année, immatriculation, prix par jour, places, transmission, carburant et kilométrage, ainsi que le choix et l'aperçu de la photo. Organiser ce formulaire long en sections, sur une colonne mobile ; ne supprimer aucun champ. Montrer une progression ou un état de téléversement.
- **Fiche voiture** : photo, caractéristiques, prix, statut et retour vers la flotte.

Pour chaque écran suivant, livre un template HTML et un PNG distinct par format, exporté à la taille native exacte de sa frame.

## Direction artistique

- Application professionnelle, calme et crédible pour des gérants de petites entreprises.
- Bleu marine profond comme couleur principale (`#102B50` ou proche), fond blanc / gris très pâle, texte ardoise, accent unique modéré (bleu clair ou ambre).
- Pas de dégradés, pas de couleurs saturées multiples, pas d'illustrations décoratives « IA », pas d'emoji, pas de grandes cartes très arrondies. Favorise des angles droits ou très légèrement adoucis, lignes fines, espaces réguliers et typographie sobre.
- Lisibilité et contraste élevés. Ne communique jamais un état uniquement par la couleur : ajoute un libellé et/ou une icône.
- Mobile-first : navigation et commandes faciles au pouce. Desktop : vraie grille de gestion avec navigation latérale et contenu équilibré, pas une copie agrandie du mobile.
- Textes d'interface en français, montants en Ariary (Ar), exemples réalistes pour Madagascar.

## Écrans à dessiner

1. **Connexion** : marque et phrase d'accueil concise, champ e-mail, champ mot de passe avec visibilité, lien « Mot de passe oublié ? » seulement si l'espace le permet, bouton principal « Se connecter », lien « Créer un compte ». Prévoir une zone discrète pour erreur et chargement sans les afficher simultanément.
2. **Inscription** : nom de l'entreprise, ville, adresse e-mail, mot de passe avec visibilité. Ne demande pas les coordonnées non nécessaires au premier parcours. Bouton « Créer mon compte » et lien « J'ai déjà un compte ».
3. **Flotte** : titre « Ma flotte », nom du loueur, bouton primaire « Ajouter une voiture », recherche simple, compteurs utiles et liste de voitures avec photo, marque/modèle, prix/jour, statut écrit et action pour ouvrir la fiche. Prévoir une variante/zone d'état vide avec un appel à ajouter la première voiture.
4. **Ajout d'une voiture** : titre clair, champs marque, modèle, prix par jour (clavier numérique sur mobile), statut initial, zone de sélection de photo avec formats/limite indiqués et aperçu après sélection, bouton « Enregistrer la voiture », retour/annulation discret. Formulaire sur une seule colonne ; labels au-dessus des champs ; champs obligatoires identifiés explicitement.
5. **Fiche voiture** : grande photo, nom, prix, statut, informations clés, date de mise à jour et action de retour à la flotte. L'interface doit pouvoir accueillir plus tard l'historique d'entretien sans inventer des fonctions dans ce sprint.

## États et règles UX — consignes à appliquer

- Les messages d'erreur apparaissent près du champ concerné et disent comment corriger le problème.
- Les boutons d'action ont des verbes précis. Pendant l'envoi, montrer un indicateur et désactiver le bouton pour éviter un double envoi.
- Les labels restent visibles ; un placeholder ne remplace pas un label.
- Les erreurs de téléversement précisent le format ou la taille attendue. Prévoir un état de progression et un état d'échec conservant les autres valeurs saisies.
- Prévoir des cibles tactiles confortables et suffisamment espacées sur mobile.
- Utiliser des photos de véhicules cohérentes comme contenu d'exemple, pas comme décoration de fond.
- Garder une grille et des espacements exacts dans le HTML ; les PNG doivent être des captures directes des frames correspondantes, pas des rendus redimensionnés.
- Sur desktop, utiliser une vraie mise en page large ; sur mobile, privilégier les commandes faciles à toucher.

Ne crée pas de parcours de réservation client, de paiement ou de chat. Les maquettes doivent correspondre au sprint « inscription/connexion → flotte → ajout avec photo → fiche » de SwiftyCar. Pour cette première réponse, livre seulement le pilote connexion en HTML et ses deux PNG, puis attends la validation.
