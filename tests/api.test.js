const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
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

  await t.test('health check and auth config work', async () => {
    const h = await reqJson(srv.baseUrl, '/api/health');
    assert.equal(h.status, 200);
    assert.equal(h.data.ok, true);

    const cfg = await reqJson(srv.baseUrl, '/api/auth/config');
    assert.equal(cfg.status, 200);
    assert.equal(cfg.data.mode, 'dev_google_signin');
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
  });
});
