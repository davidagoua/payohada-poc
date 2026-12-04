# PAYOHADA V7 — kit de recette VPS
Ce kit ajoute un assistant d'installation à la V7 existante, sans prétendre compléter les fonctionnalités métier. Ne pas utiliser avec des données salariales réelles avant recette et validation réglementaire.

1. Décompresser dans un nouveau dossier sur un VPS Linux doté de Docker Compose v2, curl et openssl. Vérifier que le port local 3070 est libre et que le projet Compose payohada-v7-premium-recette n'existe pas déjà.
2. Exécuter `bash installer-vps.sh`. Le script génère des secrets indépendants, construit les images, initialise une base distincte et crée un administrateur. En cas d'échec, conserver .env et diagnostiquer avant de reprendre manuellement. Ne pas supprimer les volumes d'une installation existante.
3. Configurer un reverse proxy HTTPS sur le sous-domaine choisi vers 127.0.0.1:3070. Ouvrir /login puis /v7.
4. Lire V7-RECETTE.md pour les limites fonctionnelles et contrôles obligatoires. Adapter les commandes Compose de ce document au nom de projet payohada-v7-premium-recette.

Vérifications effectuées : syntaxe Bash de l'installateur. Compilation et tests applicatifs non exécutés : dépendances npm absentes du cache et Docker indisponible dans l'environnement de préparation. L'installateur lui-même n'a pas été exécuté sur un VPS. Paiements, IA et intégrations externes non activés. Les règles de paie non validées restent bloquées. Aucun changement sur le serveur existant.
