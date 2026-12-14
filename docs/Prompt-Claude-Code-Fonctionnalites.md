# Prompt Claude Code — définir les fonctionnalités de SwiftyCar

Depuis la racine du dépôt, demande à Claude Code de lire `docs/Cahier-des-charges.md`, `docs/Fonctionnalites.md` et la réponse du loueur dans l'annexe 12 avant de répondre. Les documents actuels peuvent contenir l'ancienne orientation « gestion de flotte » : utilise la nouvelle vision ci-dessous comme direction proposée, signale les contradictions et recommande quoi mettre à jour. Ce prompt sert à l'analyse : ne modifie aucun fichier et n'écris pas de code avant que je le demande.

---

## Prompt à envoyer

Tu es un **analyste fonctionnel et concepteur de produit numérique**. Aide-moi à définir clairement les fonctionnalités d'une application appelée **SwiftyCar**, destinée au marché malgache. Je développe ce projet seul et dois produire une première version fonctionnelle pour un cours. Je veux que ce travail puisse ensuite évoluer en une vraie plateforme utile.

### 1. Vision du produit

SwiftyCar est une plateforme de mise en relation pour la location de voitures. Elle doit aider les clients à trouver une offre adaptée et permettre aux entreprises de location de recevoir des demandes et de présenter leurs véhicules.

Le fonctionnement central envisagé comporte **deux parcours distincts** :

1. **Demande d'un client et devis privés**
   - Un client publie un besoin : ville ou trajet, dates, nombre de personnes, type de voiture, avec ou sans chauffeur, budget, conditions souhaitées et moyen de contact.
   - Les entreprises autorisées à répondre consultent les demandes et peuvent envoyer chacune un devis au client.
   - Le client peut consulter et comparer les devis qu'il a reçus.
   - **Une entreprise ne voit jamais les devis envoyés par les autres entreprises.** Chaque devis est privé entre l'entreprise qui l'a envoyé et le client concerné. Les devis ne sont pas des commentaires publics.
   - Le client peut poser des questions, négocier si cette fonction est retenue, puis choisir ou refuser un devis.

2. **Offre publique d'une entreprise**
   - Une entreprise peut publier une annonce de location pour un véhicule ou une offre de service, avec prix, dates/disponibilités, chauffeur, carburant, kilométrage, caution et autres conditions nécessaires.
   - L'annonce n'est visible aux clients qu'après approbation d'un administrateur.
   - Distingue clairement cette annonce publique du devis privé envoyé en réponse à une demande.

La plateforme peut aussi comporter un espace entreprise pour gérer une flotte, les photos, les caractéristiques des véhicules et, à terme, leur entretien. Ne suppose pas que toute cette gestion doit être terminée dans la première version : priorise-la selon sa contribution aux deux parcours ci-dessus et au rendu du cours.

### 2. Acteurs et contrôle d'accès

Étudie au minimum ces acteurs :

- **Visiteur** : découvre les offres publiques et peut s'inscrire/se connecter selon les règles à définir.
- **Client** : publie et suit ses demandes, reçoit des devis privés, échange avec les entreprises et choisit une offre.
- **Entreprise de location** : gère son profil et ses véhicules, consulte les demandes accessibles, envoie ses propres devis et soumet des annonces publiques à validation.
- **Administrateur** : valide ou refuse les entreprises, modère les annonces publiques et surveille les signalements.

Précise les droits de chaque acteur par écran et par action. La validation d'une entreprise et l'approbation d'une annonce sont deux décisions distinctes. Une entreprise non validée ne doit pas pouvoir répondre aux demandes ni publier une offre publique.

### 3. Contraintes et contexte

- Projet pédagogique : **Vue 3, Ionic, Capacitor, Firebase Auth et Cloud Firestore** sont les technologies prévues pour le rendu du cours.
- Une migration ou adaptation vers **Supabase est envisagée plus tard**. Le modèle conceptuel doit donc décrire le métier avant de dépendre des collections Firebase.
- Les exigences immédiates du professeur à couvrir sont : **connexion, notification et import/téléversement d'image**.
- L'application vise Madagascar : interface française, prix en Ariary, connexion parfois faible, usage fréquent sur Android.
- Le projet Firebase est sur le forfait Spark. Ne présume pas que Cloud Storage est activable gratuitement : évalue les limites actuelles et compare les solutions possibles pour l'image (Storage si le projet le permet, image compressée dans Firestore pour une démo de petite taille, ou autre solution justifiée). Signale les risques, les limites et les prérequis à vérifier. Ne recommande pas d'activer la facturation sans expliquer les conséquences et sans en faire une décision explicite.
- J'ai recueilli une première réponse d'un loueur : il conduit lui-même un Grand Starex ; son activité est irrégulière et saisonnière ; des agences peuvent l'appeler pour des courses ; les prix et conditions varient selon la voiture et le trajet ; le carburant est souvent à la charge du client, parfois estimé selon la consommation ; la caution varie surtout pour les locations sans chauffeur. C'est **un seul témoignage**, donc traite ces éléments comme des hypothèses à valider, pas comme des règles universelles.
- Les anciens documents parlent d'un gestionnaire de flotte et d'une réservation directe. Repère les parties réutilisables, obsolètes ou contradictoires. Ne considère pas l'ancien périmètre comme déjà validé.

### 4. Travail demandé

À partir de cette vision et des documents présents dans le dépôt, propose un catalogue fonctionnel **cohérent, priorisé et réalisable pour un développeur seul**, sans écrire de code ni modifier le dépôt.

Présente le résultat dans cet ordre :

1. **Reformulation du produit** en quelques phrases et proposition de valeur pour le client et pour le loueur.
2. **Hypothèses, contradictions et questions ouvertes**. Sépare les faits connus des suppositions. Ne bloque pas toute la réponse sur les questions : formule des options et indique l'hypothèse provisoire la plus raisonnable.
3. **Acteurs et matrice des permissions** : qui peut lire, créer, modifier, supprimer, approuver ou refuser quoi ? Fais ressortir explicitement la confidentialité des devis entre une entreprise et le client.
4. **Inventaire des fonctionnalités** sous forme de tableau avec : identifiant, fonctionnalité, acteur, priorité, dépendances, risque/complexité et critère d'acceptation vérifiable.
5. **MVP du cours** : le plus petit parcours complet qui démontre connexion, notification et image, tout en illustrant réellement la mise en relation client–entreprises. Donne les écrans nécessaires, le parcours de démonstration et ce qui doit être simulé ou préparé manuellement si nécessaire. Évite de proposer seulement un formulaire d'ajout de voiture si cela ne démontre pas le cœur marketplace.
6. **Découpage en versions/sprints** : MVP de démonstration, première version utile, évolutions suivantes. Pour chaque sprint, indique objectif, tâches dans l'ordre, dépendances, résultat livrable et ce qu'on reporte.
7. **User flows textuels ou Mermaid** pour : inscription/connexion ; validation d'entreprise ; demande client → devis privés → choix ; publication d'une annonce → approbation admin → visibilité client. Inclus les principaux états d'erreur et refus.
8. **Modèle conceptuel de données indépendant du fournisseur** : entités, attributs essentiels, cardinalités et contraintes. Examine au minimum Utilisateur, Client, Entreprise, Demande, Devis, Message (si nécessaire), Véhicule, Photo, Annonce/Offre publiée et décision de modération. Indique les différences entre `Devis` privé et `Annonce` publique. Puis donne une proposition indicative de traduction Firestore et les équivalents possibles dans Supabase, sans faire dépendre le modèle conceptuel des chemins techniques.
9. **Sécurité et confidentialité** : comment garantir que les entreprises ne lisent pas les devis des concurrentes, qu'un client ne consulte que ses demandes/devis, et que seul un administrateur approuve les entreprises et annonces. Distingue contrôles d'interface et règles serveur/base de données.
10. **Écrans et maquettes à produire** pour le MVP, en mobile et desktop, avec les états importants. Recommande un ordre de conception qui évite de maquetter les fonctions rejetées.
11. **Liste des documents du dépôt à mettre à jour** (`Cahier-des-charges.md`, `Fonctionnalites.md`, modèle, user flow, sprint, README éventuellement) et les décisions à aligner entre eux.
12. **Recommandation finale courte** : quel MVP construire en premier, pourquoi il prouve la valeur du produit et les trois prochaines actions concrètes.

### 5. Règles de qualité

- Reste réaliste pour un développeur seul et un délai de cours court. Estime la complexité relativement (`faible`, `moyenne`, `forte`), sans inventer un calendrier précis si aucune date n'est fournie.
- Priorise les parcours de bout en bout plutôt qu'une longue liste de pages isolées.
- N'ajoute pas par défaut paiement intégré, géolocalisation temps réel, application de chat complète, contrats électroniques ou fonctionnalités sociales de likes/commentaires publics. Présente-les seulement comme pistes futures si elles répondent à un besoin démontré.
- Laisse la négociation simple et maîtrisable pour le MVP (par exemple échange limité ou coordonnées visibles après consentement), et explique les options avant de recommander.
- Pour chaque fonctionnalité, donne un critère testable, pas une formule vague comme « interface intuitive ».
- Pour toute recommandation technique ou limite Firebase susceptible d'avoir changé, vérifie la documentation officielle et cite les sources. N'invente pas les règles de facturation ni les capacités du forfait.
- Signale clairement les décisions que je dois confirmer moi-même ou faire valider par le professeur.
- Termine par un périmètre MVP sans ambiguïté et une liste courte des fonctions expressément exclues de ce MVP.

---

## Notes après la réponse de Claude Code

À compléter après analyse, sans appliquer automatiquement toutes les propositions :

- Fonctionnalités retenues :
- Fonctionnalités écartées ou reportées :
- Hypothèses à valider auprès d'autres loueurs :
- Décisions à confirmer avec le professeur :
- Documents à mettre à jour en premier :

