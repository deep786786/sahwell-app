# Sahwell — Full-Stack PWA, Community & Health Levels App

Sahwell is an installable Progressive Web App (PWA) for hyper-local neighbor help (10 km radius, 24-hour auto-expiring posts), community tips & knowledge sharing, and 6-pillar holistic wellness tracking backed by **Node.js + Express + SQLite (`node:sqlite`)**.

## Project Structure

- `server/index.js` — Server entry point (loads `.env` and starts HTTP server)
- `server/app.js` — Express REST API routes, media uploads, proxy-aware cookies, and static hosting
- `server/db.js` — SQLite schema (`node:sqlite` `DatabaseSync`) & clean database initialization
- `server/auth.js` — Session tokens + verified Google OAuth 2.0 ID token verification (`GOOGLE_CLIENT_ID`)
- `server/serializers.js` — API payload formatters
- `public/index.html` & `public/app.js` — Frontend UI & PWA client
- `public/manifest.webmanifest`, `public/sw.js`, `public/offline.html`, `public/icons/` — Installable PWA & offline shell
- `Dockerfile`, `.dockerignore`, `render.yaml`, `railway.json` — Cloud & container deployment configs
- `tests/api.test.js` — Automated end-to-end API test suite (`node --test`)

## Quick Start (Local)

1. Configure your Google OAuth Client ID and session secret:
   ```bash
   cp .env.example .env
   ```
   Set `GOOGLE_CLIENT_ID=<your-client-id>` (and optionally `SESSION_SECRET=<random-secret>`) in `.env`.
2. Install dependencies and start the server:
   ```bash
   npm install
   node server/index.js
   ```

Open `http://localhost:3000` in your browser.

## PWA Installation (Mobile & Desktop)

- **Chrome / Edge / Android**: Visit the live HTTPS (or `localhost`) URL and click **Install App** in the browser bar or open **Menu -> Install Sahwell App**.
- **iOS Safari**: Tap **Share -> Add to Home Screen**.
- Static app shell assets are cached via `public/sw.js`, while `/api/*` stays network-first so feed/wellness data never serves stale cached responses.

## Google OAuth 2.0 Setup (Required)

Sahwell requires live Google OAuth 2.0 authentication (there is no local/dev login bypass).

1. Open [Google Cloud Console](https://console.cloud.google.com/) -> **APIs & Services -> Credentials**.
2. Create an **OAuth client ID** (Application type: **Web application**).
3. Under **Authorized JavaScript origins**, add:
   - `http://localhost:3000` (for local testing)
   - Your production HTTPS domain (e.g. `https://sahwell.onrender.com`)
4. Copy `.env.example` to `.env` and set `GOOGLE_CLIENT_ID=<your-client-id>`.
5. Restart the server. The backend strictly verifies `idToken` (`aud`, `iss`, `exp`, and `email_verified`) via Google, and returns `503` if `GOOGLE_CLIENT_ID` is not configured.

## Deployment Options

### Option 1: Render (`render.yaml`)
1. Push this folder to a GitHub repository.
2. In Render, choose **New -> Blueprint** and select the repo (`render.yaml` auto-configures `/var/data` persistent disk for SQLite + `/var/data/uploads`).
3. Add your `GOOGLE_CLIENT_ID` and `SESSION_SECRET` in Render Environment Variables.

### Option 2: Railway (`railway.json` + `Dockerfile`)
1. Connect the repo in Railway (uses `Dockerfile` automatically).
2. Attach a single persistent Volume mounted at `/app/data` (`Dockerfile` sets `DB_PATH=/app/data/sahwell.db` and `UPLOADS_DIR=/app/data/uploads`, running as non-root `node`).
3. Set `GOOGLE_CLIENT_ID` and `SESSION_SECRET`, then deploy.

### Option 3: Docker (Any VPS / Fly.io / Cloud Run)
```bash
docker build -t sahwell-app .
docker run -d -p 3000:3000 \
  -v sahwell_data:/app/data \
  -e GOOGLE_CLIENT_ID="your-client-id" \
  sahwell-app
```

## Run Tests

```bash
node --test tests/api.test.js
```
