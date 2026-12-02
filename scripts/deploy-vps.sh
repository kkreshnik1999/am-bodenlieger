#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "==> Deploying AM-Bodenleger from $(pwd)"

if [ ! -f .env ] && [ ! -f .env.production ]; then
  echo "Missing .env on server. Create ${ROOT_DIR}/.env before deploy."
  exit 1
fi

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is not installed on the server."
  exit 1
fi

if ! command -v npm >/dev/null 2>&1; then
  echo "npm is not installed on the server."
  exit 1
fi

if ! command -v pm2 >/dev/null 2>&1; then
  echo "PM2 is not installed on the server. Install with: npm i -g pm2"
  exit 1
fi

# Previous deploys may have left root-owned node_modules/.next (npm EACCES).
if command -v sudo >/dev/null 2>&1; then
  echo "==> Ensuring writable ownership for $(whoami)"
  sudo chown -R "$(whoami):$(whoami)" "$ROOT_DIR" || true
fi

echo "==> Cleaning previous install/build artifacts"
rm -rf node_modules .next

echo "==> Installing dependencies"
npm ci

echo "==> Building Next.js app"
npm run build

echo "==> Restarting PM2 process"
if pm2 describe am-bodenleger >/dev/null 2>&1; then
  pm2 reload ecosystem.config.cjs --update-env
else
  pm2 start ecosystem.config.cjs
fi

pm2 save

echo "==> Deployment finished"
pm2 status am-bodenleger || true
