# Architecture V5 — Pilote Côte d’Ivoire

## Principe

Le moteur commun orchestre les données de paie. Les règles légales sont isolées par pays dans `lib/payroll/countries/<pays>/`. Une période enregistre `engineVersion` et `rulePackVersion` afin de garantir la reproductibilité.

## Pack CI

`lib/payroll/countries/ci/rules.ts` contient les constantes du pack pilote et leurs sources. `engine.ts` applique la CNPS, l’ITS/RICF et la contribution employeur. Le taux AT/MP est porté par le dossier car il dépend du risque/secteur.

## Activation

`CountryRulePack` possède un statut DRAFT → REVIEW → VALIDATED → ACTIVE → RETIRED. Les cas de recette sont persistés dans `RulePackValidation`. Un calcul CI est refusé si le pack n’est pas VALIDATED/ACTIVE, sauf `ALLOW_UNVALIDATED_CI_PACK=true`, réservé au développement pilote.

## Documents

`lib/storage/private.ts` route vers un stockage chiffré local ou vers un stockage objet S3-compatible. En production, utiliser un bucket privé, chiffrement serveur/KMS, politique IAM minimale et versioning.

## Sécurité

Sessions httpOnly, rôles et accès dossier, 2FA TOTP, journal d’audit, documents privés, headers de sécurité et endpoint de santé. Les secrets doivent provenir d’un secret manager en production.
