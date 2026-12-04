# PAYOHADA V6 — Full Stack PostgreSQL

Cette version fusionne le front métier PAYOHADA avec le backend Next.js / Prisma / PostgreSQL de la V5.

## Architecture

Navigateur → Next.js (UI + API) → Prisma → PostgreSQL

Le navigateur ne se connecte jamais directement à PostgreSQL.

## Modules connectés

- Authentification JWT httpOnly
- Tableau de bord dynamique
- Mode cabinet / portefeuille clients
- Dossiers
- Salariés
- Contrats et sorties
- Imports XLSX/CSV
- Rubriques de paie
- Absences / congés
- Prêts / avances
- Cycle de paie et runs versionnés
- Contrôles N/N-1
- Bulletins PDF sécurisés
- Exports paie / comptabilité / banque
- Déclarations & exports
- Portail salarié (aperçu connecté aux données)
- Conformité CI
- Invitations, rôles, 2FA et audit

## Installation locale

```bash
cp .env.example .env
docker compose up -d
npm install
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

Puis ouvrir `http://localhost:3000`.

### Compte de démonstration

- Email : `admin@payohada.cloud`
- Mot de passe : `Demo2026!`

## Connexion PostgreSQL

`.env` :

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/payohada?schema=public"
SESSION_SECRET="remplacer-par-une-cle-longue-et-aleatoire"
```

Toutes les lectures/écritures métier passent par les routes `/api/...`, qui utilisent Prisma (`lib/db.ts`).

## Important — conformité

Le pack Côte d'Ivoire reste en statut `REVIEW`. Les règles, assiettes, exonérations, régularisations et formats déclaratifs doivent être validés par des professionnels compétents avant paie réelle ou dépôt réglementaire.

## État de validation technique de cette livraison

Le code et la structure ont été générés et contrôlés statiquement. L'installation `npm install` a été tentée dans l'environnement de génération mais a expiré avant création de `node_modules`; le build Next.js final doit donc être exécuté sur la machine de développement ou le serveur de staging.
