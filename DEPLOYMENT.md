# AM-Bodenleger — Production Deployment (Ubuntu 22.04 + aaPanel)

This guide deploys the Next.js App Router app as a Node.js process behind Nginx
(aaPanel reverse proxy). Do not change server settings automatically from CI —
apply the steps below on the host.

## Requirements

| Item | Version / note |
| --- | --- |
| OS | Ubuntu 22.04 LTS |
| Panel | aaPanel (Nginx + SSL) |
| Node.js | **20.9+** (LTS 20 or 22 recommended) |
| Package manager | npm (ships with Node) |
| Process manager | PM2 |
| Reverse proxy | Nginx (aaPanel site) |

Check Node:

```bash
node -v
npm -v
```

If Node is missing, install via NodeSource or nvm, for example:

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs
sudo npm install -g pm2
```

## GitHub Actions deploy (Katror-style)

Workflow: `.github/workflows/deploy.yml`  
Server script: `scripts/deploy-vps.sh`

On push to `master`/`main` (or manual **Run workflow**), GitHub SSHs into the VPS and runs:

```bash
cd /var/www/am-bodenleger
git fetch origin <branch>
git reset --hard origin/<branch>
bash scripts/deploy-vps.sh
```

`deploy-vps.sh` runs `npm ci`, `npm run build`, then PM2 reload via `ecosystem.config.cjs`.

### One-time server setup

```bash
sudo mkdir -p /var/www/am-bodenleger
sudo chown -R $USER:$USER /var/www/am-bodenleger
cd /var/www
git clone git@github.com:kkreshnik1999/am-bodenlieger.git am-bodenleger
# or HTTPS with a deploy key / credential helper

cd /var/www/am-bodenleger
cp .env.example .env
nano .env   # fill production values

# Ensure the server can `git fetch` (deploy key with read access recommended)
ssh -T git@github.com
```

Nginx should proxy to `127.0.0.1:3000`.

### GitHub secrets

| Secret | Example |
| --- | --- |
| `VPS_HOST` | Server IP (not Cloudflare-proxied domain) |
| `VPS_USER` | `root` or deploy user |
| `VPS_PORT` | `22` (or aaPanel SSH port) |
| `VPS_SSH_KEY` | Full private key for VPS login |

## Required environment variables

Copy `.env.example` to `.env.production` (or `.env`) on the server and fill in:

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Public URL, e.g. `https://www.am-bodenleger.de` |
| `RESEND_API_KEY` | Yes for contact mail | Resend API key (server-only) |
| `CONTACT_EMAIL` | Yes for contact mail | Inbox receiving inquiries |
| `FROM_EMAIL` | Yes for contact mail | Verified Resend sender |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | No | Google Search Console token |
| `PORT` | No | Defaults to `3000` via start script / PM2 |
| `HOSTNAME` | No | Bind address; use `0.0.0.0` behind Nginx |

Never commit real `.env` files. Never expose `RESEND_API_KEY` to the browser.

Also fill business data in `src/data/site.ts` (address, phone, email, hours,
service area) before going live legally (Impressum / Datenschutz).

## Installation

```bash
cd /www/wwwroot/am-bodenleger   # or your chosen path
git clone <YOUR_REPO_URL> .
# or upload/extract the project archive

cp .env.example .env
nano .env                       # set production values

npm ci
```

Use `npm ci` in production for reproducible installs from `package-lock.json`.

## Build

```bash
npm run build
```

This must complete without errors. Optional checks before deploy:

```bash
npm run typecheck
npm run lint
```

## Start commands

Foreground (smoke test):

```bash
npm run start
# listens on 0.0.0.0:3000
```

### PM2 (recommended)

A project file is included: `ecosystem.config.cjs`.

```bash
npm run build
pm2 start ecosystem.config.cjs
pm2 status
pm2 logs am-bodenleger
pm2 save
pm2 startup   # follow the printed systemd command once
```

Useful PM2 commands after code updates:

```bash
git pull
npm ci
npm run build
pm2 reload am-bodenleger
```

## Port configuration

- Next.js listens on **port 3000** (bound to `0.0.0.0`).
- Nginx publicly serves **80 / 443** and proxies to `127.0.0.1:3000`.
- Open port 3000 only on localhost; do not expose it publicly if Nginx is the edge.

To change the app port, update both:

1. `ecosystem.config.cjs` (`args` / `env.PORT`)
2. Nginx `proxy_pass` target

## Nginx reverse proxy example (aaPanel)

In aaPanel → Website → your domain → Config, use a location similar to:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name am-bodenleger.de www.am-bodenleger.de;

    # After SSL is issued, aaPanel usually adds listen 443 ssl and certificates.

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";

        proxy_read_timeout 60s;
        proxy_send_timeout 60s;
    }

    # Optional: deny direct access to sensitive paths if ever exposed statically
    location ~ /\. {
        deny all;
    }
}
```

Reload Nginx after edits (aaPanel “Save” / reload, or `nginx -t && nginx -s reload`).

## SSL configuration checklist

- [ ] Domain DNS A/AAAA records point to the server IP
- [ ] Website created in aaPanel for the domain
- [ ] SSL certificate issued (Let’s Encrypt via aaPanel)
- [ ] Force HTTPS enabled
- [ ] `NEXT_PUBLIC_SITE_URL` uses `https://…`
- [ ] HSTS is already set by the Next.js app headers; keep TLS terminating at Nginx
- [ ] Mixed content: all assets load over HTTPS

## Domain configuration checklist

- [ ] Prefer one canonical host (`www` or apex) and redirect the other in aaPanel/Nginx
- [ ] Canonical URL matches `NEXT_PUBLIC_SITE_URL`
- [ ] `sitemap.xml` and `robots.txt` resolve on the live domain
- [ ] Contact form POST `/api/contact` works over HTTPS
- [ ] Resend domain/sender verified for `FROM_EMAIL`
- [ ] Impressum + Datenschutz completed with real company data

## Process management compatibility

- Single Node process (`instances: 1`) — in-memory rate limiting is per process
- For multiple instances, replace rate limiting with Redis/Upstash
- App is reverse-proxy compatible (`X-Forwarded-For` / `X-Forwarded-Proto` respected by contact rate limiting and Nginx headers)

## Security notes for operators

- Keep Node, npm, and OS packages updated
- Restrict SSH; deploy with a non-root user when possible
- Store secrets only in server `.env` / PM2 env
- Monitor `pm2 logs` for delivery failures without pasting API keys into tickets

## Quick recovery

```bash
pm2 restart am-bodenleger
pm2 logs am-bodenleger --lines 100
nginx -t
```

If the contact form returns HTTP 503, Resend env vars are missing or incomplete.
If it returns HTTP 502, Resend rejected the send — verify domain/API key without logging secrets.
