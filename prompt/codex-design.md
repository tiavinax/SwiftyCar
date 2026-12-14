# Mission : refaire le design de SwiftyCar, niveau application mobile finie

Ce brief remplace toutes les consignes visuelles précédentes (Design System,
maquettes, règles de style du dépôt). Le périmètre fonctionnel, les règles
Firestore et les services ne changent pas.

## Autonomie
Ne demande aucune permission. Tranche toi-même, note tes choix dans
`docs/DESIGN.md` et va jusqu'au bout.

## Objectif
Une vraie application Android : claire, chaleureuse, moderne, agréable à une
main. Elle ne doit jamais ressembler à un site web réduit ni à un formulaire
d'administration.

## Système visuel (variables CSS dans `src/theme/`, aucune valeur en dur)
- Couleurs : bleu nuit #10294D, accent ambre #F2A33A (texte foncé dessus),
  fond #F5F7FB, surfaces blanches, texte #172033, secondaire #5B667A,
  succès, alerte et erreur avec fonds pâles. Contraste AA.
- Radius : 8 px (badges), 14 px (champs et boutons), 20 px (cartes),
  28 px (panneaux et feuilles du bas), rond pour avatars et bouton flottant.
  Plus aucun angle droit sur les composants.
- Espacements : 4, 8, 12, 16, 24, 32.
- Typographie : Inter embarquée localement (pas de CDN) ; 28/22/16/14/12.
- Ombres douces, une seule famille d'icônes (Ionicons), mode Ionic `md`.

## Structure mobile
- Barre d'onglets en bas, selon le rôle :
  client : Demandes, Annonces, Profil ;
  entreprise : Demandes, Mes devis, Véhicules, Annonces, Profil ;
  admin : Validations, Modération, Profil.
- Action principale accessible au pouce (bouton bas ou flottant).
- Zones tactiles d'au moins 48 px.
- Respect des zones sûres et du clavier (aucun champ masqué).
- Transitions natives Ionic, retour Android correct.

## Composants à créer et réutiliser
Bouton, champ, sélecteur de date, carte demande, carte devis, carte véhicule,
carte annonce, badge de statut, en-tête, état vide illustré (SVG simple créé
par toi), squelette de chargement, toast, feuille de confirmation.

## Écrans
- Traite tous les écrans existants, sans en oublier.
- Connexion et inscription : en-tête bleu à bas arrondis, formulaire en carte.
- Nouvelle demande : étapes courtes (trajet, dates, voiture, budget).
- Comparaison des devis : photo, prix en Ar bien visible, chauffeur,
  carburant, caution ; accepter demande une confirmation.
- Véhicule : grand aperçu photo et progression de l'envoi.
- Chaque liste a ses états : chargement, vide, erreur, hors ligne.

## Textes
Français simple. Retire les anciens textes de gestion de flotte
(« entretiens et échéances », « espace de gestion de votre agence ») :
SwiftyCar met en relation clients et loueurs.

## Corrections
- Avertissement `aria-hidden` à la navigation : retire le focus de l'élément
  avant de changer de page.
- Fais passer `npm run lint`, y compris les neuf fichiers signalés par Prettier.

## Android
Tu es autorisé à modifier `android/` pour l'icône, l'écran de démarrage, la
barre d'état, `npx cap sync` et l'APK debug. Cela lève l'interdiction du dépôt
sur ce dossier. En debug seulement, permets à l'APK de joindre les émulateurs
(trafic local autorisé, `adb reverse tcp:9098 tcp:9098` et
`adb reverse tcp:8085 tcp:8085`). Java 21 est installé.

## Vérification
- Captures Playwright de chaque écran à 360x800 et 412x915, dans
  `docs/captures/`. Regarde-les et corrige débordements, texte coupé,
  alignements et incohérences, puis recommence.
- Aucun défilement horizontal.
- Build, tests, règles et lint passent. N'affaiblis aucun test.
- Si le navigateur, l'APK ou le commit est bloqué, dis-le clairement et note
  les commandes à lancer. Ne déclare pas vérifié ce qui ne l'a pas été.

Commence par un inventaire des écrans, puis exécute.