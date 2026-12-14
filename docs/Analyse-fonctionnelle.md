# SwiftyCar — Analyse fonctionnelle (v1, 14/12/2026)

<a id="sommaire"></a>
## Sommaire
1. [**Produit**](#s1)
2. [**Faits, hypothèses, questions**](#s2)
3. [**Acteurs et permissions**](#s3)
4. [**Inventaire des fonctionnalités**](#s4)
5. [**MVP du cours**](#s5)
6. [**Sprints**](#s6)
7. [**User flows**](#s7)
8. [**Modèle de données**](#s8)
9. [**Sécurité et image**](#s9)
10. [**Écrans et maquettes**](#s10)
11. [**Documents à mettre à jour**](#s11)
12. [**Recommandation finale**](#s12)

---

<a id="s1"></a>
## 1. Produit

SwiftyCar met en relation des personnes ayant besoin d'une voiture à Madagascar avec des loueurs validés (agences ou particuliers avec chauffeur). Le client publie son besoin et reçoit des devis privés. Le loueur peut aussi publier des annonces, visibles après modération. SwiftyCar est un intermédiaire : ni paiement ni contrat dans l'application.

| Pour | Proposition de valeur |
|---|---|
| Client | Un seul formulaire, plusieurs offres comparables, sans appeler chaque loueur |
| Loueur | Des demandes concrètes, des prix invisibles des concurrents, une vitrine utile en basse saison |

[**↑ Retour au sommaire**](#sommaire)

---

<a id="s2"></a>
## 2. Faits, hypothèses, questions

### Faits connus
- Cours : Vue 3, Ionic, Capacitor, Firebase Auth, Firestore.
- Exigences : connexion, notification, image.
- Forfait Spark ; migration Supabase envisagée plus tard.
- Cible : français, Ariary, Android, connexion faible.
- Connexion et garde de routes déjà validées sur navigateur et téléphone.

### Hypothèses (un seul témoignage, à valider avec 4 à 5 loueurs)
| Hypothèse | Conséquence sur la conception |
|---|---|
| Un loueur peut être un particulier qui conduit lui-même | `Entreprise.type` = particulier ou agence |
| Activité saisonnière | Pas d'abonnement ni d'obligation de répondre |
| Des agences sous-traitent des courses | Piste future : demandes entre professionnels |
| Carburant souvent à la charge du client | Champ : inclus / à la charge du client / estimé |
| Prix selon voiture et trajet | Prix total saisi par le loueur, pas de calcul automatique |
| Caution surtout sans chauffeur | Caution facultative |

### Contradictions à résoudre
| Sujet | Ancien | Nouveau | Choix provisoire |
|---|---|---|---|
| Cœur du produit | Gestion de flotte | Demandes et devis | Demandes et devis ; flotte minimale |
| Réservation | Réservation directe, fiche | Choix d'un devis | Abandonner la réservation directe au MVP |
| Équipe | Projet personnel (7/12) | Binôme | **À confirmer** |
| Hors connexion | SQLite local demandé par le prof | Non mentionné | **À confirmer** ; sinon lecture seule en cache |
| Négociation | Chat ou WhatsApp | À décider | Coordonnées après acceptation |

### Réutilisable / obsolète
- **Réutilisable** : initialisation Firebase, connexion, garde de routes, formulaire véhicule, branche `develop` + branches par fonctionnalité.
- **Obsolète pour le MVP** : réservation directe, entretien, vidange, gestion complète de flotte.

### Questions ouvertes
| # | Question | Qui décide | Options | Hypothèse provisoire |
|---|---|---|---|---|
| Q1 | Date du rendu ? | Professeur | — | Délai court |
| Q2 | Notification push app fermée exigée ? | Professeur | Locale / FCM | Locale + démo FCM manuelle |
| Q3 | SQLite obligatoire ? | Professeur | Oui / non | Oui si déjà annoncé, en cache lecture seule |
| Q4 | Image dans Firestore acceptée ? | Professeur | Firestore / Storage | Firestore |
| Q5 | Qui voit une demande ? | Binôme | Tous validés / par ville | Tous les loueurs validés, filtre ville |
| Q6 | Budget visible ? | Binôme | Oui / non | Facultatif, visible s'il est saisi |
| Q7 | Négociation ? | Binôme | voir ci-dessous | Option A au MVP, B ensuite |
| Q8 | Différence avec Indice, Misydrive, Hopdrive, Piqla ? | Binôme | À étudier (non vérifié ici) | Devis privés sur demande |

### Options de négociation
| Option | Principe | Avantage | Limite |
|---|---|---|---|
| **A** | Téléphone révélé au loueur choisi après acceptation | Très simple, privé | Pas de discussion avant le choix |
| **B** | Une question du client par devis, une réponse ou un devis révisé | Négociation maîtrisée | Un état de plus |
| C | Chat complet | Confort | Trop lourd, **exclu** |

[**↑ Retour au sommaire**](#sommaire)

---

<a id="s3"></a>
## 3. Acteurs et permissions

Un compte = un rôle. Le rôle admin ne peut pas être choisi à l'inscription.

Légende : L lire, C créer, M modifier, S supprimer, — aucun droit.

| Ressource | Visiteur | Client | Entreprise non validée | Entreprise validée | Admin |
|---|---|---|---|---|---|
| Son profil | C (inscription) | L, M | L, M | L, M | L |
| Profil public d'entreprise | L | L | L | L, M (le sien) | L |
| Statut de validation | — | — | L (le sien) | L (le sien) | L, M |
| Demande | — | C, L, M, annuler (les siennes) | — | L (ouvertes) | L, masquer |
| Contact du client | — | C, L, M | — | L **seulement s'il est choisi** | — |
| Devis | — | L (reçus), accepter, refuser | — | C, L, M, retirer (**les siens**) | — |
| Véhicule et photo | — | L | C, L, M, S (les siens) | C, L, M, S (les siens) | L, masquer |
| Annonce | L (approuvées) | L (approuvées) | brouillon seulement | C, soumettre, M, retirer (les siennes) | L, approuver, refuser |
| Décision de modération | — | — | L (les siennes) | L (les siennes) | C, L |
| Signalement (V2) | — | C | — | C | L, traiter |

### Règles métier
1. **Devis privé** : visible uniquement par son auteur et par le client de la demande.
2. L'admin n'a pas d'accès aux devis dans l'application (le propriétaire du projet Firebase les voit toutefois dans la console : à dire dans les conditions d'utilisation).
3. **Valider une entreprise** et **approuver une annonce** sont deux décisions distinctes.
4. Un devis par entreprise et par demande.
5. Aucun compteur de devis visible des loueurs.
6. Un devis n'est jamais supprimé : il est retiré.
7. Toute modification du contenu d'une annonce approuvée la remet « en attente ».

### Droits par écran
| Écran | Accès | Actions |
|---|---|---|
| Accueil / annonces | Tous | Consulter ; se connecter pour agir |
| Inscription / connexion | Visiteur | Créer un compte, se connecter |
| Mes demandes | Client | Créer, modifier sans devis, annuler |
| Détail demande + devis | Client propriétaire | Comparer, accepter, refuser |
| Demandes ouvertes | Entreprise validée | Consulter, filtrer, répondre |
| Mes devis | Entreprise validée | Modifier ou retirer avant décision |
| Mes véhicules | Entreprise | Ajouter, photo |
| Mes annonces | Entreprise validée | Créer, soumettre, retirer |
| Administration | Admin | Valider, approuver, refuser avec motif |

[**↑ Retour au sommaire**](#sommaire)

---

<a id="s4"></a>
## 4. Inventaire des fonctionnalités

P0 = MVP, P1 = première version utile, P2 = plus tard.

| ID | Fonctionnalité | Acteur | Prio | Dépend de | Complexité | Critère d'acceptation |
|---|---|---|---|---|---|---|
| F01 | Inscription e-mail avec rôle | Visiteur | P0 | — | faible | Le compte créé a le rôle choisi ; « admin » est refusé par la base |
| F02 | Connexion, déconnexion, garde de routes | Tous | P0 | F01 | faible | Une route protégée sans session renvoie à la connexion |
| F03 | Profil entreprise (nom, type, ville, téléphone) | Entreprise | P0 | F01 | faible | Créé au statut « en attente » |
| F04 | Validation d'entreprise (console au MVP) | Admin | P0 | F03 | faible | Avant validation, lecture des demandes refusée ; après, autorisée |
| F05 | Publier une demande | Client | P0 | F02 | moyenne | Date de fin ≥ début, personnes ≥ 1, budget entier en Ar |
| F06 | Liste des demandes ouvertes | Entreprise | P0 | F04, F05 | faible | La demande apparaît sans le téléphone du client |
| F07 | Ajouter un véhicule | Entreprise | P0 | F04 | faible | Marque, modèle, places enregistrés |
| F08 | Importer et compresser une photo | Entreprise | P0 | F07 | moyenne | Photo de 4 Mo enregistrée sous 200 Ko et affichée sur un second téléphone |
| F09 | Envoyer un devis avec véhicule | Entreprise | P0 | F06, F07 | moyenne | Un second devis de la même entreprise est impossible |
| F10 | Consulter et comparer les devis | Client | P0 | F09 | moyenne | Prix, chauffeur, carburant, caution, photo visibles côte à côte (mobile : cartes) |
| F11 | Accepter ou refuser un devis | Client | P0 | F10 | moyenne | La demande devient « attribuée » ; aucune autre acceptation possible |
| F12 | Contact révélé au loueur choisi | Système | P0 | F11 | moyenne | Le loueur choisi lit le numéro ; les autres reçoivent un refus |
| F13 | Notification in-app et locale | Client, Entreprise | P0 | F09, F11 | moyenne | App en cours d'exécution : un nouveau devis déclenche une notification Android |
| F14 | Règles de sécurité testées | Système | P0 | F01–F12 | forte | L'entreprise B ne peut lire aucun devis de A, même par requête directe |
| F15 | États vides, erreurs, hors ligne | Tous | P0 | — | moyenne | En mode avion, un message s'affiche et aucun faux succès |
| F16 | Modifier / annuler demande, retirer devis | Client, Entreprise | P1 | F05, F09 | faible | Après retrait, le devis n'est plus acceptable |
| F17 | Écran admin (validation) | Admin | P1 | F04 | faible | Refus impossible sans motif |
| F18 | Créer et soumettre une annonce | Entreprise | P1 | F07 | moyenne | Invisible au client tant qu'elle est « en attente » |
| F19 | Modérer les annonces | Admin | P1 | F18 | moyenne | Approuvée : visible ; refusée : motif lu par le loueur |
| F20 | Parcourir les annonces | Visiteur | P1 | F19 | faible | Seules les annonces approuvées sont retournées |
| F21 | Question / devis révisé (option B) | Client, Entreprise | P1 | F09 | moyenne | Une question, une réponse, visibles des deux seuls |
| F22 | Cache SQLite en lecture (P0 si le prof l'exige) | Tous | P1 | F10 | forte | En mode avion, les dernières demandes et devis restent lisibles |
| F23 | Push FCM app fermée | Système | P2 | serveur de confiance | forte | Notification reçue après fermeture de l'app |
| F24 | Disponibilités, entretien | Entreprise | P2 | F07 | moyenne | Un véhicule indisponible est signalé |
| F25 | Avis et signalements | Client, Admin | P2 | F11 | moyenne | Avis possible seulement après un devis accepté |

[**↑ Retour au sommaire**](#sommaire)

---

<a id="s5"></a>
## 5. MVP du cours

**Périmètre : F01 à F15.** Le parcours demande → devis → choix, avec photo et notification.

- **Connexion** : deux rôles réels.
- **Image** : la photo du véhicule accompagne le devis et aide le client à choisir.
- **Notification** : « Nouveau devis » et « Devis accepté ».

### Écrans
1. Connexion / inscription
2. Profil entreprise + « en attente de validation »
3. Client : mes demandes
4. Client : nouvelle demande
5. Client : détail demande + devis
6. Entreprise : demandes ouvertes
7. Entreprise : détail demande + formulaire de devis
8. Entreprise : mes véhicules + ajout avec photo
9. Entreprise : mes devis

### Préparé à la main (à annoncer pendant la démo)
- Compte admin et validation des entreprises dans la console.
- Un client et deux entreprises de démonstration.
- Appel téléphonique final hors application.

### Scénario de démonstration
1. Entreprise C s'inscrit : accès refusé tant qu'elle n'est pas validée.
2. Validation dans la console : accès ouvert.
3. Le client publie « Antananarivo → Antsirabe, 3 jours, 7 personnes, avec chauffeur ».
4. Entreprise A ajoute un véhicule avec photo et envoie un devis.
5. Le client reçoit la notification.
6. Entreprise B envoie son devis et ne voit pas celui de A.
7. Le client compare et accepte A.
8. A reçoit la notification et voit le téléphone ; B voit « non retenu ».

[**↑ Retour au sommaire**](#sommaire)

---

<a id="s6"></a>
## 6. Sprints

### Sprint 0 — Cadrage
- **Objectif** : lever Q1 à Q4.
- **Tâches** : questions au prof → figer le périmètre → modèle → maquettes basse fidélité.
- **Livrable** : documents alignés.
- **Reporté** : tout code nouveau.

### Sprint 1 — Comptes et rôles
- **Tâches** : F01 → F02 → F03 → F04 → règles des profils.
- **Dépend de** : sprint 0.
- **Livrable** : deux rôles, validation effective.
- **Reporté** : écran admin, SMS.

### Sprint 2 — Demande et devis
- **Tâches** : règles → F05 → F06 → F07 → F09 → F10 → F11 → F12.
- **Dépend de** : sprint 1.
- **Livrable** : parcours complet sans image.
- **Reporté** : négociation, annonces.

### Sprint 3 — Image, notification, APK (fin du MVP)
- **Tâches** : F08 → F13 → F14 → F15 → APK → répétition de la démo.
- **Dépend de** : sprint 2.
- **Livrable** : APK de démonstration.
- **Reporté** : push app fermée.

### Sprint 4 — Première version utile
- **Tâches** : F16 → F17 → F18 → F19 → F20 → F21.
- **Livrable** : les deux parcours.
- **Reporté** : entretien, avis.

### Ensuite
F22 à F25, puis migration Supabase.

### Répartition proposée (si vous êtes deux)
| Personne 1 | Personne 2 |
|---|---|
| Auth, règles, modèle, devis (côté données) | Écrans, photo, notification, maquettes |

Seul : garder le même ordre et reporter F17 à F22.

[**↑ Retour au sommaire**](#sommaire)

---

<a id="s7"></a>
## 7. User flows

### Inscription / connexion
```mermaid
flowchart TD
  A[Visiteur] --> B{Compte ?}
  B -- Non --> C[Inscription + rôle]
  B -- Oui --> D[Connexion]
  C -- e-mail utilisé ou mot de passe faible --> C
  D -- identifiants faux ou hors ligne --> D
  C --> E{Rôle}
  D --> E
  E -- client --> F[Mes demandes]
  E -- entreprise --> G[Statut de validation]
```

### Validation d'entreprise
```mermaid
flowchart TD
  A[Profil complété] --> B[En attente]
  B --> C{Décision admin}
  C -- valide --> D[Accès aux demandes]
  C -- refuse avec motif --> E[Refusée]
  E -- corrige et resoumet --> B
  D -- abus --> F[Suspendue]
```

### Demande → devis → choix
```mermaid
flowchart TD
  A[Client publie] --> B[Demande ouverte]
  A -- champ invalide --> A
  B --> C[Entreprise validée consulte]
  C --> D[Envoie un devis privé]
  D -- déjà envoyé ou demande fermée --> X[Refus]
  D --> E[Client notifié et compare]
  E -- refuse --> F[Devis refusé, demande ouverte]
  E -- accepte --> G[Demande attribuée]
  G --> H[Contact révélé au loueur choisi]
  E -- devis retiré ou expiré --> X
  B -- annulation ou date passée --> I[Fermée]
```

### Annonce → approbation → visibilité
```mermaid
flowchart TD
  A[Entreprise validée] --> B[Brouillon]
  B --> C[Soumise : en attente]
  C --> D{Admin}
  D -- approuve --> E[Visible]
  D -- refuse avec motif --> F[Refusée]
  F -- corrige --> C
  E -- modification --> C
  E -- retrait ou expiration --> G[Retirée]
```

[**↑ Retour au sommaire**](#sommaire)

---

<a id="s8"></a>
## 8. Modèle de données

### Entités (indépendantes du fournisseur)
| Entité | Attributs essentiels | Contraintes |
|---|---|---|
| Utilisateur | id, nom, e-mail, rôle, créé le | rôle non modifiable par l'utilisateur |
| Client | utilisateur, téléphone | 1–1 avec Utilisateur |
| Entreprise | utilisateur, nom, type, ville, téléphone, statut | 1 compte = 1 entreprise au MVP |
| Demande | client, départ, destination, début, fin, personnes, type voiture, chauffeur, budget?, conditions, statut | ouverte → attribuée / annulée / expirée |
| ContactDemande | demande, téléphone, moyen préféré, entreprise choisie? | privé, 1–1 avec Demande |
| Devis | demande, client, entreprise, véhicule, prix total, carburant, kilométrage, caution?, chauffeur, conditions, validité, statut | unique (demande, entreprise) |
| Message (P1) | devis, auteur, texte | au plus un échange au début |
| Véhicule | entreprise, marque, modèle, places, type | appartient à une entreprise |
| Photo | véhicule, image, taille, type | 1 au MVP, 3 ensuite |
| Annonce | entreprise, véhicule?, titre, prix, unité, disponibilités, chauffeur, carburant, kilométrage, caution, statut | visible si approuvée |
| DécisionModération | admin, cible, type, décision, motif, date | jamais modifiée |

### Cardinalités
- Client 1 — N Demande
- Demande 1 — N Devis ; au plus **un** accepté
- Entreprise 1 — N Devis, N Véhicule, N Annonce
- Véhicule 1 — N Photo
- Devis 1 — N Message
- Entreprise ou Annonce 1 — N DécisionModération

### Devis ≠ Annonce
| | Devis | Annonce |
|---|---|---|
| Origine | Réponse à une demande | Initiative du loueur |
| Visibilité | Deux parties | Publique |
| Modération | Aucune avant envoi | Approbation obligatoire |
| Prix | Total pour ce trajet et ces dates | Indicatif, par jour ou par service |
| Fin | Acceptation, refus, retrait, expiration | Retrait, expiration |

### Traduction Firestore (indicative)
| Chemin | Remarque |
|---|---|
| `users/{uid}` | rôle |
| `admins/{uid}` | créé à la main dans la console |
| `entreprises/{uid}` | statut |
| `demandes/{demandeId}` | sans téléphone |
| `demandes/{demandeId}/prive/contact` | téléphone, entreprise choisie |
| `devis/{demandeId}_{entrepriseId}` | champs `clientId`, `entrepriseId` |
| `vehicules/{vehiculeId}` | photo compressée au MVP |
| `annonces/{annonceId}` | statut, copie des infos du véhicule |
| `decisions/{id}` | journal |

Le devis garde une **copie** des infos du véhicule et une miniature : il ne change pas si le véhicule est modifié.

### Équivalents Supabase
| Concept | Supabase |
|---|---|
| Auth Firebase | Supabase Auth |
| Collections | Tables PostgreSQL avec clés étrangères |
| Identifiant composé du devis | `UNIQUE (demande_id, entreprise_id)` |
| Règles Firestore | Row Level Security |
| Lot d'écritures d'acceptation | Fonction SQL transactionnelle |
| Photo en base64 | Supabase Storage |
| Écoute temps réel | Realtime |

Conseil : isoler les accès aux données dans des services (`demandeService`, `devisService`), sans appel Firestore dans les écrans.

[**↑ Retour au sommaire**](#sommaire)

---

<a id="s9"></a>
## 9. Sécurité et image

**Masquer un bouton n'est pas une protection.** L'interface guide, les règles de la base décident.

| Exigence | Contrôle interface | Règle serveur |
|---|---|---|
| Devis privés | Liste « mes devis » | Lecture si `uid` = `entrepriseId` ou `clientId` ; requête filtrée sur ce même champ |
| Un seul devis | Bouton remplacé par « Voir mon devis » | Id imposé `demandeId_uid` |
| Entreprise validée | Menu masqué | Vérifier le statut de `entreprises/{uid}` à chaque création et lecture de demande |
| Demandes du client | Filtre | Écriture et lecture complète si `clientId` = `uid` |
| Contact | Affiché après choix | Lecture par le client ou l'entreprise choisie |
| Admin | Route réservée | Document `admins/{uid}` existant, jamais modifiable depuis l'app |
| Statuts | Boutons conditionnels | Transitions autorisées seulement ; un loueur ne peut ni se valider ni approuver |
| Acceptation | Confirmation | Lot atomique : devis accepté + demande attribuée + entreprise choisie |

Points d'attention :
- Les règles ne masquent pas un champ : toute donnée sensible va dans un **document séparé**.
- Le prix des concurrents ne doit être copié ni dans la demande ni dans une notification.
- Les appels `exists` / `get` des règles sont [**limités par requête**](https://docs.cloud.google.com/firestore/quotas) : garder les lots petits.
- Tester avec l'émulateur : au moins un test de refus par ligne du tableau.

### Stockage de l'image
| Solution | Coût / prérequis | Risques | Verdict |
|---|---|---|---|
| Image compressée dans Firestore | Spark | 1 MiB par document, +33 % en base64, consomme le quota | **MVP** |
| Cloud Storage | [**Blaze obligatoire**](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024) | Carte bancaire ; dépassement facturé | Décision explicite seulement |
| Supabase Storage | Gratuit limité | Pause après inactivité ; lier l'auth Firebase aux droits complique | À la migration |

Si Blaze est envisagé : un quota gratuit subsiste, mais un abus ou une erreur peut être facturé, et une alerte de budget n'arrête pas les dépenses. **Ne pas l'activer sans accord explicite.**

Règles de l'image au MVP :
- Côté application : environ 800 px de large, JPEG, 200 Ko maximum.
- Côté règles : refuser une chaîne trop longue.
- Désactiver l'indexation du champ image.
- Charger la photo seulement à l'écran de détail ou en miniature.

### Notification
| Méthode | App ouverte | Arrière-plan | App fermée | Prérequis |
|---|---|---|---|---|
| Écoute Firestore + [**notification locale**](https://capacitorjs.com/docs/apis/local-notifications) | Oui | Tant que le processus vit, non garanti | Non | Permission Android 13+ |
| FCM envoyé depuis la console | Selon gestion | Oui | Oui | Envoi manuel |
| FCM automatique | Oui | Oui | Oui | Serveur de confiance (Cloud Functions = Blaze, ou serveur externe) |

MVP : écoute + notification locale. Ne jamais placer la clé serveur FCM dans l'application.

### Sources des limites
- [**Forfaits Firebase**](https://firebase.google.com/pricing)
- [**Quotas Firestore**](https://docs.cloud.google.com/firestore/quotas)
- [**Règles et requêtes**](https://firebase.google.com/docs/firestore/security/rules-query)
- [**Facturation SMS**](https://firebase.google.com/docs/auth/faq-and-troubleshooting)
- [**Offres Supabase**](https://supabase.com/pricing)

[**↑ Retour au sommaire**](#sommaire)

---

<a id="s10"></a>
## 10. Écrans et maquettes

| Écran | Mobile | Desktop | États à dessiner |
|---|---|---|---|
| Connexion / inscription | Une colonne | Carte centrée | chargement, erreur, hors ligne |
| Statut entreprise | Message plein écran | Carte | en attente, refusée, validée |
| Mes demandes | Cartes | Liste + détail | vide, ouverte, attribuée |
| Nouvelle demande | Formulaire en sections | Deux colonnes | erreurs de champ, envoi |
| Comparaison des devis | Cartes empilées | Tableau | aucun devis, accepté, retiré |
| Demandes ouvertes | Cartes + filtre | Grille | vide, déjà répondu |
| Formulaire de devis | Une colonne | Demande à gauche, devis à droite | demande fermée |
| Véhicule + photo | Aperçu en haut | Deux colonnes | compression, image trop lourde, permission refusée |
| Mes devis | Cartes | Tableau | envoyé, accepté, non retenu |

**Ordre** : 1) demande → devis → comparaison ; 2) véhicule et photo ; 3) connexion et statuts ; 4) Design System ; 5) desktop. Les annonces et l'admin viennent au sprint 4. Ne rien maquetter de la liste des exclusions.

[**↑ Retour au sommaire**](#sommaire)

---

<a id="s11"></a>
## 11. Documents à mettre à jour

| Document | Changement | À aligner avec |
|---|---|---|
| `Cahier-des-charges.md` | Marketplace, acteurs, exclusions, forfait | Tous |
| `Fonctionnalites.md` | F01–F25, priorités, critères | Sprints |
| Modèle de données | Devis, Annonce, contact privé | Règles |
| User flow | Les 4 flux, retrait de la réservation directe | Écrans |
| Sprint / `Todo.md` | Sprints 0 à 4 | Fonctionnalités |
| `README.md` | But, installation, APK, comptes de démo, limites | Cahier des charges |
| `Tiavina.md`, `Celina.md` | Répartition réelle | Sprints |
| `prompt/` | Retirer les consignes de l'ancien périmètre | Cahier des charges |

Vocabulaire unique partout : **demande, devis, annonce, entreprise, validation, approbation**. Éviter « offre » seul et « réservation ».

[**↑ Retour au sommaire**](#sommaire)

---

<a id="s12"></a>
## 12. Recommandation finale

**Construire d'abord : demande → devis privés avec photo → choix → notification.** Ce parcours prouve la valeur (comparer sans exposer les prix) et couvre les trois exigences du professeur.

### Trois prochaines actions
1. Poser au professeur les questions Q1 à Q4.
2. Montrer le scénario de démo à 4 ou 5 loueurs : répondraient-ils à une demande, et avec quelles informations ?
3. Écrire le modèle et les règles des devis, puis tester le refus entre entreprises avant les écrans.

### Dans le MVP
Inscription et connexion à deux rôles, validation d'entreprise par la console, demande, véhicule avec une photo, devis privé, comparaison, acceptation ou refus, contact révélé, notification in-app et locale, règles testées.

### Expressément exclu du MVP
- Annonces publiques et leur modération
- Écran d'administration
- Chat et négociation
- Paiement (Mvola, Orange Money…)
- Contrats électroniques
- Géolocalisation temps réel
- Avis, likes, commentaires
- Entretien et gestion complète de flotte
- Réservation directe
- Push app fermée
- Connexion par SMS

[**↑ Retour au sommaire**](#sommaire)