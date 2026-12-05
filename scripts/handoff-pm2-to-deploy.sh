#!/usr/bin/env bash
# Run ONCE as root to stop the root PM2 daemon from owning :3000 and
# hand the app to the deploy user (used by GitHub Actions).
set -euo pipefail

APP_DIR="/var/www/am-bodenleger"
DEPLOY_USER="deploy"

if [ "$(id -u)" -ne 0 ]; then
  echo "Run as root: sudo bash $0"
  exit 1
fi

echo "==> Stopping root PM2 app on :3000"
export HOME=/root
export PM2_HOME=/root/.pm2
if command -v pm2 >/dev/null 2>&1; then
  pm2 delete am-bodenleger >/dev/null 2>&1 || true
  pm2 delete amb-premium >/dev/null 2>&1 || true
  pm2 kill >/dev/null 2>&1 || true
fi

if command -v fuser >/dev/null 2>&1; then
  fuser -k 3000/tcp >/dev/null 2>&1 || true
fi
sleep 1

echo "==> Fixing ownership for ${DEPLOY_USER}"
chown -R "${DEPLOY_USER}:www-data" "${APP_DIR}"
# Leave any *.broken-* / .next.dead-* trees for manual cleanup

if [ -f "${APP_DIR}/.next-staging/BUILD_ID" ]; then
  echo "==> Promoting .next-staging -> .next"
  rm -rf "${APP_DIR}/.next"
  mv "${APP_DIR}/.next-staging" "${APP_DIR}/.next"
fi

# Remove dead trees we can now delete as root
rm -rf "${APP_DIR}"/.next.dead-* "${APP_DIR}"/../am-bodenleger.broken-* 2>/dev/null || true

echo "==> Starting app as ${DEPLOY_USER}"
su - "${DEPLOY_USER}" -c "cd ${APP_DIR} && pm2 delete am-bodenleger >/dev/null 2>&1 || true; pm2 delete amb-premium >/dev/null 2>&1 || true; pm2 start ecosystem.config.cjs && pm2 save"

sleep 2
curl -sI --max-time 5 http://127.0.0.1:3000 | head -8 || true
HTML="$(curl -s --max-time 5 http://127.0.0.1:3000/ || true)"
echo "$HTML" | grep -q "Der richtige Boden" && echo "OK: premium headline present" || echo "WARN: headline missing"
echo "$HTML" | grep -q "Lilli-Marx" && echo "OK: address present" || echo "WARN: address missing"
echo "==> Handoff complete."
