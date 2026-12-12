const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { initDatabase } = require('../server/db');
const { createApp } = require('../server/app');

async function startTestServer() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sahwell-test-'));
  const dbPath = path.join(tmpDir, 'test.db');
  const uploadsDir = path.join(tmpDir, 'uploads');
  const db = initDatabase(dbPath);
  const { app } = createApp({ db, uploadsDir });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const addr = server.address();
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  return {
    baseUrl,
    db,
    uploadsDir,
    async close() {
      await new Promise((resolve) => server.close(resolve));
      db.close();
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  };
}

async function reqJson(baseUrl, urlPath, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.token) headers.Authorization = `Bearer ${options.token}`;
  if (options.body) headers['Content-Type'] = 'application/json';
  const res = await fetch(`${baseUrl}${urlPath}`, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

test('Sahwell full-stack API flow', async (t) => {
  const srv = await startTestServer();
  t.after(() => srv.close());

  let token = '';

  await t.test('health check, auth config, and boot session endpoint work', async () => {
    const h = await reqJson(srv.baseUrl, '/api/health');
    assert.equal(h.status, 200);
    assert.equal(h.data.ok, true);

    const cfg = await reqJson(srv.baseUrl, '/api/auth/config');
    assert.equal(cfg.status, 200);
    assert.equal(cfg.data.mode, 'dev_google_signin');
    assert.equal(cfg.data.devLoginAllowed, true);

    const sess = await reqJson(srv.baseUrl, '/api/auth/session');
    assert.equal(sess.status, 200);
    assert.equal(sess.data.authenticated, false);
  });

  await t.test('unauthenticated bootstrap returns 401', async () => {
    const r = await reqJson(srv.baseUrl, '/api/bootstrap');
    assert.equal(r.status, 401);
  });

  await t.test('Google login creates session and returns seeded bootstrap data', async () => {
    const r = await reqJson(srv.baseUrl, '/api/auth/google', {
      method: 'POST',
      body: { email: 'aarav.sahwell@gmail.com', name: 'Aarav Sharma' }
    });
    assert.equal(r.status, 200);
    assert.ok(r.data.token);
    assert.equal(r.data.user.email, 'aarav.sahwell@gmail.com');
    assert.ok(r.data.feedPosts.length >= 4);
    assert.ok(r.data.communityPosts.length >= 2);
    assert.equal(r.data.health.pillars.nothingness, 100);
    token = r.data.token;
  });

  await t.test('creating a feed post enforces 30-word limit and persists post + reply', async () => {
    const longReason = Array.from({ length: 31 }, (_, i) => `word${i + 1}`).join(' ');
    const bad = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token,
      body: { type: 'NEED', category: 'Food', title: 'Too long', reason: longReason }
    });
    assert.equal(bad.status, 400);

    const created = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token,
      body: {
        type: 'NEED',
        category: 'Water',
        title: 'Need 2 water bottles near Model Town',
        reason: 'Pipe repair in our street until 6 PM.'
      }
    });
    assert.equal(created.status, 201);
    const myPost = created.data.feedPosts.find((p) => p.title === 'Need 2 water bottles near Model Town');
    assert.ok(myPost);
    assert.equal(myPost.isOwner, true);

    const replied = await reqJson(srv.baseUrl, `/api/feed/${myPost.id}/replies`, {
      method: 'POST',
      token,
      body: { text: 'Bringing 2 sealed bottles in 10 minutes!', isVoice: false }
    });
    assert.equal(replied.status, 201);
    const updatedPost = replied.data.feedPosts.find((p) => p.id === myPost.id);
    assert.equal(updatedPost.replies.length, 1);

    const deleted = await reqJson(srv.baseUrl, `/api/feed/${myPost.id}`, {
      method: 'DELETE',
      token
    });
    assert.equal(deleted.status, 200);
    assert.equal(deleted.data.feedPosts.some((p) => p.id === myPost.id), false);
  });

  await t.test('media upload saves PNG file and serves it from /uploads', async () => {
    const tinyPngBase64 =
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a6p0AAAAASUVORK5CYII=';
    const up = await reqJson(srv.baseUrl, '/api/uploads', {
      method: 'POST',
      token,
      body: { dataUrl: `data:image/png;base64,${tinyPngBase64}` }
    });
    assert.equal(up.status, 201);
    assert.match(up.data.url, /^\/uploads\/.+\.png$/);

    const fetched = await fetch(`${srv.baseUrl}${up.data.url}`);
    assert.equal(fetched.status, 200);
  });

  await t.test('community post, thanks toggle, repost toggle, and comments persist', async () => {
    const created = await reqJson(srv.baseUrl, '/api/community', {
      method: 'POST',
      token,
      body: {
        title: 'Grow Tulsi on Windowsill',
        text: 'Give 4 hours of morning sunlight and avoid overwatering.',
        category: 'Tips & Tricks (Grow Plants)'
      }
    });
    assert.equal(created.status, 201);
    const post = created.data.communityPosts.find((c) => c.title === 'Grow Tulsi on Windowsill');
    assert.ok(post);
    assert.equal(post.thanks, 0);
    assert.equal(post.thanked, false);

    const toggledThanks = await reqJson(srv.baseUrl, `/api/community/${post.id}/thanks`, {
      method: 'POST',
      token
    });
    const afterThanks = toggledThanks.data.communityPosts.find((c) => c.id === post.id);
    assert.equal(afterThanks.thanks, 1);
    assert.equal(afterThanks.thanked, true);

    const toggledRepost = await reqJson(srv.baseUrl, `/api/community/${post.id}/repost`, {
      method: 'POST',
      token
    });
    const afterRepost = toggledRepost.data.communityPosts.find((c) => c.id === post.id);
    assert.equal(afterRepost.reposts, 1);
    assert.equal(afterRepost.reposted, true);

    const commented = await reqJson(srv.baseUrl, `/api/community/${post.id}/comments`, {
      method: 'POST',
      token,
      body: { text: 'Great tip, thank you!' }
    });
    assert.equal(commented.status, 201);
    const afterComment = commented.data.communityPosts.find((c) => c.id === post.id);
    assert.equal(afterComment.comments.length, 1);

    // Non-owner cannot delete another user's community post
    const forbiddenDel = await reqJson(srv.baseUrl, '/api/community/c1', {
      method: 'DELETE',
      token
    });
    assert.equal(forbiddenDel.status, 403);

    // Owner can delete their own community post
    const ownDel = await reqJson(srv.baseUrl, `/api/community/${post.id}`, {
      method: 'DELETE',
      token
    });
    assert.equal(ownDel.status, 200);
    assert.equal(ownDel.data.communityPosts.some((c) => c.id === post.id), false);
  });

  await t.test('security: unsafe image URLs, OAuth enforcement, and profile rename sync', async () => {
    const badFeed = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token,
      body: {
        type: 'NEED',
        category: 'Food',
        title: 'XSS Check',
        reason: 'Testing image URL scheme validation',
        image: 'javascript:alert(1)'
      }
    });
    assert.equal(badFeed.status, 400);

    const badComm = await reqJson(srv.baseUrl, '/api/community', {
      method: 'POST',
      token,
      body: {
        title: 'XSS Check',
        text: 'Testing image URL scheme validation',
        image: 'data:text/html,<script>alert(1)</script>'
      }
    });
    assert.equal(badComm.status, 400);

    // Create a post, then rename user and verify author updates on old post
    const createdFeed = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token,
      body: {
        type: 'GIVE HELP',
        category: 'Tools',
        title: 'Ladder Available',
        reason: 'Available all afternoon.'
      }
    });
    assert.equal(createdFeed.status, 201);
    const renamed = await reqJson(srv.baseUrl, '/api/profile', {
      method: 'PATCH',
      token,
      body: { name: 'Aarav Updated' }
    });
    assert.equal(renamed.status, 200);
    const updatedPost = renamed.data.feedPosts.find((p) => p.title === 'Ladder Available');
    assert.equal(updatedPost.author, 'Aarav Updated');

    // Enforce idToken when GOOGLE_CLIENT_ID is configured & validate claims
    const prevClientId = process.env.GOOGLE_CLIENT_ID;
    const origFetch = global.fetch;
    process.env.GOOGLE_CLIENT_ID = 'test-client.apps.googleusercontent.com';
    try {
      const bypass = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { email: 'attacker@gmail.com', name: 'Attacker' }
      });
      assert.equal(bypass.status, 401);

      // Mock Google tokeninfo endpoint for real OAuth verification checks
      global.fetch = async (url, init) => {
        if (String(url).startsWith('https://oauth2.googleapis.com/tokeninfo')) {
          const tokenVal = decodeURIComponent(String(url).split('id_token=')[1] || '');
          if (tokenVal === 'unverified_tok') {
            return new Response(
              JSON.stringify({
                aud: 'test-client.apps.googleusercontent.com',
                iss: 'https://accounts.google.com',
                email: 'user@gmail.com',
                email_verified: 'false',
                exp: String(Math.floor(Date.now() / 1000) + 3600)
              }),
              { status: 200, headers: { 'Content-Type': 'application/json' } }
            );
          }
          if (tokenVal === 'valid_tok') {
            return new Response(
              JSON.stringify({
                aud: 'test-client.apps.googleusercontent.com',
                iss: 'https://accounts.google.com',
                email: 'oauth.verified@gmail.com',
                name: 'OAuth Verified User',
                email_verified: 'true',
                exp: String(Math.floor(Date.now() / 1000) + 3600)
              }),
              { status: 200, headers: { 'Content-Type': 'application/json' } }
            );
          }
          return new Response('{}', { status: 400 });
        }
        return origFetch(url, init);
      };

      const unverifiedRes = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'unverified_tok' }
      });
      assert.equal(unverifiedRes.status, 401);

      const verifiedRes = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'valid_tok' }
      });
      assert.equal(verifiedRes.status, 200);
      assert.equal(verifiedRes.data.user.email, 'oauth.verified@gmail.com');
    } finally {
      global.fetch = origFetch;
      if (prevClientId === undefined) delete process.env.GOOGLE_CLIENT_ID;
      else process.env.GOOGLE_CLIENT_ID = prevClientId;
    }
  });

  await t.test('PWA manifest, icons, offline fallback, and service worker are served', async () => {
    const manRes = await fetch(`${srv.baseUrl}/manifest.webmanifest`);
    assert.equal(manRes.status, 200);
    const man = await manRes.json();
    assert.equal(man.short_name, 'Sahwell');
    assert.equal(man.display, 'standalone');
    assert.ok(man.icons.some((i) => i.sizes === '192x192'));
    assert.ok(man.icons.some((i) => i.sizes === '512x512'));

    const swRes = await fetch(`${srv.baseUrl}/sw.js`);
    assert.equal(swRes.status, 200);
    assert.match(swRes.headers.get('cache-control') || '', /no-cache/);

    const icon192 = await fetch(`${srv.baseUrl}/icons/icon-192.png`);
    assert.equal(icon192.status, 200);
    const icon512 = await fetch(`${srv.baseUrl}/icons/icon-512.png`);
    assert.equal(icon512.status, 200);
    const offline = await fetch(`${srv.baseUrl}/offline.html`);
    assert.equal(offline.status, 200);
  });

  await t.test('wellness check-in updates 6 pillars and chart history', async () => {
    const res = await reqJson(srv.baseUrl, '/api/wellness/checkin', {
      method: 'PUT',
      token,
      body: {
        nothingness: 90,
        pureness: 90,
        gratitude: 90,
        balanceEnergy: 90,
        kindness: 90,
        physicalActivity: 90
      }
    });
    assert.equal(res.status, 200);
    assert.equal(res.data.overallScore, 90);
    assert.equal(res.data.health.pillars.physicalActivity, 90);
    const weeklyLast = res.data.health.history.Weekly.at(-1);
    assert.equal(weeklyLast.val, 90);

    const per = await reqJson(srv.baseUrl, '/api/wellness/period', {
      method: 'PATCH',
      token,
      body: { period: 'Monthly' }
    });
    assert.equal(per.status, 200);
    assert.equal(per.data.health.chartPeriod, 'Monthly');
  });

  await t.test('profile preferences, block/unblock, and logout work', async () => {
    const prof = await reqJson(srv.baseUrl, '/api/profile', {
      method: 'PATCH',
      token,
      body: { theme: 'dark', language: 'hi', radiusKm: 5 }
    });
    assert.equal(prof.status, 200);
    assert.equal(prof.data.user.preferences.theme, 'dark');
    assert.equal(prof.data.user.preferences.language, 'hi');
    assert.equal(prof.data.user.preferences.radiusKm, 5);

    const blk = await reqJson(srv.baseUrl, '/api/blocks', {
      method: 'POST',
      token,
      body: { name: 'Rohan Verma' }
    });
    assert.equal(blk.status, 200);
    assert.ok(blk.data.blockedUsers.includes('Rohan Verma'));

    const unblk = await reqJson(srv.baseUrl, `/api/blocks/${encodeURIComponent('Rohan Verma')}`, {
      method: 'DELETE',
      token
    });
    assert.equal(unblk.status, 200);
    assert.equal(unblk.data.blockedUsers.includes('Rohan Verma'), false);

    const out = await reqJson(srv.baseUrl, '/api/auth/logout', { method: 'POST', token });
    assert.equal(out.status, 200);

    const denied = await reqJson(srv.baseUrl, '/api/bootstrap', { token });
    assert.equal(denied.status, 401);

    const sessAfterLogout = await reqJson(srv.baseUrl, '/api/auth/session', { token });
    assert.equal(sessAfterLogout.status, 200);
    assert.equal(sessAfterLogout.data.authenticated, false);
  });

  await t.test('session tokens are HMAC-SHA256 hashed in DB and /api/auth/session authenticates via cookie & Bearer', async () => {
    const prevSecret = process.env.SESSION_SECRET;
    process.env.SESSION_SECRET = 'test-hmac-secret-123';
    try {
      const login = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { email: 'session.hash@gmail.com', name: 'Session Hash User' }
      });
      assert.equal(login.status, 200);
      const rawToken = login.data.token;
      const expectedHash = crypto
        .createHmac('sha256', 'test-hmac-secret-123')
        .update(rawToken)
        .digest('hex');

      const row = srv.db.prepare('SELECT token FROM sessions WHERE token = ?').get(expectedHash);
      assert.ok(row, 'expected hashed session token in DB');
      const rawRow = srv.db.prepare('SELECT token FROM sessions WHERE token = ?').get(rawToken);
      assert.equal(rawRow, undefined, 'raw token must not be stored in DB');

      const bearerSess = await reqJson(srv.baseUrl, '/api/auth/session', { token: rawToken });
      assert.equal(bearerSess.status, 200);
      assert.equal(bearerSess.data.authenticated, true);
      assert.equal(bearerSess.data.user.email, 'session.hash@gmail.com');

      const cookieSess = await reqJson(srv.baseUrl, '/api/auth/session', {
        headers: { Cookie: `sahwell_token=${encodeURIComponent(rawToken)}` }
      });
      assert.equal(cookieSess.status, 200);
      assert.equal(cookieSess.data.authenticated, true);
      assert.equal(cookieSess.data.user.email, 'session.hash@gmail.com');
    } finally {
      if (prevSecret === undefined) delete process.env.SESSION_SECRET;
      else process.env.SESSION_SECRET = prevSecret;
    }
  });

  await t.test('production OAuth fail-closed & strict Google iss/exp/timeout checks', async () => {
    const prevEnv = process.env.NODE_ENV;
    const prevAllow = process.env.ALLOW_DEV_LOGIN;
    const prevClientId = process.env.GOOGLE_CLIENT_ID;
    const origFetch = global.fetch;

    try {
      delete process.env.GOOGLE_CLIENT_ID;
      delete process.env.ALLOW_DEV_LOGIN;
      process.env.NODE_ENV = 'production';

      const prodCfg = await reqJson(srv.baseUrl, '/api/auth/config');
      assert.equal(prodCfg.status, 200);
      assert.equal(prodCfg.data.devLoginAllowed, false);

      const failClosed = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { email: 'prod.bypass@gmail.com', name: 'Bypass' }
      });
      assert.equal(failClosed.status, 503);
      assert.match(failClosed.data.error, /Google OAuth is required in production/i);

      process.env.ALLOW_DEV_LOGIN = 'true';
      const allowCfg = await reqJson(srv.baseUrl, '/api/auth/config');
      assert.equal(allowCfg.data.devLoginAllowed, true);

      const allowedLogin = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { email: 'prod.allowed@gmail.com', name: 'Allowed' }
      });
      assert.equal(allowedLogin.status, 200);

      // Strict iss/exp/signal checks
      process.env.GOOGLE_CLIENT_ID = 'strict-client.apps.googleusercontent.com';
      let sawAbortSignal = false;
      global.fetch = async (url, init) => {
        if (String(url).startsWith('https://oauth2.googleapis.com/tokeninfo')) {
          sawAbortSignal = Boolean(init && init.signal && typeof init.signal.aborted === 'boolean');
          const tok = decodeURIComponent(String(url).split('id_token=')[1] || '');
          const futureExp = String(Math.floor(Date.now() / 1000) + 3600);
          if (tok === 'missing_iss') {
            return new Response(
              JSON.stringify({
                aud: 'strict-client.apps.googleusercontent.com',
                email: 'a@gmail.com',
                email_verified: true,
                exp: futureExp
              }),
              { status: 200 }
            );
          }
          if (tok === 'missing_exp') {
            return new Response(
              JSON.stringify({
                aud: 'strict-client.apps.googleusercontent.com',
                iss: 'https://accounts.google.com',
                email: 'a@gmail.com',
                email_verified: true
              }),
              { status: 200 }
            );
          }
          if (tok === 'nan_exp') {
            return new Response(
              JSON.stringify({
                aud: 'strict-client.apps.googleusercontent.com',
                iss: 'accounts.google.com',
                email: 'a@gmail.com',
                email_verified: true,
                exp: 'not-a-number'
              }),
              { status: 200 }
            );
          }
          return new Response(
            JSON.stringify({
              aud: 'strict-client.apps.googleusercontent.com',
              iss: 'accounts.google.com',
              email: 'strict.ok@gmail.com',
              email_verified: true,
              exp: futureExp
            }),
            { status: 200 }
          );
        }
        return origFetch(url, init);
      };

      for (const badTok of ['missing_iss', 'missing_exp', 'nan_exp']) {
        const res = await reqJson(srv.baseUrl, '/api/auth/google', {
          method: 'POST',
          body: { idToken: badTok }
        });
        assert.equal(res.status, 401, `expected 401 for ${badTok}`);
      }
      const okTok = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'good_tok' }
      });
      assert.equal(okTok.status, 200);
      assert.equal(sawAbortSignal, true, 'expected AbortSignal.timeout passed to tokeninfo fetch');
    } finally {
      global.fetch = origFetch;
      if (prevEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = prevEnv;
      if (prevAllow === undefined) delete process.env.ALLOW_DEV_LOGIN;
      else process.env.ALLOW_DEV_LOGIN = prevAllow;
      if (prevClientId === undefined) delete process.env.GOOGLE_CLIENT_ID;
      else process.env.GOOGLE_CLIENT_ID = prevClientId;
    }
  });

  await t.test('blocking by user_id filters replies/comments, survives rename, and migrates legacy DB', async () => {
    // Verify safe migration on legacy blocked_users table missing blocked_user_id
    const migDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sahwell-mig-'));
    try {
      const migDbPath = path.join(migDir, 'legacy.db');
      const rawDb = new DatabaseSync(migDbPath);
      rawDb.exec(`
        CREATE TABLE users (
          id TEXT PRIMARY KEY,
          email TEXT UNIQUE NOT NULL,
          name TEXT NOT NULL,
          location TEXT NOT NULL DEFAULT 'Patiala, Punjab',
          bio TEXT NOT NULL DEFAULT '',
          avatar_color TEXT NOT NULL DEFAULT 'bg-emerald-600',
          theme TEXT NOT NULL DEFAULT 'light',
          language TEXT NOT NULL DEFAULT 'en',
          radius_km INTEGER NOT NULL DEFAULT 10,
          location_privacy INTEGER NOT NULL DEFAULT 1,
          notifications_enabled INTEGER NOT NULL DEFAULT 1,
          otp_login_enabled INTEGER NOT NULL DEFAULT 1,
          full_width_desktop INTEGER NOT NULL DEFAULT 0,
          created_at INTEGER NOT NULL
        );
        CREATE TABLE blocked_users (
          user_id TEXT NOT NULL,
          blocked_name TEXT NOT NULL,
          reason TEXT NOT NULL DEFAULT 'Reported by user',
          created_at INTEGER NOT NULL,
          PRIMARY KEY (user_id, blocked_name)
        );
      `);
      rawDb.close();
      const migrated = initDatabase(migDbPath);
      const cols = migrated.prepare('PRAGMA table_info(blocked_users)').all();
      assert.ok(cols.some((c) => c.name === 'blocked_user_id'));
      migrated.close();
    } finally {
      fs.rmSync(migDir, { recursive: true, force: true });
    }

    const alice = await reqJson(srv.baseUrl, '/api/auth/google', {
      method: 'POST',
      body: { email: 'alice.block@gmail.com', name: 'Alice Blocker' }
    });
    const bob = await reqJson(srv.baseUrl, '/api/auth/google', {
      method: 'POST',
      body: { email: 'bob.block@gmail.com', name: 'Bob Target' }
    });
    const aliceToken = alice.data.token;
    const bobToken = bob.data.token;

    const aliceFeed = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token: aliceToken,
      body: { type: 'NEED', category: 'Food', title: 'Alice Feed Post', reason: 'Need groceries' }
    });
    const aliceFeedId = aliceFeed.data.feedPosts.find((p) => p.title === 'Alice Feed Post').id;

    const aliceComm = await reqJson(srv.baseUrl, '/api/community', {
      method: 'POST',
      token: aliceToken,
      body: { title: 'Alice Comm Post', text: 'Balcony herbs guide' }
    });
    const aliceCommId = aliceComm.data.communityPosts.find((c) => c.title === 'Alice Comm Post').id;

    // Bob creates own posts AND replies/comments on Alice's posts
    await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token: bobToken,
      body: { type: 'GIVE HELP', category: 'Tools', title: 'Bob Feed Post', reason: 'Have a wrench' }
    });
    const bobComm = await reqJson(srv.baseUrl, '/api/community', {
      method: 'POST',
      token: bobToken,
      body: { title: 'Bob Comm Post', text: 'Compost tip' }
    });
    const bobCommId = bobComm.data.communityPosts.find((c) => c.title === 'Bob Comm Post').id;

    await reqJson(srv.baseUrl, `/api/feed/${aliceFeedId}/replies`, {
      method: 'POST',
      token: bobToken,
      body: { text: 'Bob reply on Alice feed' }
    });
    await reqJson(srv.baseUrl, `/api/community/${aliceCommId}/comments`, {
      method: 'POST',
      token: bobToken,
      body: { text: 'Bob comment on Alice community' }
    });

    // Alice blocks Bob via /api/blocks
    const blocked = await reqJson(srv.baseUrl, '/api/blocks', {
      method: 'POST',
      token: aliceToken,
      body: { name: 'Bob Target' }
    });
    assert.equal(blocked.status, 200);
    assert.equal(blocked.data.feedPosts.some((p) => p.title === 'Bob Feed Post'), false);
    assert.equal(blocked.data.communityPosts.some((c) => c.title === 'Bob Comm Post'), false);

    const aliceFeedAfter = blocked.data.feedPosts.find((p) => p.id === aliceFeedId);
    assert.equal(aliceFeedAfter.replies.some((r) => r.text === 'Bob reply on Alice feed'), false);
    const aliceCommAfter = blocked.data.communityPosts.find((c) => c.id === aliceCommId);
    assert.equal(aliceCommAfter.comments.some((c) => c.text === 'Bob comment on Alice community'), false);

    // Bob renames himself; block must persist via blocked_user_id and sync blocked_name
    const bobRenamed = await reqJson(srv.baseUrl, '/api/profile', {
      method: 'PATCH',
      token: bobToken,
      body: { name: 'Bob Renamed' }
    });
    assert.equal(bobRenamed.status, 200);

    const aliceBoot = await reqJson(srv.baseUrl, '/api/bootstrap', { token: aliceToken });
    assert.equal(aliceBoot.status, 200);
    assert.ok(aliceBoot.data.blockedUsers.includes('Bob Renamed'));
    assert.equal(aliceBoot.data.feedPosts.some((p) => p.title === 'Bob Feed Post'), false);
    assert.equal(aliceBoot.data.communityPosts.some((c) => c.title === 'Bob Comm Post'), false);
    assert.equal(
      aliceBoot.data.feedPosts.find((p) => p.id === aliceFeedId).replies.some((r) => r.text === 'Bob reply on Alice feed'),
      false
    );
    assert.equal(
      aliceBoot.data.communityPosts
        .find((c) => c.id === aliceCommId)
        .comments.some((c) => c.text === 'Bob comment on Alice community'),
      false
    );

    // Unblock using updated name and re-block via /api/community/:id/report
    await reqJson(srv.baseUrl, `/api/blocks/${encodeURIComponent('Bob Renamed')}`, {
      method: 'DELETE',
      token: aliceToken
    });
    const reported = await reqJson(srv.baseUrl, `/api/community/${bobCommId}/report`, {
      method: 'POST',
      token: aliceToken
    });
    assert.equal(reported.status, 200);
    assert.ok(reported.data.blockedUsers.includes('Bob Renamed'));
    assert.equal(reported.data.communityPosts.some((c) => c.id === bobCommId), false);
  });

  await t.test('validation, error middleware (400/413 JSON), and health 503 check', async () => {
    const login = await reqJson(srv.baseUrl, '/api/auth/google', {
      method: 'POST',
      body: { email: 'val.tester@gmail.com', name: 'Validation Tester' }
    });
    const tkn = login.data.token;

    // clampScore preserves fallback on null, '', undefined
    await reqJson(srv.baseUrl, '/api/wellness/checkin', {
      method: 'PUT',
      token: tkn,
      body: { balanceEnergy: 85, kindness: 72, gratitude: 64 }
    });
    const checkNull = await reqJson(srv.baseUrl, '/api/wellness/checkin', {
      method: 'PUT',
      token: tkn,
      body: { balanceEnergy: null, kindness: '', gratitude: undefined }
    });
    assert.equal(checkNull.status, 200);
    assert.equal(checkNull.data.health.pillars.balanceEnergy, 85);
    assert.equal(checkNull.data.health.pillars.kindness, 72);
    assert.equal(checkNull.data.health.pillars.gratitude, 64);

    // Strict audioUrl regex in feed replies
    const feedRes = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token: tkn,
      body: { type: 'NEED', category: 'Health', title: 'Audio check post', reason: 'Testing audioUrl validation' }
    });
    const postId = feedRes.data.feedPosts.find((p) => p.title === 'Audio check post').id;

    const badAudioOnly = await reqJson(srv.baseUrl, `/api/feed/${postId}/replies`, {
      method: 'POST',
      token: tkn,
      body: { text: '', isVoice: true, audioUrl: '/uploads/../etc/passwd' }
    });
    assert.equal(badAudioOnly.status, 400);

    const goodAudio = await reqJson(srv.baseUrl, `/api/feed/${postId}/replies`, {
      method: 'POST',
      token: tkn,
      body: { text: '', isVoice: true, audioUrl: '/uploads/clip-123.webm', durationSec: 9 }
    });
    assert.equal(goodAudio.status, 201);
    const createdReply = goodAudio.data.feedPosts.find((p) => p.id === postId).replies[0];
    assert.equal(createdReply.audioUrl, '/uploads/clip-123.webm');

    // Safe radiusKm query parsing
    for (const q of ['abc', '0', '-3', '25']) {
      const r = await reqJson(srv.baseUrl, `/api/feed?radiusKm=${encodeURIComponent(q)}`, { token: tkn });
      assert.equal(r.status, 200);
      assert.ok(r.data.feedPosts.length >= 1, `expected posts for radiusKm=${q}`);
    }

    // Malformed JSON -> 400 JSON
    const malformedRes = await fetch(`${srv.baseUrl}/api/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"email":'
    });
    assert.equal(malformedRes.status, 400);
    assert.match(malformedRes.headers.get('content-type') || '', /application\/json/);
    const malformedData = await malformedRes.json();
    assert.ok(malformedData.error);

    // Oversized JSON (>6mb) -> 413 JSON
    const hugeBody = JSON.stringify({ data: 'x'.repeat(6.2 * 1024 * 1024) });
    const hugeRes = await fetch(`${srv.baseUrl}/api/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: hugeBody
    });
    assert.equal(hugeRes.status, 413);
    assert.match(hugeRes.headers.get('content-type') || '', /application\/json/);
    const hugeData = await hugeRes.json();
    assert.ok(hugeData.error);

    // /api/health returns 503 when DB is closed
    const brokenDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sahwell-health-'));
    const brokenDb = initDatabase(path.join(brokenDir, 'broken.db'));
    const { app: brokenApp } = createApp({ db: brokenDb, uploadsDir: path.join(brokenDir, 'uploads') });
    const brokenSrv = await new Promise((resolve) => {
      const s = brokenApp.listen(0, '127.0.0.1', () => resolve(s));
    });
    try {
      brokenDb.close();
      const h503 = await reqJson(`http://127.0.0.1:${brokenSrv.address().port}`, '/api/health');
      assert.equal(h503.status, 503);
      assert.equal(h503.data.ok, false);
    } finally {
      await new Promise((resolve) => brokenSrv.close(resolve));
      fs.rmSync(brokenDir, { recursive: true, force: true });
    }
  });
});
