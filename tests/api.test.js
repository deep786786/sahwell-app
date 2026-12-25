const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { initDatabase, ensureUserWellness } = require('../server/db');
const { createApp } = require('../server/app');

async function startTestServer() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sahwell-test-'));
  const dbPath = path.join(tmpDir, 'test.db');
  const uploadsDir = path.join(tmpDir, 'uploads');
  const db = initDatabase(dbPath);
  const { app, pruneExpired } = createApp({ db, uploadsDir });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const addr = server.address();
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  return {
    baseUrl,
    port: addr.port,
    db,
    uploadsDir,
    pruneExpired,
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

function installMockGoogleTokenInfo(clientId) {
  const origFetch = global.fetch;
  let lastAbortSignal = false;
  global.fetch = async (url, init) => {
    if (String(url).startsWith('https://oauth2.googleapis.com/tokeninfo')) {
      lastAbortSignal = Boolean(init && init.signal && typeof init.signal.aborted === 'boolean');
      const tokenVal = decodeURIComponent(String(url).split('id_token=')[1] || '');
      const futureExp = String(Math.floor(Date.now() / 1000) + 3600);

      if (tokenVal === 'unverified_tok') {
        return new Response(
          JSON.stringify({
            aud: clientId,
            iss: 'https://accounts.google.com',
            email: 'user@gmail.com',
            email_verified: 'false',
            exp: futureExp
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (tokenVal === 'missing_iss') {
        return new Response(
          JSON.stringify({
            aud: clientId,
            email: 'a@gmail.com',
            email_verified: true,
            exp: futureExp
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (tokenVal === 'missing_exp') {
        return new Response(
          JSON.stringify({
            aud: clientId,
            iss: 'https://accounts.google.com',
            email: 'a@gmail.com',
            email_verified: true
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (tokenVal === 'nan_exp') {
        return new Response(
          JSON.stringify({
            aud: clientId,
            iss: 'accounts.google.com',
            email: 'a@gmail.com',
            email_verified: true,
            exp: 'not-a-number'
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (tokenVal.startsWith('valid:')) {
        const [, email, ...nameParts] = tokenVal.split(':');
        const name = nameParts.join(':');
        const deterministicSub = `sub_${crypto.createHash('sha256').update(String(email || '').toLowerCase()).digest('hex').slice(0, 12)}`;
        return new Response(
          JSON.stringify({
            aud: clientId,
            iss: 'https://accounts.google.com',
            sub: deterministicSub,
            email,
            name: name || undefined,
            email_verified: 'true',
            exp: futureExp
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      return new Response('{}', { status: 400 });
    }
    return origFetch(url, init);
  };

  return {
    getSawAbortSignal: () => lastAbortSignal,
    restore: () => {
      global.fetch = origFetch;
    }
  };
}

test('Sahwell full-stack API flow', async (t) => {
  const srv = await startTestServer();
  const prevClientId = process.env.GOOGLE_CLIENT_ID;
  delete process.env.GOOGLE_CLIENT_ID;
  t.after(async () => {
    if (prevClientId === undefined) delete process.env.GOOGLE_CLIENT_ID;
    else process.env.GOOGLE_CLIENT_ID = prevClientId;
    await srv.close();
  });

  const TEST_CLIENT_ID = 'test-client.apps.googleusercontent.com';
  let token = '';

  await t.test('health check, auth config, fail-closed 503 without GOOGLE_CLIENT_ID, and boot session work', async () => {
    const h = await reqJson(srv.baseUrl, '/api/health');
    assert.equal(h.status, 200);
    assert.equal(h.data.ok, true);

    const cfgUnset = await reqJson(srv.baseUrl, '/api/auth/config');
    assert.equal(cfgUnset.status, 200);
    assert.deepEqual(cfgUnset.data, { googleClientId: null, configured: false });

    const sess = await reqJson(srv.baseUrl, '/api/auth/session');
    assert.equal(sess.status, 200);
    assert.equal(sess.data.authenticated, false);

    // Must reject both passwordless bypass and idToken with 503 when GOOGLE_CLIENT_ID is unset
    const noConfigBypass = await reqJson(srv.baseUrl, '/api/auth/google', {
      method: 'POST',
      body: { email: 'bypass@gmail.com', name: 'Bypass' }
    });
    assert.equal(noConfigBypass.status, 503);

    const noConfigToken = await reqJson(srv.baseUrl, '/api/auth/google', {
      method: 'POST',
      body: { idToken: 'valid:user@gmail.com:User' }
    });
    assert.equal(noConfigToken.status, 503);

    process.env.GOOGLE_CLIENT_ID = TEST_CLIENT_ID;
    const cfgSet = await reqJson(srv.baseUrl, '/api/auth/config');
    assert.equal(cfgSet.status, 200);
    assert.deepEqual(cfgSet.data, { googleClientId: TEST_CLIENT_ID, configured: true });
  });

  await t.test('unauthenticated bootstrap returns 401', async () => {
    const r = await reqJson(srv.baseUrl, '/api/bootstrap');
    assert.equal(r.status, 401);
  });

  await t.test('Google OAuth login requires valid idToken and returns clean empty initial bootstrap', async () => {
    const missingTok = await reqJson(srv.baseUrl, '/api/auth/google', {
      method: 'POST',
      body: { email: 'attacker@gmail.com', name: 'Attacker' }
    });
    assert.equal(missingTok.status, 401);

    const mock = installMockGoogleTokenInfo(TEST_CLIENT_ID);
    try {
      for (const badTok of ['unverified_tok', 'missing_iss', 'missing_exp', 'nan_exp', 'invalid_tok']) {
        const badRes = await reqJson(srv.baseUrl, '/api/auth/google', {
          method: 'POST',
          body: { idToken: badTok }
        });
        assert.equal(badRes.status, 401, `expected 401 for ${badTok}`);
      }

      const okRes = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'valid:primary.user@gmail.com:Primary User' }
      });
      assert.equal(okRes.status, 200);
      assert.equal(mock.getSawAbortSignal(), true, 'expected AbortSignal.timeout passed to tokeninfo fetch');
      assert.ok(okRes.data.token);
      assert.equal(okRes.data.user.email, 'primary.user@gmail.com');
      assert.equal(okRes.data.user.name, 'Primary User');
      assert.equal(okRes.data.user.location, '');
      assert.equal(okRes.data.user.bio, '');
      assert.equal(okRes.data.user.lat, null);
      assert.equal(okRes.data.user.lng, null);
      assert.equal(okRes.data.user.preferences.otpLoginEnabled, undefined);

      assert.deepEqual(okRes.data.feedPosts, []);
      assert.deepEqual(okRes.data.communityPosts, []);
      assert.deepEqual(okRes.data.blockedUsers, []);
      assert.deepEqual(okRes.data.health.pillars, {
        nothingness: 0,
        pureness: 0,
        gratitude: 0,
        balanceEnergy: 0,
        kindness: 0,
        physicalActivity: 0
      });
      assert.deepEqual(okRes.data.health.history, { Weekly: [], Monthly: [], Yearly: [] });
      assert.equal(okRes.data.activityLog.length, 1);
      assert.equal(okRes.data.activityLog[0].type, 'auth');
      assert.equal(okRes.data.activityLog[0].text, 'Signed in with Google');

      token = okRes.data.token;
    } finally {
      mock.restore();
    }
  });

  await t.test('creating a feed post enforces 30-word limit, persists post + reply, and enforces strict voice audioUrl', async () => {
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
        title: 'Need 2 water bottles',
        reason: 'Pipe repair in our street until 6 PM.'
      }
    });
    assert.equal(created.status, 201);
    const myPost = created.data.feedPosts.find((p) => p.title === 'Need 2 water bottles');
    assert.ok(myPost);
    assert.equal(myPost.isOwner, true);
    assert.equal(myPost.distance, null);
    assert.equal(myPost.x, null);
    assert.equal(myPost.y, null);

    // Voice reply without valid audioUrl must be rejected (no simulated voice-note fallback)
    const missingVoiceAudio = await reqJson(srv.baseUrl, `/api/feed/${myPost.id}/replies`, {
      method: 'POST',
      token,
      body: { text: 'Simulated voice note', isVoice: true, audioUrl: '' }
    });
    assert.equal(missingVoiceAudio.status, 400);

    const badVoiceAudio = await reqJson(srv.baseUrl, `/api/feed/${myPost.id}/replies`, {
      method: 'POST',
      token,
      body: { text: '', isVoice: true, audioUrl: '/uploads/../etc/passwd' }
    });
    assert.equal(badVoiceAudio.status, 400);

    const replied = await reqJson(srv.baseUrl, `/api/feed/${myPost.id}/replies`, {
      method: 'POST',
      token,
      body: { text: 'Bringing 2 sealed bottles in 10 minutes!', isVoice: false }
    });
    assert.equal(replied.status, 201);
    const updatedPost = replied.data.feedPosts.find((p) => p.id === myPost.id);
    assert.equal(updatedPost.replies.length, 1);

    const tinyWebmBase64 = Buffer.from([0x1a, 0x45, 0xdf, 0xa3, 0x01, 0x00, 0x00, 0x00]).toString('base64');
    const voiceUp = await reqJson(srv.baseUrl, '/api/uploads', {
      method: 'POST',
      token,
      body: { dataUrl: `data:audio/webm;base64,${tinyWebmBase64}` }
    });
    assert.equal(voiceUp.status, 201);
    assert.match(voiceUp.data.url, /^\/uploads\/.+\.webm$/);

    const goodVoice = await reqJson(srv.baseUrl, `/api/feed/${myPost.id}/replies`, {
      method: 'POST',
      token,
      body: { text: '', isVoice: true, audioUrl: voiceUp.data.url, durationSec: 9 }
    });
    assert.equal(goodVoice.status, 201);
    const voiceReply = goodVoice.data.feedPosts.find((p) => p.id === myPost.id).replies[1];
    assert.equal(voiceReply.isVoice, true);
    assert.equal(voiceReply.audioUrl, voiceUp.data.url);

    const deleted = await reqJson(srv.baseUrl, `/api/feed/${myPost.id}`, {
      method: 'DELETE',
      token
    });
    assert.equal(deleted.status, 200);
    assert.equal(deleted.data.feedPosts.some((p) => p.id === myPost.id), false);
  });

  await t.test('real geolocation computes Haversine distance & polar pins and filters by radiusKm', async () => {
    // Post 1: real GPS ~2.2 km North of viewer (30.3398, 76.3869 -> 30.3596, 76.3869)
    const viewerLat = 30.3398;
    const viewerLng = 76.3869;

    const pNear = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token,
      body: {
        type: 'GIVE HELP',
        category: 'Tools',
        title: 'Near GPS Post',
        reason: 'About 2.2 km north.',
        lat: 30.3596,
        lng: 76.3869
      }
    });
    assert.equal(pNear.status, 201);

    // Post 2: ~8 km East (outside 5 km radius, inside 10 km)
    const pFar = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token,
      body: {
        type: 'NEED',
        category: 'Ride',
        title: 'Far GPS Post',
        reason: 'About 8 km east.',
        lat: 30.3398,
        lng: 76.47
      }
    });
    assert.equal(pFar.status, 201);

    // Post 3: invalid partial/out-of-range coords must store null
    const pInvalidGps = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token,
      body: {
        type: 'NEED',
        category: 'Food',
        title: 'No GPS Post',
        reason: 'Invalid lat should store null.',
        lat: 120,
        lng: 76.3869
      }
    });
    assert.equal(pInvalidGps.status, 201);

    // Without viewer coords, all posts have distance: null, x: null, y: null
    const noViewerFeed = await reqJson(srv.baseUrl, '/api/feed', { token });
    assert.equal(noViewerFeed.status, 200);
    for (const p of noViewerFeed.data.feedPosts) {
      assert.equal(p.distance, null);
      assert.equal(p.x, null);
      assert.equal(p.y, null);
    }

    // With query coords and radiusKm=5, Far GPS Post (~8km) is filtered out while Near (~2.2km) and No GPS (null) remain
    const qFeed = await reqJson(
      srv.baseUrl,
      `/api/feed?lat=${viewerLat}&lng=${viewerLng}&radiusKm=5`,
      { token }
    );
    assert.equal(qFeed.status, 200);
    const nearItem = qFeed.data.feedPosts.find((p) => p.title === 'Near GPS Post');
    const farItem = qFeed.data.feedPosts.find((p) => p.title === 'Far GPS Post');
    const noGpsItem = qFeed.data.feedPosts.find((p) => p.title === 'No GPS Post');
    assert.ok(nearItem);
    assert.equal(nearItem.distance, 2.2);
    assert.equal(nearItem.x, 50);
    assert.ok(nearItem.y < 50 && nearItem.y >= 8, `expected north pin y < 50, got ${nearItem.y}`);
    assert.equal(farItem, undefined);
    assert.ok(noGpsItem);
    assert.equal(noGpsItem.distance, null);

    // PATCH /api/profile validates lat/lng and allows empty location ''
    const badProf = await reqJson(srv.baseUrl, '/api/profile', {
      method: 'PATCH',
      token,
      body: { lat: 95, lng: 10 }
    });
    assert.equal(badProf.status, 400);

    const okProf = await reqJson(srv.baseUrl, '/api/profile', {
      method: 'PATCH',
      token,
      body: { location: '', lat: viewerLat, lng: viewerLng, radiusKm: 10 }
    });
    assert.equal(okProf.status, 200);
    assert.equal(okProf.data.user.location, '');
    assert.equal(okProf.data.user.lat, 30.34);
    assert.equal(okProf.data.user.lng, 76.3875);
    const farViaProfile = okProf.data.feedPosts.find((p) => p.title === 'Far GPS Post');
    assert.ok(farViaProfile);
    assert.ok(farViaProfile.distance >= 7.5 && farViaProfile.distance <= 8.5);
    assert.ok(farViaProfile.x > 50, `expected east pin x > 50, got ${farViaProfile.x}`);

    // Clean up created posts and clear profile coords
    for (const p of okProf.data.feedPosts) {
      await reqJson(srv.baseUrl, `/api/feed/${p.id}`, { method: 'DELETE', token });
    }
    const clearedProf = await reqJson(srv.baseUrl, '/api/profile', {
      method: 'PATCH',
      token,
      body: { lat: null, lng: null }
    });
    assert.equal(clearedProf.status, 200);
    assert.equal(clearedProf.data.user.lat, null);
    assert.equal(clearedProf.data.user.lng, null);
  });

  await t.test('media upload saves PNG file, serves /uploads only to authenticated users with nosniff, and rejects SVG/spoofed PNG', async () => {
    const tinyPngBase64 =
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a6p0AAAAASUVORK5CYII=';
    const up = await reqJson(srv.baseUrl, '/api/uploads', {
      method: 'POST',
      token,
      body: { dataUrl: `data:image/png;base64,${tinyPngBase64}` }
    });
    assert.equal(up.status, 201);
    assert.match(up.data.url, /^\/uploads\/.+\.png$/);

    const unauthFetched = await fetch(`${srv.baseUrl}${up.data.url}`);
    assert.equal(unauthFetched.status, 401);

    const bearerFetched = await fetch(`${srv.baseUrl}${up.data.url}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    assert.equal(bearerFetched.status, 200);
    assert.equal(bearerFetched.headers.get('x-content-type-options'), 'nosniff');

    const cookieFetched = await fetch(`${srv.baseUrl}${up.data.url}`, {
      headers: { Cookie: `sahwell_token=${encodeURIComponent(token)}` }
    });
    assert.equal(cookieFetched.status, 200);
    assert.equal(cookieFetched.headers.get('x-content-type-options'), 'nosniff');

    const badSvg = await reqJson(srv.baseUrl, '/api/uploads', {
      method: 'POST',
      token,
      body: { dataUrl: 'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=' }
    });
    assert.equal(badSvg.status, 400);

    const spoofedHtmlPng = await reqJson(srv.baseUrl, '/api/uploads', {
      method: 'POST',
      token,
      body: {
        dataUrl: `data:image/png;base64,${Buffer.from('<html><script>alert(1)</script></html>').toString('base64')}`
      }
    });
    assert.equal(spoofedHtmlPng.status, 400);
  });

  await t.test('community post, thanks toggle, repost toggle, comments, and multi-user delete 403', async () => {
    const mock = installMockGoogleTokenInfo(TEST_CLIENT_ID);
    let otherToken;
    try {
      const otherLogin = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'valid:other.user@gmail.com:Other User' }
      });
      assert.equal(otherLogin.status, 200);
      otherToken = otherLogin.data.token;
    } finally {
      mock.restore();
    }

    const otherPostRes = await reqJson(srv.baseUrl, '/api/community', {
      method: 'POST',
      token: otherToken,
      body: {
        title: 'Other User Plant Tip',
        text: 'Use well-draining potting mix.',
        category: 'Tips & Tricks (Grow Plants)'
      }
    });
    assert.equal(otherPostRes.status, 201);
    const otherPostId = otherPostRes.data.communityPosts.find((c) => c.title === 'Other User Plant Tip').id;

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
    const forbiddenDel = await reqJson(srv.baseUrl, `/api/community/${otherPostId}`, {
      method: 'DELETE',
      token
    });
    assert.equal(forbiddenDel.status, 403);

    // Owner can delete their own community posts
    const ownDel = await reqJson(srv.baseUrl, `/api/community/${post.id}`, {
      method: 'DELETE',
      token
    });
    assert.equal(ownDel.status, 200);
    assert.equal(ownDel.data.communityPosts.some((c) => c.id === post.id), false);

    await reqJson(srv.baseUrl, `/api/community/${otherPostId}`, { method: 'DELETE', token: otherToken });
  });

  await t.test('security: unsafe image URLs and profile rename sync', async () => {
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
      body: { name: 'Primary Renamed' }
    });
    assert.equal(renamed.status, 200);
    const updatedPost = renamed.data.feedPosts.find((p) => p.title === 'Ladder Available');
    assert.equal(updatedPost.author, 'Primary Renamed');

    await reqJson(srv.baseUrl, `/api/feed/${updatedPost.id}`, { method: 'DELETE', token });
  });

  await t.test('PWA manifest, icons, offline fallback, and service worker are served', async () => {
    const manRes = await fetch(`${srv.baseUrl}/manifest.webmanifest`);
    assert.equal(manRes.status, 200);
    const man = await manRes.json();
    assert.equal(man.short_name, 'Sahwell');
    assert.equal(man.display, 'standalone');
    assert.equal(man.lang, 'en');
    assert.equal(man.dir, 'ltr');
    assert.equal(man.prefer_related_applications, false);
    assert.ok(Array.isArray(man.categories) && man.categories.length >= 2);
    assert.ok(Array.isArray(man.display_override) && man.display_override.includes('standalone'));
    assert.equal(man.launch_handler?.client_mode, 'navigate-existing');
    assert.ok(Array.isArray(man.shortcuts) && man.shortcuts.length >= 3);
    assert.ok(Array.isArray(man.screenshots) && man.screenshots.length >= 4);
    assert.ok(man.icons.some((i) => i.sizes === '192x192'));
    assert.ok(man.icons.some((i) => i.sizes === '512x512'));
    for (const shot of man.screenshots) {
      const shotRes = await fetch(`${srv.baseUrl}${shot.src}`);
      assert.equal(shotRes.status, 200);
      assert.match(shotRes.headers.get('content-type') || '', /^image\/png/);
    }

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

  await t.test('wellness check-in creates real history points for Weekly, Monthly, Yearly', async () => {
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
    assert.equal(res.data.health.history.Weekly.length, 1);
    assert.equal(res.data.health.history.Weekly[0].val, 90);
    assert.equal(res.data.health.history.Monthly.length, 1);
    assert.match(res.data.health.history.Monthly[0].label, /^W[1-4]$/);
    assert.equal(res.data.health.history.Yearly.length, 1);
    assert.match(res.data.health.history.Yearly[0].label, /^Q[1-4]$/);

    // Second check-in today updates today's point in place rather than duplicating
    const res2 = await reqJson(srv.baseUrl, '/api/wellness/checkin', {
      method: 'PUT',
      token,
      body: {
        nothingness: 80,
        pureness: 80,
        gratitude: 80,
        balanceEnergy: 80,
        kindness: 80,
        physicalActivity: 80
      }
    });
    assert.equal(res2.status, 200);
    assert.equal(res2.data.overallScore, 80);
    assert.equal(res2.data.health.history.Weekly.length, 1);
    assert.equal(res2.data.health.history.Weekly[0].val, 80);

    const per = await reqJson(srv.baseUrl, '/api/wellness/period', {
      method: 'PATCH',
      token,
      body: { period: 'Monthly' }
    });
    assert.equal(per.status, 200);
    assert.equal(per.data.health.chartPeriod, 'Monthly');
  });

  await t.test('profile preferences, session auth via cookie & Bearer, HMAC hashing, and logout work', async () => {
    const prof = await reqJson(srv.baseUrl, '/api/profile', {
      method: 'PATCH',
      token,
      body: { theme: 'dark', language: 'hi', radiusKm: 5 }
    });
    assert.equal(prof.status, 200);
    assert.equal(prof.data.user.preferences.theme, 'dark');
    assert.equal(prof.data.user.preferences.language, 'hi');
    assert.equal(prof.data.user.preferences.radiusKm, 5);

    const out = await reqJson(srv.baseUrl, '/api/auth/logout', { method: 'POST', token });
    assert.equal(out.status, 200);

    const denied = await reqJson(srv.baseUrl, '/api/bootstrap', { token });
    assert.equal(denied.status, 401);

    const sessAfterLogout = await reqJson(srv.baseUrl, '/api/auth/session', { token });
    assert.equal(sessAfterLogout.status, 200);
    assert.equal(sessAfterLogout.data.authenticated, false);

    // Ephemeral secret works when SESSION_SECRET is unset, and explicit SESSION_SECRET matches HMAC-SHA256
    const prevSecret = process.env.SESSION_SECRET;
    process.env.SESSION_SECRET = 'test-hmac-secret-123';
    const mock = installMockGoogleTokenInfo(TEST_CLIENT_ID);
    try {
      const login = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'valid:session.hash@gmail.com:Session Hash User' }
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
      mock.restore();
      if (prevSecret === undefined) delete process.env.SESSION_SECRET;
      else process.env.SESSION_SECRET = prevSecret;
    }
  });

  await t.test('blocking by user_id filters replies/comments, survives rename, and migrates legacy DB', async () => {
    const migDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sahwell-mig-'));
    try {
      const migDbPath = path.join(migDir, 'legacy.db');
      const rawDb = new DatabaseSync(migDbPath);
      rawDb.exec(`
        CREATE TABLE users (
          id TEXT PRIMARY KEY,
          email TEXT UNIQUE NOT NULL,
          name TEXT NOT NULL,
          location TEXT NOT NULL DEFAULT '',
          bio TEXT NOT NULL DEFAULT '',
          avatar_color TEXT NOT NULL DEFAULT 'bg-emerald-600',
          theme TEXT NOT NULL DEFAULT 'light',
          language TEXT NOT NULL DEFAULT 'en',
          radius_km INTEGER NOT NULL DEFAULT 10,
          location_privacy INTEGER NOT NULL DEFAULT 1,
          notifications_enabled INTEGER NOT NULL DEFAULT 1,
          full_width_desktop INTEGER NOT NULL DEFAULT 0,
          created_at INTEGER NOT NULL
        );
        CREATE TABLE feed_posts (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL,
          type TEXT NOT NULL,
          category TEXT NOT NULL,
          title TEXT NOT NULL,
          reason TEXT NOT NULL,
          author_name TEXT NOT NULL,
          distance_km REAL,
          map_x REAL,
          map_y REAL,
          image_url TEXT NOT NULL DEFAULT '',
          created_at INTEGER NOT NULL,
          expires_at INTEGER NOT NULL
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
      const userCols = migrated.prepare('PRAGMA table_info(users)').all();
      assert.ok(userCols.some((c) => c.name === 'lat'));
      assert.ok(userCols.some((c) => c.name === 'lng'));
      const feedCols = migrated.prepare('PRAGMA table_info(feed_posts)').all();
      assert.ok(feedCols.some((c) => c.name === 'lat'));
      assert.ok(feedCols.some((c) => c.name === 'lng'));
      const blockedCols = migrated.prepare('PRAGMA table_info(blocked_users)').all();
      assert.ok(blockedCols.some((c) => c.name === 'blocked_user_id'));
      migrated.close();
    } finally {
      fs.rmSync(migDir, { recursive: true, force: true });
    }

    const mock = installMockGoogleTokenInfo(TEST_CLIENT_ID);
    let aliceToken;
    let bobToken;
    try {
      const alice = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'valid:alice.block@gmail.com:Alice Blocker' }
      });
      const bob = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'valid:bob.block@gmail.com:Bob Target' }
      });
      aliceToken = alice.data.token;
      bobToken = bob.data.token;
    } finally {
      mock.restore();
    }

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

    const bobFeed = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token: bobToken,
      body: { type: 'GIVE HELP', category: 'Tools', title: 'Bob Feed Post', reason: 'Have a wrench' }
    });
    const bobFeedId = bobFeed.data.feedPosts.find((p) => p.title === 'Bob Feed Post').id;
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

    // Blocked user cannot write replies/comments to blocker's posts (403)
    const blockedReply = await reqJson(srv.baseUrl, `/api/feed/${aliceFeedId}/replies`, {
      method: 'POST',
      token: bobToken,
      body: { text: 'Blocked reply attempt' }
    });
    assert.equal(blockedReply.status, 403);

    const blockedComment = await reqJson(srv.baseUrl, `/api/community/${aliceCommId}/comments`, {
      method: 'POST',
      token: bobToken,
      body: { text: 'Blocked comment attempt' }
    });
    assert.equal(blockedComment.status, 403);

    await reqJson(srv.baseUrl, `/api/blocks/${encodeURIComponent('Bob Renamed')}`, {
      method: 'DELETE',
      token: aliceToken
    });
    const reportedFeed = await reqJson(srv.baseUrl, `/api/feed/${bobFeedId}/report`, {
      method: 'POST',
      token: aliceToken,
      body: { reason: 'Spam feed post' }
    });
    assert.equal(reportedFeed.status, 200);
    assert.equal(reportedFeed.data.ok, true);
    assert.ok(reportedFeed.data.blockedUsers.includes('Bob Renamed'));
    assert.equal(reportedFeed.data.feedPosts.some((p) => p.id === bobFeedId), false);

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
    const mock = installMockGoogleTokenInfo(TEST_CLIENT_ID);
    let tkn;
    try {
      const login = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'valid:val.tester@gmail.com:Validation Tester' }
      });
      assert.equal(login.status, 200);
      tkn = login.data.token;
    } finally {
      mock.restore();
    }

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

    // Safe radiusKm query parsing
    await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token: tkn,
      body: { type: 'NEED', category: 'Health', title: 'Radius query post', reason: 'Testing radiusKm query' }
    });
    for (const q of ['abc', '0', '-3', '25']) {
      const r = await reqJson(srv.baseUrl, `/api/feed?radiusKm=${encodeURIComponent(q)}`, { token: tkn });
      assert.equal(r.status, 200);
      assert.ok(r.data.feedPosts.length >= 1, `expected posts for radiusKm=${q}`);
    }

    // Malformed JSON -> 400 JSON
    const malformedRes = await fetch(`${srv.baseUrl}/api/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"idToken":'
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

  await t.test('HTTP 500 regressions: busy_timeout=5000, legacy DB column migration, % in block delete, concurrent thanks/repost, and Google 502/504', async () => {
    // 1. PRAGMA busy_timeout = 5000
    const timeoutRow = srv.db.prepare('PRAGMA busy_timeout').get();
    assert.equal(timeoutRow.timeout, 5000);

    // 2. Legacy pre-Round-3 DB column migration across all 7 tables + idempotent ensureUserWellness
    const legacyDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sahwell-legacy-r1-'));
    try {
      const legacyPath = path.join(legacyDir, 'legacy-r1.db');
      const raw = new DatabaseSync(legacyPath);
      raw.exec(`
        CREATE TABLE users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL);
        CREATE TABLE feed_posts (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, type TEXT NOT NULL, category TEXT NOT NULL, title TEXT NOT NULL, reason TEXT NOT NULL, author_name TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL);
        CREATE TABLE feed_replies (id TEXT PRIMARY KEY, post_id TEXT NOT NULL, user_id TEXT NOT NULL, author_name TEXT NOT NULL, text TEXT NOT NULL, created_at INTEGER NOT NULL);
        CREATE TABLE community_posts (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, author_name TEXT NOT NULL, category TEXT NOT NULL, title TEXT NOT NULL, text TEXT NOT NULL, created_at INTEGER NOT NULL);
        CREATE TABLE health_pillars (user_id TEXT PRIMARY KEY, nothingness INTEGER NOT NULL DEFAULT 0, pureness INTEGER NOT NULL DEFAULT 0, gratitude INTEGER NOT NULL DEFAULT 0, balance_energy INTEGER NOT NULL DEFAULT 0, kindness INTEGER NOT NULL DEFAULT 0, physical_activity INTEGER NOT NULL DEFAULT 0);
        CREATE TABLE health_history (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL, period TEXT NOT NULL, label TEXT NOT NULL, score INTEGER NOT NULL);
        CREATE TABLE blocked_users (user_id TEXT NOT NULL, blocked_name TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY (user_id, blocked_name));
        INSERT INTO users (id, email, name) VALUES ('u_legacy1', 'legacy@gmail.com', 'Legacy User');
      `);
      raw.close();

      const migDb = initDatabase(legacyPath);
      const cols = (tbl) => new Set(migDb.prepare(`PRAGMA table_info(${tbl})`).all().map((c) => c.name));

      for (const col of ['location', 'bio', 'lat', 'lng', 'avatar_color', 'theme', 'language', 'radius_km', 'location_privacy', 'notifications_enabled', 'full_width_desktop', 'created_at']) {
        assert.ok(cols('users').has(col), `missing users.${col}`);
      }
      for (const col of ['lat', 'lng', 'distance_km', 'map_x', 'map_y', 'image_url']) {
        assert.ok(cols('feed_posts').has(col), `missing feed_posts.${col}`);
      }
      for (const col of ['is_voice', 'audio_url', 'duration_sec']) {
        assert.ok(cols('feed_replies').has(col), `missing feed_replies.${col}`);
      }
      for (const col of ['avatar_color', 'image_url']) {
        assert.ok(cols('community_posts').has(col), `missing community_posts.${col}`);
      }
      for (const col of ['chart_period', 'updated_at']) {
        assert.ok(cols('health_pillars').has(col), `missing health_pillars.${col}`);
      }
      for (const col of ['sort_order', 'updated_at']) {
        assert.ok(cols('health_history').has(col), `missing health_history.${col}`);
      }
      for (const col of ['blocked_user_id', 'reason']) {
        assert.ok(cols('blocked_users').has(col), `missing blocked_users.${col}`);
      }

      // Idempotent ensureUserWellness (INSERT OR IGNORE)
      ensureUserWellness(migDb, 'u_legacy1');
      ensureUserWellness(migDb, 'u_legacy1');
      migDb.close();
    } finally {
      fs.rmSync(legacyDir, { recursive: true, force: true });
    }

    const mock = installMockGoogleTokenInfo(TEST_CLIENT_ID);
    let tkn;
    try {
      const login = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'valid:reg.tester@gmail.com:Regression Tester' }
      });
      assert.equal(login.status, 200);
      tkn = login.data.token;
    } finally {
      mock.restore();
    }

    // 3. '%' in DELETE /api/blocks/:name must not throw URIError 500
    const pctName = 'Bob 100% Real';
    const blkPct = await reqJson(srv.baseUrl, '/api/blocks', {
      method: 'POST',
      token: tkn,
      body: { name: pctName }
    });
    assert.equal(blkPct.status, 200);
    assert.ok(blkPct.data.blockedUsers.includes(pctName));

    const unblkPct = await reqJson(srv.baseUrl, `/api/blocks/${encodeURIComponent(pctName)}`, {
      method: 'DELETE',
      token: tkn
    });
    assert.equal(unblkPct.status, 200);
    assert.equal(unblkPct.data.blockedUsers.includes(pctName), false);

    // 4. Concurrent /thanks & /repost must never throw 500
    const commCreated = await reqJson(srv.baseUrl, '/api/community', {
      method: 'POST',
      token: tkn,
      body: { title: 'Concurrency Test', text: 'Rapid double tap safety' }
    });
    assert.equal(commCreated.status, 201);
    const commId = commCreated.data.communityPosts.find((c) => c.title === 'Concurrency Test').id;

    const thanksResults = await Promise.all(
      Array.from({ length: 5 }, () => reqJson(srv.baseUrl, `/api/community/${commId}/thanks`, { method: 'POST', token: tkn }))
    );
    for (const r of thanksResults) {
      assert.equal(r.status, 200);
    }

    const repostResults = await Promise.all(
      Array.from({ length: 5 }, () => reqJson(srv.baseUrl, `/api/community/${commId}/repost`, { method: 'POST', token: tkn }))
    );
    for (const r of repostResults) {
      assert.equal(r.status, 200);
    }

    await reqJson(srv.baseUrl, `/api/community/${commId}`, { method: 'DELETE', token: tkn });

    // 5. Google tokeninfo network failure (502) and timeout (504)
    const origFetch = global.fetch;
    try {
      global.fetch = async (url, init) => {
        if (String(url).startsWith('https://oauth2.googleapis.com/tokeninfo')) {
          const err = new Error('network down');
          throw err;
        }
        return origFetch(url, init);
      };
      const netErr = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'some_token' }
      });
      assert.equal(netErr.status, 502);

      global.fetch = async (url, init) => {
        if (String(url).startsWith('https://oauth2.googleapis.com/tokeninfo')) {
          const err = new Error('timed out');
          err.name = 'TimeoutError';
          throw err;
        }
        return origFetch(url, init);
      };
      const timeoutErr = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'some_token' }
      });
      assert.equal(timeoutErr.status, 504);
    } finally {
      global.fetch = origFetch;
    }
  });

  await t.test('HTTP 500 regressions: profile rename blocked_users PK collision, ToPrimitive payloads, and non-object JSON bodies', async () => {
    const mock = installMockGoogleTokenInfo(TEST_CLIENT_ID);
    let blockerToken;
    let observerToken;
    let targetToken;
    try {
      const blocker = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'valid:blocker.collide@gmail.com:Blocker A' }
      });
      const observer = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'valid:observer.collide@gmail.com:Observer D' }
      });
      const target = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'valid:target.collide@gmail.com:Charlie Original' }
      });
      assert.equal(blocker.status, 200);
      assert.equal(observer.status, 200);
      assert.equal(target.status, 200);
      blockerToken = blocker.data.token;
      observerToken = observer.data.token;
      targetToken = target.data.token;
    } finally {
      mock.restore();
    }

    // (a) Blocker A blocks both 'Bob Collide' (manual/other block) and 'Charlie Original' (target user).
    // Observer D only blocks 'Charlie Original'.
    const blkBob = await reqJson(srv.baseUrl, '/api/blocks', {
      method: 'POST',
      token: blockerToken,
      body: { name: 'Bob Collide' }
    });
    assert.equal(blkBob.status, 200);
    const blkCharlie = await reqJson(srv.baseUrl, '/api/blocks', {
      method: 'POST',
      token: blockerToken,
      body: { name: 'Charlie Original' }
    });
    assert.equal(blkCharlie.status, 200);
    const obsCharlie = await reqJson(srv.baseUrl, '/api/blocks', {
      method: 'POST',
      token: observerToken,
      body: { name: 'Charlie Original' }
    });
    assert.equal(obsCharlie.status, 200);

    // Target user renames to 'Bob Collide' -> must succeed 200 without UNIQUE constraint 500
    const renamed = await reqJson(srv.baseUrl, '/api/profile', {
      method: 'PATCH',
      token: targetToken,
      body: { name: 'Bob Collide' }
    });
    assert.equal(renamed.status, 200);
    assert.equal(renamed.data.user.name, 'Bob Collide');

    const blockerBoot = await reqJson(srv.baseUrl, '/api/bootstrap', { token: blockerToken });
    assert.equal(blockerBoot.status, 200);
    assert.ok(blockerBoot.data.blockedUsers.includes('Bob Collide'));
    assert.equal(blockerBoot.data.blockedUsers.includes('Charlie Original'), false);

    const observerBoot = await reqJson(srv.baseUrl, '/api/bootstrap', { token: observerToken });
    assert.equal(observerBoot.status, 200);
    assert.ok(observerBoot.data.blockedUsers.includes('Bob Collide'));
    assert.equal(observerBoot.data.blockedUsers.includes('Charlie Original'), false);

    // (b) ToPrimitive poison payloads ({ toString: 1, valueOf: 1 } / ?lat[toString]=1&lat[valueOf]=1) must never return 500
    const poison = { toString: 1, valueOf: 1 };

    const sessPoison = await reqJson(
      srv.baseUrl,
      '/api/auth/session?lat[toString]=1&lat[valueOf]=1&lng[toString]=1&lng[valueOf]=1',
      { token: targetToken }
    );
    assert.equal(sessPoison.status, 200);

    const bootPoison = await reqJson(
      srv.baseUrl,
      '/api/bootstrap?lat[toString]=1&lat[valueOf]=1&lng[toString]=1&lng[valueOf]=1',
      { token: targetToken }
    );
    assert.equal(bootPoison.status, 200);

    const feedQueryPoison = await reqJson(
      srv.baseUrl,
      '/api/feed?lat[toString]=1&lat[valueOf]=1&lng[toString]=1&lng[valueOf]=1&radiusKm[toString]=1&radiusKm[valueOf]=1',
      { token: targetToken }
    );
    assert.equal(feedQueryPoison.status, 200);

    const feedBodyPoison = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token: targetToken,
      body: { type: 'NEED', category: 'Food', title: poison, reason: poison, lat: poison, lng: poison }
    });
    assert.equal(feedBodyPoison.status, 400);

    const validFeed = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token: targetToken,
      body: { type: 'NEED', category: 'Food', title: 'Poison Reply Host', reason: 'Testing reply poison' }
    });
    assert.equal(validFeed.status, 201);
    const validFeedId = validFeed.data.feedPosts.find((p) => p.title === 'Poison Reply Host').id;

    const replyPoison = await reqJson(srv.baseUrl, `/api/feed/${validFeedId}/replies`, {
      method: 'POST',
      token: targetToken,
      body: { text: poison, durationSec: poison }
    });
    assert.equal(replyPoison.status, 400);

    const profRadiusPoison = await reqJson(srv.baseUrl, '/api/profile', {
      method: 'PATCH',
      token: targetToken,
      body: { radiusKm: poison }
    });
    assert.equal(profRadiusPoison.status, 400);

    const profCoordPoison = await reqJson(srv.baseUrl, '/api/profile', {
      method: 'PATCH',
      token: targetToken,
      body: { lat: poison, lng: poison }
    });
    assert.equal(profCoordPoison.status, 400);

    const commPoison = await reqJson(srv.baseUrl, '/api/community', {
      method: 'POST',
      token: targetToken,
      body: { title: poison, text: poison }
    });
    assert.equal(commPoison.status, 400);

    const validComm = await reqJson(srv.baseUrl, '/api/community', {
      method: 'POST',
      token: targetToken,
      body: { title: 'Poison Comment Host', text: 'Testing comment poison' }
    });
    assert.equal(validComm.status, 201);
    const validCommId = validComm.data.communityPosts.find((c) => c.title === 'Poison Comment Host').id;

    const commentPoison = await reqJson(srv.baseUrl, `/api/community/${validCommId}/comments`, {
      method: 'POST',
      token: targetToken,
      body: { text: poison }
    });
    assert.equal(commentPoison.status, 400);

    const blockPoison = await reqJson(srv.baseUrl, '/api/blocks', {
      method: 'POST',
      token: targetToken,
      body: { name: poison }
    });
    assert.equal(blockPoison.status, 400);

    await reqJson(srv.baseUrl, '/api/wellness/checkin', {
      method: 'PUT',
      token: targetToken,
      body: { nothingness: 77 }
    });
    const wellnessPoison = await reqJson(srv.baseUrl, '/api/wellness/checkin', {
      method: 'PUT',
      token: targetToken,
      body: { nothingness: poison }
    });
    assert.equal(wellnessPoison.status, 200);
    assert.equal(wellnessPoison.data.health.pillars.nothingness, 77);

    // (c) Array / primitive JSON bodies [] / "str" must never return 500
    for (const rawBody of ['[]', '"str"']) {
      for (const [method, urlPath] of [
        ['POST', '/api/auth/google'],
        ['PATCH', '/api/profile'],
        ['POST', '/api/uploads'],
        ['POST', '/api/feed'],
        ['POST', `/api/feed/${validFeedId}/replies`],
        ['POST', '/api/community'],
        ['POST', `/api/community/${validCommId}/comments`],
        ['PUT', '/api/wellness/checkin'],
        ['PATCH', '/api/wellness/period'],
        ['POST', '/api/blocks']
      ]) {
        const res = await fetch(`${srv.baseUrl}${urlPath}`, {
          method,
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${targetToken}`
          },
          body: rawBody
        });
        assert.ok(res.status < 500, `expected <500 for ${method} ${urlPath} with ${rawBody}, got ${res.status}`);
      }
    }

    await reqJson(srv.baseUrl, `/api/feed/${validFeedId}`, { method: 'DELETE', token: targetToken });
    await reqJson(srv.baseUrl, `/api/community/${validCommId}`, { method: 'DELETE', token: targetToken });
  });

  await t.test('Wave 2 security & routes: reply/comment deletes, logout-all, Ghost Mode, CSRF, privacy, assetlinks, and DELETE /api/profile cascade', async () => {
    // 1. Play Store privacy, terms & Digital Asset Links routes
    const privRes = await fetch(`${srv.baseUrl}/privacy`);
    assert.equal(privRes.status, 200);
    assert.match(privRes.headers.get('content-type') || '', /text\/html/);
    const privHtml = await privRes.text();
    assert.match(privHtml, /Privacy Policy/i);

    const termsRes = await fetch(`${srv.baseUrl}/terms`);
    assert.equal(termsRes.status, 200);
    assert.match(termsRes.headers.get('content-type') || '', /text\/html/);
    const termsHtml = await termsRes.text();
    assert.match(termsHtml, /Sahwell Terms of Service/i);
    assert.match(termsHtml, /Food Safety Rules/i);

    const safetyRes = await fetch(`${srv.baseUrl}/child-safety`);
    assert.equal(safetyRes.status, 200);
    assert.match(safetyRes.headers.get('content-type') || '', /text\/html/);
    const safetyHtml = await safetyRes.text();
    assert.match(safetyHtml, /Sahwell Child Safety Standards/i);
    assert.match(safetyHtml, /CSAE/i);

    const prevPkg = process.env.ANDROID_PACKAGE_NAME;
    const prevFp = process.env.ANDROID_SHA256_FINGERPRINTS;
    delete process.env.ANDROID_PACKAGE_NAME;
    delete process.env.ANDROID_SHA256_FINGERPRINTS;
    try {
      const staticAssetLinks = await reqJson(srv.baseUrl, '/.well-known/assetlinks.json');
      assert.equal(staticAssetLinks.status, 200);
      assert.ok(Array.isArray(staticAssetLinks.data));
      assert.equal(staticAssetLinks.data[0].target.namespace, 'android_app');

      process.env.ANDROID_PACKAGE_NAME = 'com.sahwell.custom';
      process.env.ANDROID_SHA256_FINGERPRINTS = 'AA:BB:CC:DD,EE:FF:00:11';
      const assetLinks = await reqJson(srv.baseUrl, '/.well-known/assetlinks.json');
      assert.equal(assetLinks.status, 200);
      assert.ok(Array.isArray(assetLinks.data));
      assert.equal(assetLinks.data[0].target.package_name, 'com.sahwell.custom');
      assert.deepEqual(assetLinks.data[0].target.sha256_cert_fingerprints, ['AA:BB:CC:DD', 'EE:FF:00:11']);
    } finally {
      if (prevPkg === undefined) delete process.env.ANDROID_PACKAGE_NAME;
      else process.env.ANDROID_PACKAGE_NAME = prevPkg;
      if (prevFp === undefined) delete process.env.ANDROID_SHA256_FINGERPRINTS;
      else process.env.ANDROID_SHA256_FINGERPRINTS = prevFp;
    }

    // 2. Provision two users for Wave 2 interaction & cascade checks
    const mock = installMockGoogleTokenInfo(TEST_CLIENT_ID);
    let ownerToken;
    let ownerId;
    let peerToken1;
    let peerToken2;
    try {
      const ownerLogin = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'valid:wave2.owner@gmail.com:Wave2 Owner' }
      });
      assert.equal(ownerLogin.status, 200);
      ownerToken = ownerLogin.data.token;
      ownerId = ownerLogin.data.user.id;

      const peerLogin1 = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'valid:wave2.peer@gmail.com:Wave2 Peer' }
      });
      assert.equal(peerLogin1.status, 200);
      peerToken1 = peerLogin1.data.token;

      const peerLogin2 = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: 'valid:wave2.peer@gmail.com:Wave2 Peer' }
      });
      assert.equal(peerLogin2.status, 200);
      peerToken2 = peerLogin2.data.token;
    } finally {
      mock.restore();
    }

    // 3. CSRF Origin check on non-Bearer cookie mutation
    const csrfRes = await fetch(`${srv.baseUrl}/api/profile`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Cookie: `sahwell_token=${encodeURIComponent(ownerToken)}`,
        Origin: 'https://evil.example'
      },
      body: JSON.stringify({ name: 'Hijacked' })
    });
    assert.equal(csrfRes.status, 403);

    // 4. DELETE /api/feed/:id/replies/:replyId and DELETE /api/community/:id/comments/:commentId
    const tinyPngBase64 =
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a6p0AAAAASUVORK5CYII=';
    const ownerImgUp = await reqJson(srv.baseUrl, '/api/uploads', {
      method: 'POST',
      token: ownerToken,
      body: { dataUrl: `data:image/png;base64,${tinyPngBase64}` }
    });
    assert.equal(ownerImgUp.status, 201);
    const ownerImgPath = path.join(srv.uploadsDir, path.basename(ownerImgUp.data.url));
    assert.equal(fs.existsSync(ownerImgPath), true);

    const feedRes = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token: ownerToken,
      body: {
        type: 'NEED',
        category: 'Food',
        title: 'Wave2 Feed Post',
        reason: 'Testing reply delete and cascade.',
        image: ownerImgUp.data.url
      }
    });
    assert.equal(feedRes.status, 201);
    const feedId = feedRes.data.feedPosts.find((p) => p.title === 'Wave2 Feed Post').id;

    const commRes = await reqJson(srv.baseUrl, '/api/community', {
      method: 'POST',
      token: ownerToken,
      body: {
        title: 'Wave2 Comm Post',
        text: 'Testing comment delete and cascade.'
      }
    });
    assert.equal(commRes.status, 201);
    const commId = commRes.data.communityPosts.find((c) => c.title === 'Wave2 Comm Post').id;

    const peerVoiceBase64 = Buffer.from([0x1a, 0x45, 0xdf, 0xa3, 0x01, 0x00, 0x00, 0x00]).toString('base64');
    const peerVoiceUp = await reqJson(srv.baseUrl, '/api/uploads', {
      method: 'POST',
      token: peerToken1,
      body: { dataUrl: `data:audio/webm;base64,${peerVoiceBase64}` }
    });
    assert.equal(peerVoiceUp.status, 201);
    const peerVoicePath = path.join(srv.uploadsDir, path.basename(peerVoiceUp.data.url));
    assert.equal(fs.existsSync(peerVoicePath), true);

    const peerReplyRes = await reqJson(srv.baseUrl, `/api/feed/${feedId}/replies`, {
      method: 'POST',
      token: peerToken1,
      body: { text: '', isVoice: true, audioUrl: peerVoiceUp.data.url, durationSec: 4 }
    });
    assert.equal(peerReplyRes.status, 201);
    const replyId = peerReplyRes.data.feedPosts.find((p) => p.id === feedId).replies[0].id;

    const peerCommentRes = await reqJson(srv.baseUrl, `/api/community/${commId}/comments`, {
      method: 'POST',
      token: peerToken1,
      body: { text: 'Wave2 peer comment' }
    });
    assert.equal(peerCommentRes.status, 201);
    const commentId = peerCommentRes.data.communityPosts.find((c) => c.id === commId).comments[0].id;

    const forbiddenReplyDel = await reqJson(srv.baseUrl, `/api/feed/${feedId}/replies/${replyId}`, {
      method: 'DELETE',
      token: ownerToken
    });
    assert.equal(forbiddenReplyDel.status, 403);

    const forbiddenCommentDel = await reqJson(srv.baseUrl, `/api/community/${commId}/comments/${commentId}`, {
      method: 'DELETE',
      token: ownerToken
    });
    assert.equal(forbiddenCommentDel.status, 403);

    const okReplyDel = await reqJson(srv.baseUrl, `/api/feed/${feedId}/replies/${replyId}`, {
      method: 'DELETE',
      token: peerToken1
    });
    assert.equal(okReplyDel.status, 200);
    assert.equal(okReplyDel.data.ok, true);
    assert.equal(okReplyDel.data.feedPosts.find((p) => p.id === feedId).replies.length, 0);
    assert.equal(fs.existsSync(peerVoicePath), false, 'unreferenced voice upload should be deleted');

    const okCommentDel = await reqJson(srv.baseUrl, `/api/community/${commId}/comments/${commentId}`, {
      method: 'DELETE',
      token: peerToken1
    });
    assert.equal(okCommentDel.status, 200);
    assert.equal(okCommentDel.data.ok, true);
    assert.equal(okCommentDel.data.communityPosts.find((c) => c.id === commId).comments.length, 0);

    // 5. POST /api/auth/logout-all revokes all active sessions for the user
    const peerProf2 = await reqJson(srv.baseUrl, '/api/profile', { token: peerToken2 });
    assert.equal(peerProf2.status, 200);

    const logoutAll = await reqJson(srv.baseUrl, '/api/auth/logout-all', {
      method: 'POST',
      token: peerToken1
    });
    assert.equal(logoutAll.status, 200);
    assert.equal(logoutAll.data.ok, true);

    const peer1After = await reqJson(srv.baseUrl, '/api/bootstrap', { token: peerToken1 });
    assert.equal(peer1After.status, 401);
    const peer2After = await reqJson(srv.baseUrl, '/api/bootstrap', { token: peerToken2 });
    assert.equal(peer2After.status, 401);

    // 6. Ghost Mode (locationPrivacy: false) clears profile coords & omits GPS on POST /api/feed
    const setCoords = await reqJson(srv.baseUrl, '/api/profile', {
      method: 'PATCH',
      token: ownerToken,
      body: { lat: 30.34, lng: 76.38 }
    });
    assert.equal(setCoords.status, 200);
    assert.equal(setCoords.data.user.lat, 30.34);

    const ghostOn = await reqJson(srv.baseUrl, '/api/profile', {
      method: 'PATCH',
      token: ownerToken,
      body: { locationPrivacy: false }
    });
    assert.equal(ghostOn.status, 200);
    assert.equal(ghostOn.data.user.preferences.locationPrivacy, false);
    assert.equal(ghostOn.data.user.lat, null);
    assert.equal(ghostOn.data.user.lng, null);

    const ghostPostRes = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token: ownerToken,
      body: {
        type: 'NEED',
        category: 'Water',
        title: 'Ghost Mode Post',
        reason: 'GPS should be omitted in ghost mode.',
        lat: 30.35,
        lng: 76.39
      }
    });
    assert.equal(ghostPostRes.status, 201);
    const ghostRow = srv.db.prepare('SELECT lat, lng FROM feed_posts WHERE title = ?').get('Ghost Mode Post');
    assert.equal(ghostRow.lat, null);
    assert.equal(ghostRow.lng, null);

    const ghostFeedQuery = await reqJson(srv.baseUrl, '/api/feed?lat=30.35&lng=76.39', { token: ownerToken });
    assert.equal(ghostFeedQuery.status, 200);
    const ghostFeedItem = ghostFeedQuery.data.feedPosts.find((p) => p.title === 'Ghost Mode Post');
    assert.ok(ghostFeedItem);
    assert.equal(ghostFeedItem.distance, null);
    assert.equal(ghostFeedItem.x, null);
    assert.equal(ghostFeedItem.y, null);

    // 7. DELETE /api/profile cascades all user data, clears session + cookie, and unlinks uploads
    await reqJson(srv.baseUrl, '/api/wellness/checkin', {
      method: 'PUT',
      token: ownerToken,
      body: { nothingness: 85 }
    });
    await reqJson(srv.baseUrl, '/api/blocks', {
      method: 'POST',
      token: ownerToken,
      body: { name: 'Wave2 Peer' }
    });

    const delProfileRes = await fetch(`${srv.baseUrl}/api/profile`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${ownerToken}` }
    });
    assert.equal(delProfileRes.status, 200);
    const delProfileData = await delProfileRes.json();
    assert.equal(delProfileData.ok, true);
    assert.match(delProfileRes.headers.get('set-cookie') || '', /sahwell_token=;/);

    const ownerBootAfterDel = await reqJson(srv.baseUrl, '/api/bootstrap', { token: ownerToken });
    assert.equal(ownerBootAfterDel.status, 401);

    assert.equal(srv.db.prepare('SELECT COUNT(*) AS cnt FROM users WHERE id = ?').get(ownerId).cnt, 0);
    assert.equal(srv.db.prepare('SELECT COUNT(*) AS cnt FROM sessions WHERE user_id = ?').get(ownerId).cnt, 0);
    assert.equal(srv.db.prepare('SELECT COUNT(*) AS cnt FROM feed_posts WHERE user_id = ?').get(ownerId).cnt, 0);
    assert.equal(srv.db.prepare('SELECT COUNT(*) AS cnt FROM community_posts WHERE user_id = ?').get(ownerId).cnt, 0);
    assert.equal(srv.db.prepare('SELECT COUNT(*) AS cnt FROM health_pillars WHERE user_id = ?').get(ownerId).cnt, 0);
    assert.equal(srv.db.prepare('SELECT COUNT(*) AS cnt FROM health_history WHERE user_id = ?').get(ownerId).cnt, 0);
    assert.equal(srv.db.prepare('SELECT COUNT(*) AS cnt FROM activity_logs WHERE user_id = ?').get(ownerId).cnt, 0);
    assert.equal(srv.db.prepare('SELECT COUNT(*) AS cnt FROM blocked_users WHERE user_id = ?').get(ownerId).cnt, 0);
    assert.equal(fs.existsSync(ownerImgPath), false, 'deleted account upload should be removed from disk');
  });
});

test('Food Safety consent enforcement on POST /api/feed', async (t) => {
  const srv = await startTestServer();
  const prevClientId = process.env.GOOGLE_CLIENT_ID;
  const TEST_CLIENT_ID = 'test-food-safety-client.apps.googleusercontent.com';
  process.env.GOOGLE_CLIENT_ID = TEST_CLIENT_ID;

  t.after(async () => {
    if (prevClientId === undefined) delete process.env.GOOGLE_CLIENT_ID;
    else process.env.GOOGLE_CLIENT_ID = prevClientId;
    await srv.close();
  });

  const mock = installMockGoogleTokenInfo(TEST_CLIENT_ID);
  let token;
  try {
    const login = await reqJson(srv.baseUrl, '/api/auth/google', {
      method: 'POST',
      body: { idToken: 'valid:food.safety.api@gmail.com:Food Safety Tester' }
    });
    assert.equal(login.status, 200);
    token = login.data.token;
  } finally {
    mock.restore();
  }

  for (const badBody of [
    { type: 'GIVE HELP', category: 'Food', title: 'Fresh Fruit', reason: 'Extra mangoes from garden.' },
    { type: 'GIVE HELP', category: 'Food', title: 'Fresh Fruit', reason: 'Extra mangoes.', foodSafetyAccepted: false },
    { type: 'GIVE HELP', category: 'Food', title: 'Fresh Fruit', reason: 'Extra mangoes.', foodSafetyAccepted: 'true' }
  ]) {
    const blocked = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token,
      body: badBody
    });
    assert.equal(blocked.status, 400);
    assert.equal(blocked.data.error, 'Please accept the Food Safety Rules before sharing food.');
  }

  const giveFoodOk = await reqJson(srv.baseUrl, '/api/feed', {
    method: 'POST',
    token,
    body: {
      type: 'GIVE HELP',
      category: 'Food',
      title: 'Fresh Fruit Accepted',
      reason: 'Sealed apples kept chilled.',
      foodSafetyAccepted: true
    }
  });
  assert.equal(giveFoodOk.status, 201);
  assert.ok(giveFoodOk.data.feedPosts.some((p) => p.title === 'Fresh Fruit Accepted'));

  const needFoodOk = await reqJson(srv.baseUrl, '/api/feed', {
    method: 'POST',
    token,
    body: {
      type: 'NEED',
      category: 'Food',
      title: 'Need Groceries',
      reason: 'Need milk and bread today.'
    }
  });
  assert.equal(needFoodOk.status, 201);
  assert.ok(needFoodOk.data.feedPosts.some((p) => p.title === 'Need Groceries'));

  const giveFoodMissingPickup = await reqJson(srv.baseUrl, '/api/feed', {
    method: 'POST',
    token,
    body: {
      type: 'GIVE HELP',
      category: 'Water',
      title: 'Water Without Pickup Time',
      reason: ''
    }
  });
  assert.equal(giveFoodMissingPickup.status, 400);
  assert.equal(giveFoodMissingPickup.data.error, 'Pickup time is required.');

  const giveNonFoodOk = await reqJson(srv.baseUrl, '/api/feed', {
    method: 'POST',
    token,
    body: {
      type: 'GIVE HELP',
      category: 'Water',
      title: 'Extra Water Jug',
      reason: '10:00 AM to 6:00 PM'
    }
  });
  assert.equal(giveNonFoodOk.status, 201);
  assert.ok(giveNonFoodOk.data.feedPosts.some((p) => p.title === 'Extra Water Jug'));
});

test('Security regressions: route normalization, Ghost Mode coords, and same-name reporting', async (t) => {
  const srv = await startTestServer();
  const prevClientId = process.env.GOOGLE_CLIENT_ID;
  const TEST_CLIENT_ID = 'test-sec-regressions.apps.googleusercontent.com';
  process.env.GOOGLE_CLIENT_ID = TEST_CLIENT_ID;

  t.after(async () => {
    if (prevClientId === undefined) delete process.env.GOOGLE_CLIENT_ID;
    else process.env.GOOGLE_CLIENT_ID = prevClientId;
    await srv.close();
  });

  const mock = installMockGoogleTokenInfo(TEST_CLIENT_ID);
  let userA;
  let userB;
  try {
    const loginA = await reqJson(srv.baseUrl, '/api/auth/google', {
      method: 'POST',
      body: { idToken: 'valid:shared.a@gmail.com:Shared Neighbor' }
    });
    assert.equal(loginA.status, 200);
    userA = { token: loginA.data.token, id: loginA.data.user.id, name: loginA.data.user.name };

    const loginB = await reqJson(srv.baseUrl, '/api/auth/google', {
      method: 'POST',
      body: { idToken: 'valid:shared.b@gmail.com:Shared Neighbor' }
    });
    assert.equal(loginB.status, 200);
    userB = { token: loginB.data.token, id: loginB.data.user.id, name: loginB.data.user.name };
  } finally {
    mock.restore();
  }

  assert.equal(userA.name, userB.name);
  assert.notEqual(userA.id, userB.id);

  // 1. Ghost Mode + coords in PATCH /api/profile clears coords and refuses to persist while active
  const setCoords = await reqJson(srv.baseUrl, '/api/profile', {
    method: 'PATCH',
    token: userA.token,
    body: { lat: 30.34, lng: 76.38 }
  });
  assert.equal(setCoords.status, 200);
  assert.equal(setCoords.data.user.lat, 30.34);
  assert.equal(setCoords.data.user.lng, 76.38);

  const ghostWithCoords = await reqJson(srv.baseUrl, '/api/profile', {
    method: 'PATCH',
    token: userA.token,
    body: { locationPrivacy: false, lat: 30.34, lng: 76.38 }
  });
  assert.equal(ghostWithCoords.status, 200);
  assert.equal(ghostWithCoords.data.user.preferences.locationPrivacy, false);
  assert.equal(ghostWithCoords.data.user.lat, null);
  assert.equal(ghostWithCoords.data.user.lng, null);

  const coordsWhileGhost = await reqJson(srv.baseUrl, '/api/profile', {
    method: 'PATCH',
    token: userA.token,
    body: { lat: 30.35, lng: 76.39 }
  });
  assert.equal(coordsWhileGhost.status, 200);
  assert.equal(coordsWhileGhost.data.user.preferences.locationPrivacy, false);
  assert.equal(coordsWhileGhost.data.user.lat, null);
  assert.equal(coordsWhileGhost.data.user.lng, null);
  const ghostDbRow = srv.db.prepare('SELECT location_privacy, lat, lng FROM users WHERE id = ?').get(userA.id);
  assert.equal(ghostDbRow.location_privacy, 0);
  assert.equal(ghostDbRow.lat, null);
  assert.equal(ghostDbRow.lng, null);

  // 2. Same-display-name users can report each other's feed & community posts; self-report still 400s
  const feedRes = await reqJson(srv.baseUrl, '/api/feed', {
    method: 'POST',
    token: userA.token,
    body: {
      type: 'NEED',
      category: 'Water',
      title: 'Shared Name Feed Post',
      reason: 'Testing report with colliding display names.'
    }
  });
  assert.equal(feedRes.status, 201);
  const feedPostId = feedRes.data.feedPosts.find((p) => p.title === 'Shared Name Feed Post').id;

  const commRes = await reqJson(srv.baseUrl, '/api/community', {
    method: 'POST',
    token: userB.token,
    body: {
      title: 'Shared Name Community Post',
      text: 'Testing community report with colliding display names.'
    }
  });
  assert.equal(commRes.status, 201);
  const commPostId = commRes.data.communityPosts.find((c) => c.title === 'Shared Name Community Post').id;

  const selfFeedReport = await reqJson(srv.baseUrl, `/api/feed/${feedPostId}/report`, {
    method: 'POST',
    token: userA.token,
    body: {}
  });
  assert.equal(selfFeedReport.status, 400);
  assert.equal(selfFeedReport.data.error, 'Cannot block yourself.');

  const selfCommReport = await reqJson(srv.baseUrl, `/api/community/${commPostId}/report`, {
    method: 'POST',
    token: userB.token,
    body: {}
  });
  assert.equal(selfCommReport.status, 400);
  assert.equal(selfCommReport.data.error, 'Cannot block yourself.');

  const peerFeedReport = await reqJson(srv.baseUrl, `/api/feed/${feedPostId}/report`, {
    method: 'POST',
    token: userB.token,
    body: {}
  });
  assert.equal(peerFeedReport.status, 200);
  assert.equal(peerFeedReport.data.ok, true);
  assert.ok(peerFeedReport.data.blockedUsers.includes('Shared Neighbor'));
  assert.equal(peerFeedReport.data.feedPosts.some((p) => p.id === feedPostId), false);

  const peerCommReport = await reqJson(srv.baseUrl, `/api/community/${commPostId}/report`, {
    method: 'POST',
    token: userA.token,
    body: {}
  });
  assert.equal(peerCommReport.status, 200);
  assert.ok(peerCommReport.data.blockedUsers.includes('Shared Neighbor'));
  assert.equal(peerCommReport.data.communityPosts.some((c) => c.id === commPostId), false);

  // 3. Trailing-slash & case-variation route normalization (Content-Type 415, 6 MB upload parser, rate limiters)
  for (const checkinPath of ['/api/wellness/checkin/', '/api/WELLNESS/CHECKIN']) {
    const noJsonRes = await fetch(`${srv.baseUrl}${checkinPath}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${userA.token}` },
      body: JSON.stringify({ nothingness: 60 })
    });
    assert.equal(noJsonRes.status, 415, `expected 415 for ${checkinPath} without Content-Type`);
  }

  const tinyPngBuf = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a6p0AAAAASUVORK5CYII=',
    'base64'
  );
  const largePngBuf = Buffer.concat([tinyPngBuf, Buffer.alloc(120 * 1024)]);
  const largePngDataUrl = `data:image/png;base64,${largePngBuf.toString('base64')}`;

  const slashUpload = await reqJson(srv.baseUrl, '/api/uploads/', {
    method: 'POST',
    token: userA.token,
    body: { dataUrl: largePngDataUrl }
  });
  assert.equal(slashUpload.status, 201);
  assert.match(slashUpload.data.url, /^\/uploads\/.+\.png$/);

  const upperUpload = await reqJson(srv.baseUrl, '/api/UPLOADS', {
    method: 'POST',
    token: userA.token,
    body: { dataUrl: largePngDataUrl }
  });
  assert.equal(upperUpload.status, 201);
  assert.match(upperUpload.data.url, /^\/uploads\/.+\.png$/);

  // Exhaust remaining 28 uploadLimiter slots (30 total), then verify normalized variants hit 429
  for (let i = 0; i < 28; i += 1) {
    const res = await reqJson(srv.baseUrl, '/api/uploads', {
      method: 'POST',
      token: userA.token,
      body: {}
    });
    assert.equal(res.status, 400);
  }
  for (const uploadVariant of ['/api/uploads/', '/api/UPLOADS']) {
    const limited = await reqJson(srv.baseUrl, uploadVariant, {
      method: 'POST',
      token: userA.token,
      body: {}
    });
    assert.equal(limited.status, 429, `expected 429 for ${uploadVariant} after uploadLimiter exhausted`);
  }

  // Exhaust remaining 28 authLimiter slots (2 logins + 28 = 30 total), then verify normalized variants hit 429
  for (let i = 0; i < 28; i += 1) {
    const res = await reqJson(srv.baseUrl, '/api/auth/google', {
      method: 'POST',
      body: {}
    });
    assert.equal(res.status, 401);
  }
  for (const authVariant of ['/api/auth/google/', '/api/AUTH/GOOGLE']) {
    const limited = await reqJson(srv.baseUrl, authVariant, {
      method: 'POST',
      body: {}
    });
    assert.equal(limited.status, 429, `expected 429 for ${authVariant} after authLimiter exhausted`);
  }
});

function rawHttpRequest(port, { method = 'POST', path: reqPath = '/', headers = {}, body = '' } = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        host: '127.0.0.1',
        port,
        method,
        path: reqPath,
        headers
      },
      (res) => {
        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () => {
          const text = Buffer.concat(chunks).toString('utf8');
          let data = {};
          try {
            data = JSON.parse(text);
          } catch {}
          resolve({ status: res.statusCode, data, text });
        });
      }
    );
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

test('Bariki #183 regressions: ID-based shared-name blocks, CSRF Host spoofing, starvation, bounds, and orphan upload sweep', async (t) => {
  const srv = await startTestServer();
  const prevClientId = process.env.GOOGLE_CLIENT_ID;
  const TEST_CLIENT_ID = 'test-bariki-183.apps.googleusercontent.com';
  process.env.GOOGLE_CLIENT_ID = TEST_CLIENT_ID;

  t.after(async () => {
    if (prevClientId === undefined) delete process.env.GOOGLE_CLIENT_ID;
    else process.env.GOOGLE_CLIENT_ID = prevClientId;
    await srv.close();
  });

  const mock = installMockGoogleTokenInfo(TEST_CLIENT_ID);
  let blocker;
  let userA;
  let userB;
  let userC;
  try {
    const loginUser = async (email, name) => {
      const res = await reqJson(srv.baseUrl, '/api/auth/google', {
        method: 'POST',
        body: { idToken: `valid:${email}:${name}` }
      });
      assert.equal(res.status, 200);
      return { id: res.data.user.id, name: res.data.user.name, token: res.data.token };
    };

    userA = await loginUser('bariki.a@gmail.com', 'SharedName');
    blocker = await loginUser('bariki.blocker@gmail.com', 'SharedName');
    userB = await loginUser('bariki.b@gmail.com', 'SharedName');
    userC = await loginUser('bariki.c@gmail.com', 'TargetBlockedName');
  } finally {
    mock.restore();
  }

  // 1. Shared-name blocking hides only userA (not userB or blocker self) and survives rename onto userC's name
  const blockerFeedRes = await reqJson(srv.baseUrl, '/api/feed', {
    method: 'POST',
    token: blocker.token,
    body: { type: 'NEED', category: 'Water', title: 'Blocker Own Feed', reason: 'Blocker own post.' }
  });
  assert.equal(blockerFeedRes.status, 201);
  const blockerFeedId = blockerFeedRes.data.feedPosts.find((p) => p.title === 'Blocker Own Feed').id;

  const aFeedRes = await reqJson(srv.baseUrl, '/api/feed', {
    method: 'POST',
    token: userA.token,
    body: { type: 'NEED', category: 'Water', title: 'UserA Shared Feed', reason: 'From user A.' }
  });
  assert.equal(aFeedRes.status, 201);

  const bFeedRes = await reqJson(srv.baseUrl, '/api/feed', {
    method: 'POST',
    token: userB.token,
    body: { type: 'NEED', category: 'Water', title: 'UserB Shared Feed', reason: 'From user B.' }
  });
  assert.equal(bFeedRes.status, 201);

  const aReplyRes = await reqJson(srv.baseUrl, `/api/feed/${blockerFeedId}/replies`, {
    method: 'POST',
    token: userA.token,
    body: { text: 'Reply from UserA' }
  });
  assert.equal(aReplyRes.status, 201);

  const bReplyRes = await reqJson(srv.baseUrl, `/api/feed/${blockerFeedId}/replies`, {
    method: 'POST',
    token: userB.token,
    body: { text: 'Reply from UserB' }
  });
  assert.equal(bReplyRes.status, 201);

  assert.equal(
    (
      await reqJson(srv.baseUrl, '/api/community', {
        method: 'POST',
        token: blocker.token,
        body: { title: 'Blocker Comm', text: 'Blocker community tip.' }
      })
    ).status,
    201
  );
  assert.equal(
    (
      await reqJson(srv.baseUrl, '/api/community', {
        method: 'POST',
        token: userA.token,
        body: { title: 'UserA Comm', text: 'UserA community tip.' }
      })
    ).status,
    201
  );
  assert.equal(
    (
      await reqJson(srv.baseUrl, '/api/community', {
        method: 'POST',
        token: userB.token,
        body: { title: 'UserB Comm', text: 'UserB community tip.' }
      })
    ).status,
    201
  );
  assert.equal(
    (
      await reqJson(srv.baseUrl, '/api/community', {
        method: 'POST',
        token: userC.token,
        body: { title: 'UserC Comm', text: 'UserC community tip.' }
      })
    ).status,
    201
  );

  // userA was created before userB, so POST /api/blocks with 'SharedName' resolves to userA
  const blockARes = await reqJson(srv.baseUrl, '/api/blocks', {
    method: 'POST',
    token: blocker.token,
    body: { name: 'SharedName' }
  });
  assert.equal(blockARes.status, 200);
  assert.equal(blockARes.data.feedPosts.some((p) => p.title === 'UserA Shared Feed'), false);
  assert.equal(blockARes.data.feedPosts.some((p) => p.title === 'UserB Shared Feed'), true);
  assert.equal(blockARes.data.feedPosts.some((p) => p.title === 'Blocker Own Feed'), true);
  const blockerOwnPostAfterBlock = blockARes.data.feedPosts.find((p) => p.title === 'Blocker Own Feed');
  assert.equal(blockerOwnPostAfterBlock.replies.some((r) => r.text === 'Reply from UserA'), false);
  assert.equal(blockerOwnPostAfterBlock.replies.some((r) => r.text === 'Reply from UserB'), true);
  assert.equal(blockARes.data.communityPosts.some((c) => c.title === 'UserA Comm'), false);
  assert.equal(blockARes.data.communityPosts.some((c) => c.title === 'UserB Comm'), true);
  assert.equal(blockARes.data.communityPosts.some((c) => c.title === 'Blocker Comm'), true);

  const blockCRes = await reqJson(srv.baseUrl, '/api/blocks', {
    method: 'POST',
    token: blocker.token,
    body: { name: 'TargetBlockedName' }
  });
  assert.equal(blockCRes.status, 200);

  // Rename blocked userA onto userC's blocked display name -> must preserve userA's block row
  const renameARes = await reqJson(srv.baseUrl, '/api/profile', {
    method: 'PATCH',
    token: userA.token,
    body: { name: 'TargetBlockedName' }
  });
  assert.equal(renameARes.status, 200);

  const blockRows = srv.db
    .prepare('SELECT blocked_user_id, blocked_name FROM blocked_users WHERE user_id = ? ORDER BY blocked_user_id')
    .all(blocker.id);
  assert.equal(blockRows.length, 2);
  const rowA = blockRows.find((r) => r.blocked_user_id === userA.id);
  const rowC = blockRows.find((r) => r.blocked_user_id === userC.id);
  assert.ok(rowA);
  assert.ok(rowC);
  assert.equal(rowA.blocked_name, 'TargetBlockedName');
  assert.equal(rowC.blocked_name, 'TargetBlockedName');

  const bootAfterRename = await reqJson(srv.baseUrl, '/api/bootstrap', { token: blocker.token });
  assert.equal(bootAfterRename.status, 200);
  assert.equal(bootAfterRename.data.feedPosts.some((p) => p.title === 'UserA Shared Feed'), false);
  assert.equal(bootAfterRename.data.feedPosts.some((p) => p.title === 'UserB Shared Feed'), true);
  assert.equal(bootAfterRename.data.communityPosts.some((c) => c.title === 'UserA Comm'), false);
  assert.equal(bootAfterRename.data.communityPosts.some((c) => c.title === 'UserC Comm'), false);
  assert.equal(bootAfterRename.data.communityPosts.some((c) => c.title === 'UserB Comm'), true);

  // 2. X-Forwarded-Host: evil.com + Origin: https://evil.com on non-local Host returns 403
  const spoofedRes = await rawHttpRequest(srv.port, {
    method: 'POST',
    path: '/api/auth/google',
    headers: {
      Host: 'sahwell.example.com',
      'X-Forwarded-Host': 'evil.com',
      'X-Forwarded-Proto': 'https',
      Origin: 'https://evil.com',
      'Content-Type': 'application/json',
      'Content-Length': '2'
    },
    body: '{}'
  });
  assert.equal(spoofedRes.status, 403);
  assert.equal(spoofedRes.data.error, 'Cross-origin request blocked.');

  // 3. >150-post feed radius starvation & >1500-reply child starvation
  const now = Date.now();
  const expiresAt = now + 24 * 3600 * 1000;
  srv.db.prepare('UPDATE users SET lat = ?, lng = ?, location_privacy = 1, radius_km = 5 WHERE id = ?').run(
    30.34,
    76.38,
    userB.id
  );

  srv.db.exec('BEGIN');
  try {
    const insertFeedStmt = srv.db.prepare(`
      INSERT INTO feed_posts (
        id, user_id, type, category, title, reason, author_name, lat, lng, distance_km, map_x, map_y, image_url, created_at, expires_at
      ) VALUES (?, ?, 'NEED', 'Water', ?, 'Starvation check', ?, ?, ?, NULL, NULL, NULL, '', ?, ?)
    `);
    insertFeedStmt.run('p_starve_old', userB.id, 'Older In-Radius Post', userB.name, 30.34, 76.38, now - 600000, expiresAt);

    // 155 newer blocked-in-radius posts + 10 newer out-of-radius posts (>150 total newer posts)
    for (let i = 0; i < 155; i += 1) {
      insertFeedStmt.run(
        `p_blk_${i}`,
        userC.id,
        `Blocked Newer ${i}`,
        userC.name,
        30.34,
        76.38,
        now - 500000 + i * 10,
        expiresAt
      );
    }
    for (let i = 0; i < 10; i += 1) {
      insertFeedStmt.run(
        `p_far_${i}`,
        userB.id,
        `Far Out Of Radius ${i}`,
        userB.name,
        30.9,
        76.9,
        now - 400000 + i * 10,
        expiresAt
      );
    }

    // Block userC for userB so batch 1 (150 rows) yields 0 visible posts, forcing keyset scan into batch 2
    srv.db
      .prepare('INSERT OR IGNORE INTO blocked_users (user_id, blocked_name, blocked_user_id, reason, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(userB.id, userC.name, userC.id, 'Test', now);

    // Seed >1500 replies on an older post + 2 replies on a newer post
    insertFeedStmt.run('p_replies_old', userB.id, 'Post With 1550 Replies', userB.name, 30.34, 76.38, now - 200000, expiresAt);
    insertFeedStmt.run('p_replies_new', userB.id, 'Newer Post With Replies', userB.name, 30.34, 76.38, now - 100000, expiresAt);

    const insertReplyStmt = srv.db.prepare(`
      INSERT INTO feed_replies (id, post_id, user_id, author_name, text, is_voice, audio_url, duration_sec, created_at)
      VALUES (?, ?, ?, ?, ?, 0, '', 0, ?)
    `);
    for (let i = 0; i < 1550; i += 1) {
      insertReplyStmt.run(`r_old_${i}`, 'p_replies_old', userB.id, userB.name, `Old reply ${i}`, now - 190000 + i);
    }
    insertReplyStmt.run('r_new_1', 'p_replies_new', userB.id, userB.name, 'Newer Post Reply A', now - 50000);
    insertReplyStmt.run('r_new_2', 'p_replies_new', userB.id, userB.name, 'Newer Post Reply B', now - 49000);
    srv.db.exec('COMMIT');
  } catch (err) {
    srv.db.exec('ROLLBACK');
    throw err;
  }

  const starveFeedRes = await reqJson(srv.baseUrl, '/api/feed?lat=30.34&lng=76.38&radius=5', {
    token: userB.token
  });
  assert.equal(starveFeedRes.status, 200);
  assert.ok(
    starveFeedRes.data.feedPosts.some((p) => p.id === 'p_starve_old' && p.title === 'Older In-Radius Post'),
    'older in-radius post must not be starved past 150 newer filtered posts'
  );
  assert.equal(starveFeedRes.data.feedPosts.some((p) => p.id.startsWith('p_far_')), false);
  const oldRepliesPost = starveFeedRes.data.feedPosts.find((p) => p.id === 'p_replies_old');
  const newRepliesPost = starveFeedRes.data.feedPosts.find((p) => p.id === 'p_replies_new');
  assert.ok(oldRepliesPost);
  assert.ok(newRepliesPost);
  assert.equal(oldRepliesPost.replies.length, 100);
  assert.deepEqual(
    newRepliesPost.replies.map((r) => r.text),
    ['Newer Post Reply A', 'Newer Post Reply B']
  );

  // 4. Bounds validation (400) & pruneExpired() orphan upload sweep (>24h)
  for (const badRange of ['6:00 PM to 9:00 AM', '12:00 PM to 12:00 PM']) {
    const res = await reqJson(srv.baseUrl, '/api/feed', {
      method: 'POST',
      token: userB.token,
      body: { type: 'GIVE HELP', category: 'Water', title: 'Invalid pickup', reason: badRange }
    });
    assert.equal(res.status, 400, `expected 400 for GIVE HELP range "${badRange}"`);
  }

  const longReasonRes = await reqJson(srv.baseUrl, '/api/feed', {
    method: 'POST',
    token: userB.token,
    body: { type: 'NEED', category: 'Water', title: 'Long reason', reason: 'a'.repeat(501) }
  });
  assert.equal(longReasonRes.status, 400);

  const longLocRes = await reqJson(srv.baseUrl, '/api/profile', {
    method: 'PATCH',
    token: userB.token,
    body: { location: 'L'.repeat(81) }
  });
  assert.equal(longLocRes.status, 400);

  const longBioRes = await reqJson(srv.baseUrl, '/api/profile', {
    method: 'PATCH',
    token: userB.token,
    body: { bio: 'B'.repeat(201) }
  });
  assert.equal(longBioRes.status, 400);

  const longBlockRes = await reqJson(srv.baseUrl, '/api/blocks', {
    method: 'POST',
    token: userB.token,
    body: { name: 'N'.repeat(81) }
  });
  assert.equal(longBlockRes.status, 400);

  fs.mkdirSync(srv.uploadsDir, { recursive: true });
  const orphanOldPath = path.join(srv.uploadsDir, 'orphan-old.png');
  const orphanRecentPath = path.join(srv.uploadsDir, 'orphan-recent.png');
  const referencedOldPath = path.join(srv.uploadsDir, 'referenced-old.png');
  const pngHeader = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  fs.writeFileSync(orphanOldPath, pngHeader);
  fs.writeFileSync(orphanRecentPath, pngHeader);
  fs.writeFileSync(referencedOldPath, pngHeader);

  const oldTime = new Date(Date.now() - 25 * 3600 * 1000);
  fs.utimesSync(orphanOldPath, oldTime, oldTime);
  fs.utimesSync(referencedOldPath, oldTime, oldTime);

  srv.db
    .prepare(
      `INSERT INTO feed_posts (
        id, user_id, type, category, title, reason, author_name, lat, lng, distance_km, map_x, map_y, image_url, created_at, expires_at
      ) VALUES (?, ?, 'NEED', 'Water', 'Active With Image', 'Still active', ?, 30.34, 76.38, NULL, NULL, NULL, ?, ?, ?)`
    )
    .run('p_ref_img', userB.id, userB.name, '/uploads/referenced-old.png', Date.now(), Date.now() + 24 * 3600 * 1000);

  srv.pruneExpired();
  assert.equal(fs.existsSync(orphanOldPath), false, 'unreferenced >24h upload should be deleted');
  assert.equal(fs.existsSync(orphanRecentPath), true, 'recent unreferenced upload should be kept');
  assert.equal(fs.existsSync(referencedOldPath), true, 'referenced >24h upload should be kept');
});

test('SW-01..SW-06 & SW-13 minimal security and compliance regressions', async (t) => {
  const srv = await startTestServer();
  const prevClientId = process.env.GOOGLE_CLIENT_ID;
  const prevAdminKey = process.env.ADMIN_API_KEY;
  const origFetch = global.fetch;
  const testClientId = 'test-sw-regressions.apps.googleusercontent.com';
  process.env.GOOGLE_CLIENT_ID = testClientId;
  delete process.env.ADMIN_API_KEY;

  t.after(async () => {
    global.fetch = origFetch;
    if (prevClientId === undefined) delete process.env.GOOGLE_CLIENT_ID;
    else process.env.GOOGLE_CLIENT_ID = prevClientId;
    if (prevAdminKey === undefined) delete process.env.ADMIN_API_KEY;
    else process.env.ADMIN_API_KEY = prevAdminKey;
    await srv.close();
  });

  global.fetch = async (url, init) => {
    if (String(url).startsWith('https://oauth2.googleapis.com/tokeninfo')) {
      const tokenVal = decodeURIComponent(String(url).split('id_token=')[1] || '');
      const futureExp = String(Math.floor(Date.now() / 1000) + 3600);
      if (tokenVal === 'no_sub_tok') {
        return new Response(
          JSON.stringify({
            aud: testClientId,
            iss: 'https://accounts.google.com',
            email: 'nosub@gmail.com',
            email_verified: 'true',
            exp: futureExp
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (tokenVal.startsWith('subtok:')) {
        const [, sub, email, ...nameParts] = tokenVal.split(':');
        return new Response(
          JSON.stringify({
            aud: testClientId,
            iss: 'https://accounts.google.com',
            sub,
            email,
            name: nameParts.join(':') || 'User',
            email_verified: 'true',
            exp: futureExp
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      return new Response('{}', { status: 400 });
    }
    return origFetch(url, init);
  };

  // SW-13: missing sub -> 401; email collision with mismatched google_sub -> 409
  const missingSubRes = await reqJson(srv.baseUrl, '/api/auth/google', {
    method: 'POST',
    body: { idToken: 'no_sub_tok' }
  });
  assert.equal(missingSubRes.status, 401);

  const authA = await reqJson(srv.baseUrl, '/api/auth/google', {
    method: 'POST',
    body: { idToken: 'subtok:sub_owner_a:owner-a@gmail.com:Owner A' }
  });
  assert.equal(authA.status, 200);
  const authB = await reqJson(srv.baseUrl, '/api/auth/google', {
    method: 'POST',
    body: { idToken: 'subtok:sub_user_b:user-b@gmail.com:User B' }
  });
  assert.equal(authB.status, 200);

  const collisionRes = await reqJson(srv.baseUrl, '/api/auth/google', {
    method: 'POST',
    body: { idToken: 'subtok:sub_attacker_x:owner-a@gmail.com:Attacker' }
  });
  assert.equal(collisionRes.status, 409);

  // SW-04: pre-auth POST /api/uploads with >6 MB JSON body returns 401 before parsing
  const largePayload = `{"dataUrl":"${'A'.repeat(6 * 1024 * 1024 + 1024)}"}`;
  const preAuthUploadRes = await fetch(`${srv.baseUrl}/api/uploads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: largePayload
  });
  assert.equal(preAuthUploadRes.status, 401);

  // SW-03: /uploads/ returns Cache-Control: private, no-store
  const tinyPngBase64 =
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a6p0AAAAASUVORK5CYII=';
  const uploadA = await reqJson(srv.baseUrl, '/api/uploads', {
    method: 'POST',
    token: authA.data.token,
    body: { dataUrl: `data:image/png;base64,${tinyPngBase64}` }
  });
  assert.equal(uploadA.status, 201);
  const mediaFetch = await fetch(`${srv.baseUrl}${uploadA.data.url}`, {
    headers: { Authorization: `Bearer ${authA.data.token}` }
  });
  assert.equal(mediaFetch.status, 200);
  assert.equal(mediaFetch.headers.get('cache-control'), 'private, no-store');

  // SW-02: cross-user upload attach rejected (403) on feed, community, and voice reply
  const crossFeedRes = await reqJson(srv.baseUrl, '/api/feed', {
    method: 'POST',
    token: authB.data.token,
    body: {
      type: 'NEED',
      category: 'Water',
      title: 'Stolen Image Feed',
      reason: 'Trying to reuse someone else upload.',
      image: uploadA.data.url
    }
  });
  assert.equal(crossFeedRes.status, 403);

  const crossCommRes = await reqJson(srv.baseUrl, '/api/community', {
    method: 'POST',
    token: authB.data.token,
    body: {
      title: 'Stolen Image Comm',
      text: 'Trying to reuse someone else upload.',
      image: uploadA.data.url
    }
  });
  assert.equal(crossCommRes.status, 403);

  const audioBase64 = Buffer.from([0x1a, 0x45, 0xdf, 0xa3, 0x01, 0x00]).toString('base64');
  const audioUploadA = await reqJson(srv.baseUrl, '/api/uploads', {
    method: 'POST',
    token: authA.data.token,
    body: { dataUrl: `data:audio/webm;base64,${audioBase64}` }
  });
  assert.equal(audioUploadA.status, 201);

  // SW-05: PATCH /api/profile snaps coordinates to grid
  const profSnapRes = await reqJson(srv.baseUrl, '/api/profile', {
    method: 'PATCH',
    token: authA.data.token,
    body: { lat: 28.613939, lng: 77.209021 }
  });
  assert.equal(profSnapRes.status, 200);
  assert.equal(profSnapRes.data.user.lat, 28.615);
  assert.equal(profSnapRes.data.user.lng, 77.21);

  // SW-06: POST /api/feed rejects wrong-case/unknown category & malformed Food pickup times
  const badCatRes = await reqJson(srv.baseUrl, '/api/feed', {
    method: 'POST',
    token: authA.data.token,
    body: { type: 'GIVE HELP', category: 'food', title: 'Free lunch', reason: 'Fresh meal' }
  });
  assert.equal(badCatRes.status, 400);

  const badFoodTimeRes = await reqJson(srv.baseUrl, '/api/feed', {
    method: 'POST',
    token: authA.data.token,
    body: {
      type: 'GIVE HELP',
      category: 'Food',
      title: 'Free lunch',
      reason: 'around 5 pm',
      foodSafetyAccepted: true
    }
  });
  assert.equal(badFoodTimeRes.status, 400);

  // SW-01: reports table records feed/community reports with reason & survives unblock
  const feedA = await reqJson(srv.baseUrl, '/api/feed', {
    method: 'POST',
    token: authA.data.token,
    body: { type: 'NEED', category: 'Water', title: 'Reportable Feed', reason: 'Need water soon.' }
  });
  assert.equal(feedA.status, 201);
  const feedAId = feedA.data.feedPosts.find((p) => p.title === 'Reportable Feed').id;

  const crossReplyRes = await reqJson(srv.baseUrl, `/api/feed/${feedAId}/replies`, {
    method: 'POST',
    token: authB.data.token,
    body: { text: '', isVoice: true, audioUrl: audioUploadA.data.url, durationSec: 2 }
  });
  assert.equal(crossReplyRes.status, 403);

  const commA = await reqJson(srv.baseUrl, '/api/community', {
    method: 'POST',
    token: authA.data.token,
    body: { title: 'Reportable Tip', text: 'Community content text.' }
  });
  assert.equal(commA.status, 201);
  const commAId = commA.data.communityPosts.find((p) => p.title === 'Reportable Tip').id;

  const repFeedRes = await reqJson(srv.baseUrl, `/api/feed/${feedAId}/report`, {
    method: 'POST',
    token: authB.data.token,
    body: { reason: 'Unsafe item listing' }
  });
  assert.equal(repFeedRes.status, 200);

  const repCommRes = await reqJson(srv.baseUrl, `/api/community/${commAId}/report`, {
    method: 'POST',
    token: authB.data.token,
    body: { reason: 'Harmful advice' }
  });
  assert.equal(repCommRes.status, 200);

  // Unblock Owner A — reports must survive
  const unblockRes = await reqJson(
    srv.baseUrl,
    `/api/blocks/${encodeURIComponent(authA.data.user.name)}`,
    { method: 'DELETE', token: authB.data.token }
  );
  assert.equal(unblockRes.status, 200);

  const savedReports = srv.db.prepare('SELECT post_type, post_id, reason, status FROM reports ORDER BY created_at ASC').all();
  assert.equal(savedReports.length, 2);
  assert.deepEqual(
    savedReports.map((r) => ({ post_type: r.post_type, post_id: r.post_id, reason: r.reason, status: r.status })),
    [
      { post_type: 'feed', post_id: feedAId, reason: 'Unsafe item listing', status: 'open' },
      { post_type: 'community', post_id: commAId, reason: 'Harmful advice', status: 'open' }
    ]
  );

  // Admin endpoint returns 404 without ADMIN_API_KEY, 401 with wrong key, 200/PATCH with valid key
  const adminNoKeyGet = await reqJson(srv.baseUrl, '/api/admin/reports');
  assert.equal(adminNoKeyGet.status, 404);
  const adminNoKeyPatch = await reqJson(srv.baseUrl, `/api/admin/reports/missing`, {
    method: 'PATCH',
    body: { status: 'actioned' }
  });
  assert.equal(adminNoKeyPatch.status, 404);

  process.env.ADMIN_API_KEY = 'sw-test-admin-secret-key';
  const adminBadKey = await reqJson(srv.baseUrl, '/api/admin/reports', { token: 'wrong-key' });
  assert.equal(adminBadKey.status, 401);

  const adminList = await reqJson(srv.baseUrl, '/api/admin/reports?status=open', {
    token: 'sw-test-admin-secret-key'
  });
  assert.equal(adminList.status, 200);
  assert.equal(adminList.data.reports.length, 2);

  const targetReportId = adminList.data.reports[0].id;
  const adminPatch = await reqJson(srv.baseUrl, `/api/admin/reports/${targetReportId}`, {
    method: 'PATCH',
    token: 'sw-test-admin-secret-key',
    body: { status: 'actioned', resolvedBy: 'moderator-1' }
  });
  assert.equal(adminPatch.status, 200);
  assert.equal(adminPatch.data.report.status, 'actioned');
  assert.equal(adminPatch.data.report.resolved_by, 'moderator-1');
  assert.ok(adminPatch.data.report.resolved_at > 0);

  // SW-02: DELETE /api/profile deletes unposted owned uploads (row + file)
  const unpostedFilename = path.basename(uploadA.data.url);
  const unpostedDiskPath = path.join(srv.uploadsDir, unpostedFilename);
  assert.equal(fs.existsSync(unpostedDiskPath), true);
  assert.ok(srv.db.prepare('SELECT 1 FROM uploads WHERE filename = ?').get(unpostedFilename));

  const delProfRes = await reqJson(srv.baseUrl, '/api/profile', {
    method: 'DELETE',
    token: authA.data.token
  });
  assert.equal(delProfRes.status, 200);
  assert.equal(srv.db.prepare('SELECT 1 FROM uploads WHERE filename = ?').get(unpostedFilename), undefined);
  assert.equal(fs.existsSync(unpostedDiskPath), false);
});
