#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "==> Deploying AM-Bodenleger from $(pwd)"

if [ ! -f .env ] && [ ! -f .env.production ]; then
  echo "Missing .env on server. Create ${ROOT_DIR}/.env before deploy."
  exit 1
fi

for cmd in node npm pm2; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "${cmd} is not installed on the server."
    exit 1
  fi
done

port_in_use() {
  ss -ltn 2>/dev/null | grep -q ':3000 ' || \
    netstat -ltn 2>/dev/null | grep -q ':3000 '
}

we_own_pm2_app() {
  pm2 describe am-bodenleger >/dev/null 2>&1
}

# Never use interactive sudo — Actions has no TTY / no passwordless sudo.
FOREIGN_PORT=0
if port_in_use && ! we_own_pm2_app; then
  FOREIGN_PORT=1
  echo "WARN: :3000 is held by another process (often root PM2)."
  echo "      Building in place; will not wipe .next or fight for the port."
  echo "      Run once as root to hand off: bash ${ROOT_DIR}/scripts/handoff-pm2-to-deploy.sh"
fi

if [ "$FOREIGN_PORT" -eq 0 ]; then
  echo "==> Stopping deploy-user PM2 app (if any)"
  pm2 stop am-bodenleger >/dev/null 2>&1 || true

  echo "==> Cleaning previous install/build artifacts"
  RM_ERR="$(mktemp)"
  if ! rm -rf node_modules .next 2>"$RM_ERR"; then
    if grep -q "Permission denied" "$RM_ERR" 2>/dev/null || [ -e node_modules ] || [ -e .next ]; then
      echo "WARN: root-owned artifacts detected — recreating app directory."
      PARENT="$(dirname "$ROOT_DIR")"
      BASE="$(basename "$ROOT_DIR")"
      TS="$(date +%Y%m%d%H%M%S)"
      BROKEN="${PARENT}/${BASE}.broken-${TS}"
      ENV_BACKUP="$(mktemp)"
      if [ ! -f .env ]; then
        echo "ERROR: cannot recover without .env"
        rm -f "$RM_ERR" "$ENV_BACKUP"
        exit 1
      fi
      cp -a .env "$ENV_BACKUP"
      cd "$PARENT"
      mv "$BASE" "$BROKEN"
      mkdir "$BASE"
      cd "$BASE"
      git clone https://github.com/kkreshnik1999/am-bodenlieger.git .
      cp -a "$ENV_BACKUP" .env
      rm -f "$ENV_BACKUP"
      ROOT_DIR="$(pwd)"
      echo "    Moved broken tree to ${BROKEN}"
      echo "    Remove later as root: sudo rm -rf ${BROKEN}"
    else
      cat "$RM_ERR" >&2 || true
      rm -f "$RM_ERR"
      exit 1
    fi
  fi
  rm -f "$RM_ERR"
else
  echo "==> Removing node_modules only (keep live .next while foreign process serves)"
  rm -rf node_modules || true
fi

echo "==> Looking for original WordPress uploads"
mkdir -p public/images
UPLOAD_CANDIDATES=(
  "/var/www/am-bodenleger/wp-content/uploads/2026/09"
  "/www/wwwroot/am-bodenleger.com/wp-content/uploads/2026/09"
  "/www/wwwroot/am-bodenleger/wp-content/uploads/2026/09"
  "/var/www/html/wp-content/uploads/2026/09"
)
for dir in "${UPLOAD_CANDIDATES[@]}"; do
  if [ -d "$dir" ]; then
    echo "    Found uploads: $dir"
    cp -n "$dir"/* public/images/ 2>/dev/null || true
  fi
done

copy_named() {
  local src_glob="$1"
  local dest="$2"
  local match
  match="$(ls public/images/$src_glob 2>/dev/null | head -n 1 || true)"
  if [ -n "$match" ] && [ -f "$match" ]; then
    if [ "$(basename "$match")" = "$dest" ] || [ "$match" -ef "public/images/$dest" ]; then
      echo "    Already mapped $(basename "$match")"
      return 0
    fi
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

if [ "$FOREIGN_PORT" -eq 1 ]; then
  # Root next-server writes cache into .next as root — deploy cannot overwrite it.
  # Build into a staging dir; handoff script promotes it after killing root PM2.
  echo "==> Building into .next-staging (live .next is root-owned)"
  rm -rf .next-staging
  # Drop stale generated types from the previous app shape so tsc does not
  # validate deleted routes (about/booking/...) against the old .next tree.
  rm -rf .next/types .next/dev 2>/dev/null || true
  NEXT_DIST_DIR=.next-staging npm run build
  if [ ! -f .next-staging/BUILD_ID ]; then
    echo "ERROR: staging build missing (.next-staging/BUILD_ID)."
    exit 1
  fi
  echo "==> Skipping PM2 restart (foreign process owns :3000)"
  if curl -sf --max-time 5 http://127.0.0.1:3000 >/dev/null; then
    echo "    Health check OK — site still served by existing process."
    echo "    Staging build ready. Promote + hand off with:"
    echo "      sudo bash ${ROOT_DIR}/scripts/handoff-pm2-to-deploy.sh"
    exit 0
  fi
  echo "ERROR: :3000 not healthy after staging build."
  exit 1
fi

echo "==> Building Next.js app"
npm run build

if [ ! -f .next/BUILD_ID ]; then
  echo "ERROR: production build missing (.next/BUILD_ID)."
  exit 1
fi

echo "==> Restarting PM2 process as $(whoami)"
pm2 delete am-bodenleger >/dev/null 2>&1 || true
if command -v fuser >/dev/null 2>&1; then
  fuser -k 3000/tcp >/dev/null 2>&1 || true
fi
pm2 start ecosystem.config.cjs
sleep 2

if ! curl -sf --max-time 5 http://127.0.0.1:3000 >/dev/null; then
  echo "ERROR: app not responding on :3000 after pm2 start."
  echo "If root PM2 holds the port, run: sudo bash ${ROOT_DIR}/scripts/handoff-pm2-to-deploy.sh"
  pm2 logs am-bodenleger --err --lines 30 --nostream || true
  exit 1
fi

pm2 save
echo "==> Deployment finished"
pm2 status am-bodenleger || true
curl -sI --max-time 5 http://127.0.0.1:3000 | head -5 || true
