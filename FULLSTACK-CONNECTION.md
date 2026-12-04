# Connexion Front ↔ Backend ↔ PostgreSQL

## 1. Front
Les pages React/Next.js affichent les données retournées par le backend. Les composants clients utilisent `fetch('/api/...', { credentials: 'include' })` lorsque nécessaire.

## 2. Backend
Les routes dans `app/api/` contrôlent la session, les droits du dossier, valident les entrées, puis appellent Prisma.

## 3. Prisma
`lib/db.ts` expose un `PrismaClient`. Le schéma est dans `prisma/schema.prisma`.

## 4. PostgreSQL
La connexion est définie dans `DATABASE_URL`. Aucun identifiant PostgreSQL n'est exposé au navigateur.

## 5. Sécurité multi-tenant
Les données sont filtrées par organisation et par accès dossier via `lib/access.ts`.

## 6. Flux exemple : salariés

UI `/employees` → API `/api/employees` → `requireDossierAccess()` → `db.employee.findMany/create()` → PostgreSQL.

## 7. Flux exemple : paie

UI `/payroll` → `/api/payroll/run` → moteur de paie → `PayrollRun` + `Payslip` + `AuditLog` → PostgreSQL.
