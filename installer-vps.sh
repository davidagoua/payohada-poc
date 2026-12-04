#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")"
command -v docker >/dev/null || { echo 'Installer Docker Engine et Compose v2 avant de continuer.'; exit 1; }
docker compose version >/dev/null
command -v openssl >/dev/null
command -v curl >/dev/null
[[ ! -e .env ]] || { echo '.env existe déjà : arrêt pour protéger les secrets et les données.'; exit 1; }
read -rp 'URL HTTPS du sous-domaine de recette (sans slash final) : ' url
[[ "$url" =~ ^https://[a-zA-Z0-9.-]+$ ]] || { echo 'URL invalide'; exit 1; }
read -rp 'Email administrateur : ' email
[[ "$email" =~ ^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$ ]] || exit 1
read -rsp 'Mot de passe administrateur (16 caractères minimum) : ' password; echo
[[ ${#password} -ge 16 ]] || exit 1
umask 077
for key in DB_PASSWORD SESSION_SECRET APP_ENCRYPTION_KEY DOCUMENT_ENCRYPTION_KEY; do printf '%s=%s\n' "$key" "$(openssl rand -hex 32)"; done > .env
printf 'NEXT_PUBLIC_APP_URL=%s\nPUBLIC_REGISTRATION=false\nSTORAGE_PROVIDER=local\nOPENAI_API_KEY=\nOPENAI_MODEL=gpt-4.1-mini\n' "$url" >> .env
compose=(docker compose -p payohada-v7-premium-recette -f docker-compose.v7.yml)
"${compose[@]}" config --quiet
"${compose[@]}" build
"${compose[@]}" up -d postgres
"${compose[@]}" run --rm app npx prisma db push
"${compose[@]}" run --rm -T -e ADMIN_EMAIL="$email" app sh -c 'IFS= read -r ADMIN_PASSWORD; export ADMIN_PASSWORD; npm run v7:bootstrap' <<< "$password"
unset password
"${compose[@]}" up -d app
for i in {1..60}; do if curl -fsS http://127.0.0.1:3070/api/health; then echo; echo 'Service joignable localement. Configurer HTTPS puis effectuer la recette.'; exit 0; fi; sleep 2; done
exit 1
