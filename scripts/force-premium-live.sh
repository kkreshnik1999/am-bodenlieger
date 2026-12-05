#!/usr/bin/env bash
set -euo pipefail

cd /var/www/am-bodenleger

echo "==> Ensure premium build is current"
if [ ! -f .next/BUILD_ID ]; then
  echo "Missing .next build"
  exit 1
fi

echo "==> Start premium Next on :3002"
pm2 delete amb-premium >/dev/null 2>&1 || true
pm2 start ./node_modules/next/dist/bin/next --name amb-premium -- start -H 0.0.0.0 -p 3002
sleep 3
curl -sf --max-time 8 http://127.0.0.1:3002/ >/dev/null

echo "==> Try to free :3000 (works only if listener is ours)"
fuser -k 3000/tcp >/dev/null 2>&1 || true
sleep 1

if ss -ltn | grep -q ':3000 '; then
  echo "Port 3000 still held by root next-server."
  echo "Updating handoff script and attempting sudo -n handoff..."
  if sudo -n true 2>/dev/null; then
    sudo -n bash /var/www/am-bodenleger/scripts/handoff-pm2-to-deploy.sh
  else
    echo "Need root once. Premium is live on http://SERVER:3002"
    echo "Run: sudo bash /var/www/am-bodenleger/scripts/handoff-pm2-to-deploy.sh"
  fi
else
  echo "==> :3000 free — binding premium app for nginx"
  pm2 delete amb-premium >/dev/null 2>&1 || true
  pm2 delete am-bodenleger >/dev/null 2>&1 || true
  pm2 start ecosystem.config.cjs
  pm2 save
  sleep 2
  curl -sI --max-time 8 http://127.0.0.1:3000/ | head -10
fi

pm2 status
