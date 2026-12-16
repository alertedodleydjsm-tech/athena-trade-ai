# ATHENA TRADE AI — version de démarrage

Application web progressive (PWA) mobile-first et serveur Node.js/Express.

## Ce qui fonctionne
- Interface responsive iPhone/Safari.
- Sélecteur démo / suivi réel manuel.
- Journal local des opérations (localStorage), séparé par mode.
- Calculateur de risque indicatif.
- Endpoint de santé serveur.
- Endpoints de cours et séries temporelles Twelve Data, clé conservée côté serveur.
- Installation PWA de base.

## Ce qui n'est PAS intégré
- Aucun ordre n'est envoyé à Pocket Option.
- Aucun dépôt/retrait, portefeuille réel ou conservation de fonds.
- Pas encore de modèle IA branché : aucun signal affiché n'est présenté comme réel.
- Le journal réel est une saisie manuelle, pas une synchronisation avec le courtier.

## Installation locale
1. Installer Node.js 20 ou plus récent.
2. Copier `.env.example` vers `.env`.
3. Ajouter une clé Twelve Data dans `TWELVE_DATA_API_KEY` (facultatif pour lancer le serveur).
4. Exécuter `npm install`, puis `npm start`.
5. Ouvrir `http://localhost:3000`.

Pour un déploiement public, utiliser HTTPS, une base de données avec authentification, une politique de confidentialité, et ne jamais exposer les clés API dans le navigateur. Le journal actuel est stocké uniquement dans le navigateur et n'est pas synchronisé.

## Pocket Option
Cette application est un compagnon indépendant. Utilisez le site officiel Pocket Option pour toute opération. Ne saisissez jamais vos identifiants de courtier dans ATHENA. N'utilisez pas d'API non documentée ou d'automatisation non autorisée.
