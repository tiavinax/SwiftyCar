# Mission : maquettes écran par écran (HTML + PNG)

## PARAMÈTRES (à modifier avant de lancer)
- NOM_APP : SwiftyCar
- DESCRIPTION : mise en relation entre clients et loueurs de voitures à Madagascar
- DOSSIER : Maquette/
- STYLE : structure inspirée de Facebook
- VERT_CLAIR : #4CCB8A
- VERT_PALE : #E7F8EF
- BLEU : #1D6FD8
- BLANC : #FFFFFF
- FOND : #F0F4F2
- TEXTE : #14202B
- RADIUS : boutons et champs 12px, cartes 16px, feuilles 24px
- POLICE : Inter
- MOBILE : 390x844
- DESKTOP : 1440x900
- LANGUE : français, montants en Ariary (ex. 450 000 Ar)

## Sources
Lis `docs/Analyse-fonctionnelle.md` : rôles, écrans et règles métier.
N'invente aucune fonctionnalité absente du document.

## Style
- Comme Facebook pour l'organisation : barre du haut avec recherche et
  notifications, onglets à icônes, fil de cartes avec avatar, nom et date,
  boutons d'action en bas de carte, fenêtres du bas sur mobile.
- Desktop : trois colonnes (menu à gauche, fil au centre, infos à droite).
- Identité propre : n'utilise ni le logo, ni le nom, ni les icônes de Facebook.
- Vert clair, bleu et blanc dominants. Bleu pour l'action principale, vert pour
  les accents et les succès. Texte foncé sur le vert.
- Contraste lisible, zones tactiles d'au moins 48px.

## Règles techniques
- Un fichier HTML autonome par écran et par format, avec un CSS identique
  partout. Icônes en SVG dans le fichier.
- Données de démonstration fictives et réalistes.
- Génère chaque PNG à partir de son HTML avec Playwright, à la taille exacte.
- Regarde chaque PNG, corrige les débordements et textes coupés, puis refais-le.
- Ne modifie rien en dehors de DOSSIER.

## Nommage
DOSSIER/NOM_APP_<Lot>/
  01-connexion.html et 01-connexion.png
  02-mobile-connexion.html et 02-mobile-connexion.png

## Lots
1. Connexion : connexion, inscription, choix du rôle, attente de validation
2. Client : mes demandes, nouvelle demande, détail et comparaison des devis
3. Entreprise : demandes ouvertes, envoi d'un devis, mes devis
4. Véhicules et annonces : mes véhicules, ajout avec photo, annonces
5. Admin et profil : validations, modération, profil, notifications

## Déroulement
- Ne génère QUE le lot demandé. Ne commence jamais le suivant de toi-même.
- Au lot 1, crée aussi `DOSSIER/charte.css` ; les lots suivants la réutilisent.
- Dans chaque lot, montre aussi les états utiles : erreur, vide, chargement.
- À la fin du lot, liste les fichiers créés, puis attends mes corrections ou
  « lot suivant ».