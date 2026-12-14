# Décisions d'implémentation

- Le modèle `companies/cars/rentals` existant est remplacé progressivement par `users`, `companies`, `requests`, `privateContacts`, `quotes`, et `vehicles`, conformément à `docs/Analyse-fonctionnelle.md`.
- L'identifiant entreprise reste l'UID du propriétaire pour simplifier les règles et le lien au compte. Le document entreprise porte `status` (`pending`, `approved`, `rejected`).
- Les données de contact restent dans `privateContacts/{requestId}` ; elles ne sont jamais copiées dans une demande ni dans une notification.
- Les photos sont compressées en JPEG sous 200 Ko. L'image est incluse dans les documents du véhicule et les devis ne gardent qu'une copie des champs nécessaires.
- La tâche hérite d'une branche non propre préexistante. Les commits fonctionnels seront listés dans `docs/COMMITS_A_FAIRE.md` plutôt que d'inclure le travail déjà présent dans un commit accidentel.
