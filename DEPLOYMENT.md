# Déploiement V5

## Staging

1. Créer les secrets et ne pas reprendre les valeurs d’exemple.
2. Lancer PostgreSQL + stockage objet privé.
3. `npm ci`, `npx prisma generate`, `npx prisma migrate deploy`, `npm run build`.
4. Laisser `ALLOW_UNVALIDATED_CI_PACK=false`.
5. Créer/valider le pack réglementaire et les cas de recette avant d’autoriser un run CI.
6. Vérifier `/api/health`, sauvegarde PostgreSQL et restauration d’un document.

Le fichier `docker-compose.staging.yml` fournit un environnement de recette avec PostgreSQL et MinIO. Le bucket `payohada-private` doit être créé et rester privé.

## Production

- HTTPS obligatoire ;
- secret manager ;
- PostgreSQL managé avec sauvegardes/PITR ;
- stockage objet privé chiffré ;
- logs centralisés et alertes ;
- sauvegarde/restauration testées ;
- CSP adaptée au domaine final ;
- pentest avant ouverture générale ;
- pack CI `ACTIVE` uniquement après validation métier documentée.
