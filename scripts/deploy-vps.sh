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
# Prefer sudo rm/chown because passwordless sudo is available for cleanup on this VPS.
echo "==> Cleaning previous install/build artifacts"
if command -v sudo >/dev/null 2>&1; then
  sudo rm -rf node_modules .next
  sudo chown -R "$(whoami):$(whoami)" "$ROOT_DIR" || true
else
  rm -rf node_modules .next
fi

# Restore original WP media into public/images when leftover uploads exist on the VPS.
echo "==> Looking for original WordPress uploads"
mkdir -p public/images
UPLOAD_CANDIDATES=(
  "/var/www/am-bodenleger/wp-content/uploads/2026/09"
  "/www/wwwroot/am-bodenleger.com/wp-content/uploads/2026/09"
  "/www/wwwroot/am-bodenleger/wp-content/uploads/2026/09"
  "/var/www/html/wp-content/uploads/2026/09"
  "/home/*/web/*/public_html/wp-content/uploads/2026/09"
)
for pattern in "${UPLOAD_CANDIDATES[@]}"; do
  for dir in $pattern; do
    if [ -d "$dir" ]; then
      echo "    Found uploads: $dir"
      cp -n "$dir"/* public/images/ 2>/dev/null || true
    fi
  done
done

# Map common original filenames into stable local paths used by the app.
copy_named() {
  local src_glob="$1"
  local dest="$2"
  local match
  match="$(ls public/images/$src_glob 2>/dev/null | head -n 1 || true)"
  if [ -n "$match" ] && [ -f "$match" ]; then
    cp -f "$match" "public/images/$dest"
    echo "    Mapped $(basename "$match") -> $dest"
  fi
}
copy_named "AM-Bodenleger-Logo.png" "logo.png"
copy_named "*Interior*" "interior.jpg"
copy_named "*Parkett*" "parkett.jpg"
copy_named "*Vinyl.jpg" "vinyl.jpg"
copy_named "Modernes-Badezimmer*" "Modernes-Badezimmer-mit-Fliesen.jpg"
copy_named "Moderne-Kuche*" "Moderne-Kuche-mit-Fliesen-Backsplash-scaled.jpg"
copy_named "*Vorher*" "Badsanierung-Dusseldorf-vorher.jpg"
copy_named "*Nachher*" "Badsanierung-Dusseldorf-nachher.jpg"
copy_named "*Projekt-d10*" "AM-Bodenleger-Projekt-d10.jpg"
copy_named "*Projekt-d11*" "AM-Bodenleger-Projekt-d11.jpg"
copy_named "*Projekt-d12*" "AM-Bodenleger-Projekt-d12.jpg"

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
