# Configuration restante

1. Copier `.env.example` vers `.env`. La démo locale utilise `VITE_USE_EMULATORS=true` et ne demande aucune clé Firebase.
2. Pour un projet Firebase réel, activer Auth par e-mail et Firestore, puis renseigner les cinq variables `VITE_FIREBASE_*`. Le compte admin doit être provisionné depuis un environnement de confiance ; l’application interdit cette attribution.
3. Installer les dépendances avec `npm install`, puis lancer `npm run emulators`. Dans un second terminal, exécuter `npm run seed:demo`, puis `npm run dev`. Les cinq comptes de démo utilisent le mot de passe `demo1234`.
4. Java 21 et le SDK Android doivent être configurés localement avant la synchronisation Capacitor et la génération de l’APK debug. La synchronisation doit être vérifiée depuis la machine de développement.
5. Avant une publication réelle, vérifier les règles dans le projet Firebase et définir une politique de sauvegarde. Ne jamais ajouter `.env` à Git.
