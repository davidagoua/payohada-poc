# PAYOHADA V7 — candidat de recette, non certifié production
Base : archive V6 historique, pas le dépôt du freelance. Toutes les évolutions sont prioritaires. Ne pas écraser le serveur actuel.

## Installation sur VPS Linux avec Docker Compose v2
Créer un sous-domaine de recette, installer un reverse proxy HTTPS vers 127.0.0.1:3070 (certificat valide). Copier `.env.v7.example` vers `.env`, chmod 600, remplacer chaque secret par une valeur indépendante de `openssl rand -hex 32`, définir NEXT_PUBLIC_APP_URL exactement sans slash final. Ne jamais utiliser les valeurs exemple. Ne pas lancer le seed de démonstration. 
```
docker compose -p payohada-v7 -f docker-compose.v7.yml up -d --build
docker compose -p payohada-v7 -f docker-compose.v7.yml exec app npx prisma db push
docker compose -p payohada-v7 -f docker-compose.v7.yml exec app sh
# Dans le conteneur, saisir les variables sans les conserver dans le shell history
export ADMIN_EMAIL=admin@example.com
read -s ADMIN_PASSWORD; export ADMIN_PASSWORD
npm run v7:bootstrap
unset ADMIN_PASSWORD
exit
curl http://127.0.0.1:3070/api/health
```
Ouvrir /login, puis /v7. Activer PUBLIC_REGISTRATION seulement après ajout de protection anti-abus et validation de l'inscription. L'inscription crée une organisation suspendue, activation par administrateur. Facturation : planifier `docker compose -p payohada-v7 -f docker-compose.v7.yml exec -T app npm run v7:billing` chaque jour via cron ; création idempotente par mois. Sauvegarder PostgreSQL (pg_dump), volume documents et secrets de chiffrement séparément, tester restauration. Ne jamais exécuter db push sur la base de production existante sans migration revue.

## État réel des évolutions
- Console plateforme, plans, suspension, factures mensuelles : code et écran ajoutés ; suspension appliquée aux contrôles dossier principaux, audit complet des routes V6 encore nécessaire.
- Paiement : rapprochement manuel seulement. Mobile Money/carte : intégration prestataire et webhook authentifié non réalisés. Aucun paiement réel déclenché.
- Inscription : création de compte et dossier CI, activation manuelle ; vérification email, anti-abus et récupération de mot de passe à compléter.
- Historique : saisie unitaire persistante, pas import de masse ni intégration aux cumuls réglementaires.
- Logo : stockage PNG/JPEG et rendu sur nouveaux PDF ; anciens PDF en cache non modifiés.
- Simulateur : brut/net CI pilote, inversion numérique indicative ; validation réglementaire nécessaire.
- Solde de tout compte : addition de montants saisis, pas calcul légal automatique.
- Documents RH : stockage de texte saisi, pas modèles juridiques ni génération PDF complète.
- Congés : demande salarié persistante en DRAFT ; approbation via module V6 à vérifier, calcul de jours calendaires indicatif.
- Assistant IA : appel API optionnel, sans données dossier automatiques ; filtrage des données personnelles et limites de consommation à compléter.
- Mobile : portail web responsive avec bulletins clôturés et demandes ; pas application native ni PWA installable.
- Comptabilité : mapping stocké, export V6 non raccordé à ce mapping ; connecteurs externes non réalisés.
- Temps : saisie début/fin et durée ; pas pointeuse matérielle, validation ni transfert paie.

## Recette bloquante avant production
Installer dépendances, générer Prisma, compiler, exécuter tests V6 et tests d'intégration V7. Vérifier isolation entre deux organisations, accès salarié uniquement à ses bulletins, suspension sur chaque route, authentification/2FA, CSRF, limites d'envoi et d'API, sauvegarde/restauration, facturation idempotente, droits administrateur, PDF, reprise historique, calculs de paie et clôture. Valider chaque pack pays avec expert local. Ne pas activer les packs non validés. Vérifier dépendances et vulnérabilités, verrouiller versions. Aucun test de build ou de déploiement complet confirmé dans cette livraison.
