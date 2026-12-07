# Audit de l'état actuel

## Résumé

1. Connexion, inscription, liste, fiche, réservation et notification ont des implémentations dans `src/`.
2. La garde protège les pages qui portent `requiresAuth`, mais « Mes locations » n'a pas de route enregistrée.
3. La réservation n'impose pas une date de fin strictement après le début et ne vérifie pas sa validité dans le service.
4. Le prix total est calculé sur la fiche ; l'indisponibilité désactive la réservation en masquant le formulaire.
5. Firestore utilise un cache local persistant ; aucune base SQLite n'est présente.
6. Le fichier de règles Firestore est dans le dépôt, mais son déploiement n'est pas vérifié.
7. `.env` est ignoré et la configuration Firebase vient de variables d'environnement.
8. Les tests présents ne couvrent que le squelette `HomePage`.
9. `npm run lint` échoue sur 11 erreurs ; `npx vue-tsc --noEmit` réussit.

## Fonctionnalités

| Fonctionnalité | Statut | Preuve (fichier:ligne) |
|---|---|---|
| Connexion e-mail/mot de passe avec message d'erreur | Partiel : connexion et toast implémentés ; le toast affiche principalement le code Firebase | [LoginPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/LoginPage.vue:16), lignes 42-57 |
| Inscription e-mail/mot de passe | Présent ; la création connecte l'utilisateur puis dirige vers `/home` | [InscriptionPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/InscriptionPage.vue:19), lignes 53-66 |
| Liste des voitures depuis `cars` | Partiel : lecture, carte, prix en Ar, disponibilité et vide sont prévus ; les données de la console (6 voitures) ne sont pas vérifiables dans le dépôt | [VoituresPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/VoituresPage.vue:22), lignes 24-40, 65-79 |
| Fiche voiture | Partiel : lecture, détails, dates, état indisponible et prix calculé présents ; absence de gestion d'erreur de lecture réseau explicite | [VoitureDetailPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/VoitureDetailPage.vue:17), lignes 63-79 |
| Réserver une voiture | Partiel : création `rentals` et mise à jour de `cars.disponible` sont présentes ; validations de dates incomplètes, voir « Écarts au contrat » | [reservations.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/services/reservations.ts:5), lignes 9-25 ; [VoitureDetailPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/VoitureDetailPage.vue:87) |
| Mes locations | Partiel : lecture des réservations et état vide présents, mais la page n'est pas routée et n'est donc pas atteignable par le lien actuel | [MesLocationsPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/MesLocationsPage.vue:17), lignes 47-54 ; [router/index.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/router/index.ts:13) |
| Notification locale de confirmation | Partiel : permission puis notification native immédiate ; texte différent du libellé demandé, et erreur seulement écrite en console | [notifications.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/services/notifications.ts:4), lignes 8-23 |
| Déconnexion dans Voitures | Présent ; appelle `signOut` puis retourne au login | [VoituresPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/VoituresPage.vue:6), lignes 81-84 |
| Garde de connexion | Partiel : `utilisateurCourant()` attend l'état Firebase et la garde contrôle les routes protégées ; route « Mes locations » absente | [auth.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/auth.ts:5), [router/index.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/router/index.ts:29) |
| Données de démonstration (6 voitures, dont 1 indisponible) | Non vérifié : aucune donnée Firestore n'est incluse dans le dépôt ; la page sait afficher le champ de disponibilité | [VoituresPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/VoituresPage.vue:36) |

## Inventaire et conventions

`src/` contient 636 lignes réparties entre démarrage et configuration (`main.ts` 41, `App.vue` 9, `firebase.ts` 30), auth et routeur (11 et 36), types (16), styles (2), deux services (36 et 23) et six pages : HomePage (61), Inscription (68), Login (58), MesLocations (54), VoitureDetail (106), Voitures (84). Les décomptes sont ceux de `wc -l` ; les fichiers correspondants sont dans `src/`.

`HomePage.vue` est encore la page Ionic de démonstration (« Blank », « Ready to create an app? ») : [HomePage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/HomePage.vue:1), lignes 5-23. Elle est importée mais inutilisée ; le parcours déclaré redirige vers `/login`, puis `/home` utilise `VoituresPage` : [router/index.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/router/index.ts:10), lignes 13-20. C'est du code mort apparent et un import signalé par ESLint.

Les pages emploient `<script setup lang="ts">` (ex. [LoginPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/LoginPage.vue:27)) et des imports nommés Ionic ; les imports sont regroupés plutôt qu'un import par composant. Les imports `@/` et les exports Firebase partagés sont utilisés ([firebase.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/firebase.ts:18)). Les lectures Firestore simples sont dans les pages liste/fiche, comme l'autorise la convention ; réservation et notification sont dans `src/services/`. Les erreurs de login/liste/réservation utilisent des toasts, mais la fiche et « Mes locations » n'ont pas de catch avec toast ([VoitureDetailPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/VoitureDetailPage.vue:70), [MesLocationsPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/MesLocationsPage.vue:47)). Les libellés visibles sont en français, à l'exception de la page de démonstration inutilisée.

## Écarts au contrat (README §5)

- `cars` utilise `marque`, `modele`, `prixParJour`, `image`, `disponible` aux noms attendus ; l'application convertit les documents en type `Voiture` avec `prixParJour: number` et `disponible: boolean`, sans validation d'exécution des types Firestore : [types.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/types.ts:1), [VoituresPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/VoituresPage.vue:68).
- `rentals` écrit les champs convenus `userId`, `carId`, `dateDebut`, `dateFin`, `statut`, mais ajoute `carNom` (champ absent du contrat) : [reservations.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/services/reservations.ts:16). L'interface « Mes locations » dépend de ce champ supplémentaire : [MesLocationsPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/MesLocationsPage.vue:22).
- `reserver(carId, dateDebut, dateFin): Promise<string>` correspond à la signature attendue : [reservations.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/services/reservations.ts:5). Il crée la location et passe `disponible` à `false` (lignes 16-25), mais ne vérifie pas les dates ni l'utilisateur via `utilisateurCourant()` ; il lit directement `auth.currentUser` (lignes 6-7).
- `mesReservations()` existe et filtre `rentals` par utilisateur connecté ; sa promesse retourne `Reservation[]`, type qui comprend `userId` et `carNom` en plus de l'identifiant, voiture, dates et statut décrits dans le contrat : [reservations.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/services/reservations.ts:28), [types.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/types.ts:9). L'utilisateur absent produit une liste vide (lignes 29-30).
- `notifierReservation(nomVoiture): Promise<void>` correspond à la signature, et demande la permission avant planification : [notifications.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/services/notifications.ts:4). Le corps obtenu est « {voiture} est réservée. », plutôt que « Réservation confirmée : {voiture} » (lignes 15-18).

## Écrans de la maquette

| Écran / état | Statut | Preuve (fichier:ligne) |
|---|---|---|
| Connexion avec erreur | Partiel : toast d'erreur présent, mais rendu en code technique Firebase | [LoginPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/LoginPage.vue:42) |
| Liste à l'état vide | Présent : « Aucune voiture. » | [VoituresPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/VoituresPage.vue:22) |
| Fiche avec voiture indisponible | Présent : badge et message, formulaire absent dans cette branche | [VoitureDetailPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/VoitureDetailPage.vue:23) |
| Mes locations à l'état vide | Partiel : texte vide présent, bouton « Explorer les voitures » de la maquette absent | [MesLocationsPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/MesLocationsPage.vue:17) |
| Notification | Partiel : notification native présente avec titre et corps différents du texte attendu ; uniquement mobile | [notifications.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/services/notifications.ts:5) |
| Inscription | Présent dans l'application avec lien de retour ; écran non représenté dans l'image fournie | [InscriptionPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/InscriptionPage.vue:1), [LoginPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/LoginPage.vue:20) |

La référence visuelle est [Maquette.png](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/docs/Maquette.png) (sans numérotation de lignes). La route vers l'écran « Mes locations » n'est pas enregistrée dans la liste des routes : [router/index.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/router/index.ts:13).

## Réservation, prix et connexion

- La fiche refuse une date de début passée et une fin antérieure au début : [VoitureDetailPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/VoitureDetailPage.vue:90). Elle accepte une fin égale au début (comparaison `<`, ligne 93) alors que la décision demande une fin après le début. `nbJours` compte inclusivement les deux dates : même journée = un jour (lignes 63-67). Aucun contrôle ne confirme que la voiture est toujours disponible côté mise à jour atomique ; le service relit le document puis écrit en deux opérations ( [reservations.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/services/reservations.ts:9), lignes 24-25).
- Le prix total est `nbJours × prixParJour`, avec `?? 0` : [VoitureDetailPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/VoitureDetailPage.vue:68). Le piège `??` est respecté ici et dans les retours d'erreur ; `||` apparaît pour contrôler les dates saisies, pas comme valeur de secours (lignes 64 et 91).
- Le test d'existence `getDoc().exists()` est présent pour la fiche et pour le service de réservation : [VoitureDetailPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/VoitureDetailPage.vue:73), [reservations.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/services/reservations.ts:10).
- Les routes `/home` et `/voiture/:id` portent `meta.requiresAuth`; aucune route `/mes-locations` n'existe dans le tableau : [router/index.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/router/index.ts:13). `utilisateurCourant()` est employé dans la garde ; le service de réservation utilise `auth.currentUser` directement ( [auth.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/auth.ts:5), [reservations.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/services/reservations.ts:6)).

## Hors ligne et SQLite

Firestore est initialisé avec `persistentLocalCache` et un gestionnaire multi-onglet : [firebase.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/firebase.ts:24). La liste, la fiche et les locations demandent leurs données via `getDocs`/`getDoc` ; Firestore peut retourner les données déjà présentes dans son cache hors ligne. Sans cache pour le document demandé, la fiche ne trouve rien à afficher ou passe par son erreur non capturée ; une première liste/lecture de locations en erreur donne une page vide, avec toast seulement pour la liste ([VoituresPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/VoituresPage.vue:68), [VoitureDetailPage.vue](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/views/VoitureDetailPage.vue:73), [reservations.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/services/reservations.ts:33)). Une réservation hors ligne peut s'appuyer sur les données cache pour lire la voiture, mais les écritures ne sont pas confirmées par le serveur tant que la connexion ne revient pas ; ce comportement n'est pas testé dans le dépôt.

Une base SQLite pourrait être placée dans `src/services/` : elle stockerait les voitures téléchargées et les locations locales/en attente. Une synchronisation comparerait les changements locaux à Firestore au retour du réseau, puis actualiserait le stockage local depuis le serveur ; les conflits et l'identité d'une réservation à synchroniser restent à définir. Aucune dépendance SQLite n'apparaît dans les dépendances listées de `package.json` ([package.json](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/package.json:20)). Il faudrait aussi prévoir un adaptateur de stockage pour `ionic serve` dans le navigateur, car SQLite natif/Capacitor ne fournit pas à lui seul le stockage navigateur.

## Sécurité

- `.env` est dans `.gitignore` : [.gitignore](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/.gitignore:1). La configuration Firebase utilise `import.meta.env.VITE_FIREBASE_*` et aucune clé API Firebase écrite en dur n'a été trouvée dans les sources examinées : [firebase.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/src/firebase.ts:9). Le fichier `.env` n'a pas été ouvert.
- Des règles Firestore sont présentes dans `docs/firestore.rules` : lecture voitures authentifiée, mise à jour limitée au champ `disponible`, créations/lectures de locations liées à l'utilisateur ([firestore.rules](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/docs/firestore.rules:5)). Le déploiement de ces règles vers le projet Firebase n'est pas vérifiable depuis le dépôt.

## Tests et vérifications

- Test unitaire : monte `HomePage` et vérifie le texte de démonstration ; il ne couvre aucun parcours SwiftyCar : [example.spec.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/tests/unit/example.spec.ts:6).
- Test Playwright : ouvre la racine puis vérifie le texte de `HomePage` ; configuration pour Mobile Chrome et serveur Vite ([app.spec.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/tests/e2e/app.spec.ts:3), [playwright.config.ts](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/playwright.config.ts:15)). Connexion, erreurs, réservation, cache hors ligne, notification native et règles ne sont pas couverts.
- `npm run lint` (script défini dans [package.json](/home/tiavina-anjaranomena/WEB/MOBILE/SwiftyCar/package.json:10)) : **échec**, ESLint s'arrête avec 11 erreurs d'ordre des imports dans `src/auth.ts`, `src/router/index.ts`, `src/services/reservations.ts`, et import `HomePage` inutilisé dans `src/router/index.ts`; les étapes suivantes du script n'ont donc pas tourné.
- `npx vue-tsc --noEmit` : **réussite**, code de sortie 0, aucune sortie d'erreur.
- `git status --short` avant l'audit montrait déjà plusieurs fichiers modifiés/non suivis hors `docs/Audit.md` (`src/types.ts`, pages, services, `AGENTS.md`, `docs/Maquette.png`, `docs/User-flow.fig`, `docs/firestore.rules`, `prompt/`). Cette liste préexistante est conservée ; il n'est donc pas possible d'affirmer que le statut Git ne contient que le nouvel audit.

## Tâches priorisées

| Priorité | Tâche ciblée | Suivi |
|---|---|---|
| P1 | Enregistrer `/mes-locations` avec `requiresAuth` et valider le parcours après connexion | Celina (`docs/Celina.md`) |
| P1 | Corriger la validation de date pour imposer `dateFin > dateDebut`, et présenter les erreurs de lecture de fiche et locations avec un toast | Tiavina pour la fiche (`docs/Tiavina.md`), Celina pour locations (`docs/Celina.md`) |
| P1 | Faire vérifier/déployer les règles Firestore du dépôt et tester l'accès authentifié | Tiavina (`docs/Tiavina.md`) |
| P1 | Valider et intégrer les 6 voitures de démonstration dont une indisponible dans Firestore | Tiavina (`docs/Tiavina.md`) |
| P2 | Aligner le texte de notification sur « Réservation confirmée : {voiture} » et vérifier sur téléphone | Celina (`docs/Celina.md`) |
| P2 | Afficher des messages compréhensibles pour les erreurs de connexion et ajouter le bouton de découverte des voitures à l'état vide des locations | Tiavina pour connexion (`docs/Tiavina.md`), Celina pour locations (`docs/Celina.md`) |
| P2 | Résoudre les erreurs ESLint observées et retirer l'import inutilisé de HomePage | Tiavina (`docs/Tiavina.md`) |
| P3 | Analyser le besoin SQLite, le stockage des données et la synchronisation (sans installer de dépendance à ce stade) | Celina (`docs/Celina.md`) |
| P3 | Ajouter des tests du parcours connexion, états vides, réservation et règles, plus un contrôle manuel de notification native | Tiavina pour parcours (`docs/Tiavina.md`), Celina pour réservation/notification (`docs/Celina.md`) |
