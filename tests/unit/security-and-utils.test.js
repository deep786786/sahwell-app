const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const request = require('supertest');
const vitestPkgDir = path.dirname(require.resolve('vitest/package.json'));
const { describe, it, expect, beforeEach, afterEach, vi } = require(
  path.join(vitestPkgDir, 'dist', 'index.js')
);

const { initDatabase } = require('../../server/db');
const { getSessionSecret, findOrCreateUser, createSession, COOKIE_NAME } = require('../../server/auth');
const { createApp } = require('../../server/app');
const {
  COORD_GRID_STEP,
  normalizeCoords,
  snapCoordToGrid,
  snapCoordsToGrid,
  haversineKm,
  computePolarFromCoords,
  resolveViewerCoords
} = require('../../server/serializers');

function createTestHarness(appOptions = {}) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sahwell-unit-'));
  const dbPath = path.join(tmpDir, 'unit.db');
  const uploadsDir = path.join(tmpDir, 'uploads');
  const db = initDatabase(dbPath);
  const { app, pruneExpired } = createApp({ db, uploadsDir, rateLimit: false, ...appOptions });

  function seedUserSession(email = 'unit@gmail.com', name = 'Unit User', sub = 'sub_unit_1') {
    const user = findOrCreateUser(db, { email, name, sub });
    const { token } = createSession(db, user.id);
    return { user, token };
  }

  function cleanup() {
    try {
      db.close();
    } catch {}
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  return { app, db, uploadsDir, pruneExpired, seedUserSession, cleanup };
}

describe('Geo grid snapping, trilateration defense & polar math', () => {
  it('snaps nearby coordinates to the 0.0025 deg grid and clamps bounds', () => {
    expect(COORD_GRID_STEP).toBe(0.0025);

    const a = snapCoordsToGrid({ lat: 30.3398, lng: 76.3869 });
    const b = snapCoordsToGrid({ lat: 30.3401, lng: 76.3871 });
    expect(a).toEqual(b);
    expect(a).toEqual({ lat: 30.34, lng: 76.3875 });

    expect(snapCoordToGrid(90.001, -90, 90)).toBe(90);
    expect(snapCoordToGrid(-90.001, -90, 90)).toBe(-90);
    expect(snapCoordToGrid(180.001, -180, 180)).toBe(180);
    expect(snapCoordToGrid(-180.001, -180, 180)).toBe(-180);
    expect(snapCoordsToGrid(null)).toBeNull();
  });

  it('validates coordinates safely against out-of-range and non-numeric inputs', () => {
    expect(normalizeCoords(30.34, 76.38)).toEqual({ lat: 30.34, lng: 76.38 });
    expect(normalizeCoords('30.34', '76.38')).toEqual({ lat: 30.34, lng: 76.38 });
    expect(normalizeCoords(90.1, 0)).toBeNull();
    expect(normalizeCoords(0, -180.1)).toBeNull();
    expect(normalizeCoords('', 76.38)).toBeNull();
    expect(normalizeCoords(NaN, 76.38)).toBeNull();
    expect(normalizeCoords(Infinity, 76.38)).toBeNull();
    expect(normalizeCoords({ toString: 1 }, { valueOf: 1 })).toBeNull();

    expect(resolveViewerCoords({ lat: 12, lng: 34 }, { lat: 56, lng: 78 })).toEqual({ lat: 12, lng: 34 });
    expect(resolveViewerCoords({ lat: 999, lng: 34 }, { lat: 56, lng: 78 })).toEqual({ lat: 56, lng: 78 });
    expect(resolveViewerCoords(null, { lat: null, lng: null })).toBeNull();
  });

  it('computes Haversine distance and clamped polar radar coordinates', () => {
    expect(haversineKm(30.34, 76.38, 30.34, 76.38)).toBe(0);
    const oneDegLat = haversineKm(0, 0, 1, 0);
    expect(oneDegLat).toBeGreaterThan(110);
    expect(oneDegLat).toBeLessThan(112.5);

    expect(computePolarFromCoords(30.34, 76.38, 30.34, 76.38, 10)).toEqual({
      distance: 0,
      x: 50,
      y: 50
    });

    const north = computePolarFromCoords(30.34, 76.38, 30.36, 76.38, 10);
    expect(north.x).toBe(50);
    expect(north.y).toBeLessThan(50);
    expect(north.y).toBeGreaterThanOrEqual(8);

    const east = computePolarFromCoords(30.34, 76.38, 30.34, 76.42, 10);
    expect(east.x).toBeGreaterThan(50);
    expect(east.y).toBe(50);

    const veryFar = computePolarFromCoords(30.34, 76.38, 31.34, 76.38, 5);
    expect(veryFar.x).toBeGreaterThanOrEqual(8);
    expect(veryFar.x).toBeLessThanOrEqual(92);
    expect(veryFar.y).toBeGreaterThanOrEqual(8);
    expect(veryFar.y).toBeLessThanOrEqual(92);
  });

  it('persists snapped coordinates in feed_posts to prevent GPS trilateration', async () => {
    const h = createTestHarness();
    try {
      const { token } = h.seedUserSession();
      const res = await request(h.app)
        .post('/api/feed')
        .set('Authorization', `Bearer ${token}`)
        .send({
          type: 'NEED',
          category: 'Food',
          title: 'Grid Snap Test',
          reason: 'Verify stored coordinates are snapped.',
          lat: 30.339812,
          lng: 76.386945
        });

      expect(res.status).toBe(201);
      const row = h.db.prepare('SELECT lat, lng FROM feed_posts WHERE title = ?').get('Grid Snap Test');
      expect(row.lat).toBe(30.34);
      expect(row.lng).toBe(76.3875);
    } finally {
      h.cleanup();
    }
  });
});

describe('Upload magic-bytes validation & authenticated /uploads serving', () => {
  let h;
  let token;

  beforeEach(() => {
    h = createTestHarness();
    token = h.seedUserSession().token;
  });

  afterEach(() => {
    h.cleanup();
  });

  it('accepts genuine PNG, JPEG, GIF, WEBP, WEBM, OGG, M4A, and MP3 headers', async () => {
    const validPayloads = [
      {
        mime: 'image/png',
        ext: 'png',
        buf: Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00])
      },
      {
        mime: 'image/jpeg',
        ext: 'jpg',
        buf: Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10])
      },
      {
        mime: 'image/gif',
        ext: 'gif',
        buf: Buffer.from('GIF89a\x01\x00\x01\x00', 'latin1')
      },
      {
        mime: 'image/webp',
        ext: 'webp',
        buf: Buffer.concat([Buffer.from('RIFF'), Buffer.from([0x24, 0, 0, 0]), Buffer.from('WEBP')])
      },
      {
        mime: 'audio/webm',
        ext: 'webm',
        buf: Buffer.from([0x1a, 0x45, 0xdf, 0xa3, 0x01, 0x00])
      },
      {
        mime: 'audio/ogg',
        ext: 'ogg',
        buf: Buffer.from('OggS\x00\x02\x00\x00', 'latin1')
      },
      {
        mime: 'audio/mp4',
        ext: 'm4a',
        buf: Buffer.concat([Buffer.from([0, 0, 0, 0x18]), Buffer.from('ftypM4A '), Buffer.from([0, 0, 0, 0])])
      },
      {
        mime: 'audio/mpeg',
        ext: 'mp3',
        buf: Buffer.from('ID3\x03\x00\x00\x00', 'latin1')
      }
    ];

    for (const sample of validPayloads) {
      const res = await request(h.app)
        .post('/api/uploads')
        .set('Authorization', `Bearer ${token}`)
        .send({ dataUrl: `data:${sample.mime};base64,${sample.buf.toString('base64')}` });
      expect(res.status).toBe(201);
      expect(res.body.url).toMatch(new RegExp(`^/uploads/.+\\.${sample.ext}$`));
    }
  });

  it('rejects spoofed HTML, SVG, EXE payloads, unsupported MIMEs, and malformed base64 with 400', async () => {
    const htmlAsPng = Buffer.from('<!doctype html><script>alert(1)</script>').toString('base64');
    const svgAsPng = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"></svg>').toString('base64');
    const exeAsJpg = Buffer.concat([Buffer.from('MZ'), Buffer.from([0x90, 0x00, 0x03, 0x00])]).toString('base64');
    const htmlAsWebm = Buffer.from('<html><body>not webm</body></html>').toString('base64');

    const cases = [
      `data:image/png;base64,${htmlAsPng}`,
      `data:image/png;base64,${svgAsPng}`,
      `data:image/jpeg;base64,${exeAsJpg}`,
      `data:audio/webm;base64,${htmlAsWebm}`,
      'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=',
      'data:text/html;base64,PGh0bWw+PC9odG1sPg==',
      'data:image/png;base64,not_valid_base64!@#',
      'not-a-data-url'
    ];

    for (const dataUrl of cases) {
      const res = await request(h.app)
        .post('/api/uploads')
        .set('Authorization', `Bearer ${token}`)
        .send({ dataUrl });
      expect(res.status).toBe(400);
      expect(res.body.error).toBeTruthy();
    }
  });

  it('guards /uploads/* behind auth and sets nosniff + restrictive CSP + private Cache-Control', async () => {
    const pngBuf = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
    const up = await request(h.app)
      .post('/api/uploads')
      .set('Authorization', `Bearer ${token}`)
      .send({ dataUrl: `data:image/png;base64,${pngBuf.toString('base64')}` });
    expect(up.status).toBe(201);

    const unauth = await request(h.app).get(up.body.url);
    expect(unauth.status).toBe(401);

    const withBearer = await request(h.app).get(up.body.url).set('Authorization', `Bearer ${token}`);
    expect(withBearer.status).toBe(200);
    expect(withBearer.headers['x-content-type-options']).toBe('nosniff');
    expect(withBearer.headers['content-security-policy']).toBe("default-src 'none'");
    expect(withBearer.headers['cache-control']).toBe('private, no-store');

    const withCookie = await request(h.app)
      .get(up.body.url)
      .set('Cookie', `${COOKIE_NAME}=${encodeURIComponent(token)}`);
    expect(withCookie.status).toBe(200);
    expect(withCookie.headers['x-content-type-options']).toBe('nosniff');
  });
});

describe('CSRF Origin/Sec-Fetch-Site/Referer & 415 JSON enforcement', () => {
  let h;
  let token;

  beforeEach(() => {
    h = createTestHarness();
    token = h.seedUserSession().token;
  });

  afterEach(() => {
    h.cleanup();
  });

  it('blocks cross-site/cross-origin/null-origin cookie mutations with 403', async () => {
    const cookieHeader = `${COOKIE_NAME}=${encodeURIComponent(token)}`;

    const crossSite = await request(h.app)
      .patch('/api/profile')
      .set('Cookie', cookieHeader)
      .set('Sec-Fetch-Site', 'cross-site')
      .send({ name: 'Evil' });
    expect(crossSite.status).toBe(403);

    const badOrigin = await request(h.app)
      .patch('/api/profile')
      .set('Cookie', cookieHeader)
      .set('Origin', 'https://evil.example')
      .send({ name: 'Evil' });
    expect(badOrigin.status).toBe(403);

    const nullOrigin = await request(h.app)
      .patch('/api/profile')
      .set('Cookie', cookieHeader)
      .set('Origin', 'null')
      .send({ name: 'Evil' });
    expect(nullOrigin.status).toBe(403);

    const badReferer = await request(h.app)
      .patch('/api/profile')
      .set('Cookie', cookieHeader)
      .set('Referer', 'https://evil.example/csrf.html')
      .send({ name: 'Evil' });
    expect(badReferer.status).toBe(403);

    const sameSiteCookie = await request(h.app)
      .patch('/api/profile')
      .set('Cookie', cookieHeader)
      .set('Sec-Fetch-Site', 'same-site')
      .send({ name: 'Evil' });
    expect(sameSiteCookie.status).toBe(403);
  });

  it('allows same-origin Origin/Referer cookie mutations and Bearer API mutations', async () => {
    const cookieHeader = `${COOKIE_NAME}=${encodeURIComponent(token)}`;

    const sameOrigin = await request(h.app)
      .patch('/api/profile')
      .set('Cookie', cookieHeader)
      .set('X-Forwarded-Proto', 'https')
      .set('X-Forwarded-Host', 'app.sahwell.local')
      .set('Origin', 'https://app.sahwell.local')
      .set('Sec-Fetch-Site', 'same-origin')
      .send({ name: 'Same Origin User' });
    expect(sameOrigin.status).toBe(200);
    expect(sameOrigin.body.user.name).toBe('Same Origin User');

    const sameReferer = await request(h.app)
      .patch('/api/profile')
      .set('Cookie', cookieHeader)
      .set('X-Forwarded-Proto', 'https')
      .set('X-Forwarded-Host', 'app.sahwell.local')
      .set('Referer', 'https://app.sahwell.local/settings')
      .send({ name: 'Same Referer User' });
    expect(sameReferer.status).toBe(200);

    const bearerCall = await request(h.app)
      .patch('/api/profile')
      .set('Authorization', `Bearer ${token}`)
      .set('Origin', 'https://evil.example')
      .set('Sec-Fetch-Site', 'cross-site')
      .send({ name: 'Bearer Client' });
    expect(bearerCall.status).toBe(200);
  });

  it('enforces application/json (415) on JSON mutation endpoints and non-empty bodies', async () => {
    const plainPost = await request(h.app)
      .post('/api/feed')
      .set('Authorization', `Bearer ${token}`)
      .set('Content-Type', 'text/plain')
      .send('{"type":"NEED"}');
    expect(plainPost.status).toBe(415);

    const formPatch = await request(h.app)
      .patch('/api/profile')
      .set('Authorization', `Bearer ${token}`)
      .set('Content-Type', 'application/x-www-form-urlencoded')
      .send('name=FormUser');
    expect(formPatch.status).toBe(415);

    const missingCtPut = await request(h.app)
      .put('/api/wellness/checkin')
      .set('Authorization', `Bearer ${token}`);
    expect(missingCtPut.status).toBe(415);

    const deleteWithTextBody = await request(h.app)
      .delete('/api/feed/nonexistent')
      .set('Authorization', `Bearer ${token}`)
      .set('Content-Type', 'text/plain')
      .send('payload');
    expect(deleteWithTextBody.status).toBe(415);

    const deleteWithoutBody = await request(h.app)
      .delete('/api/feed/nonexistent')
      .set('Authorization', `Bearer ${token}`);
    expect(deleteWithoutBody.status).toBe(404);
  });
});

describe('Rate limiting (429 + Retry-After) & HTTP security headers', () => {
  it('enforces auth, upload, and write rate limits with 429 and Retry-After', async () => {
    const h = createTestHarness({ rateLimit: true });
    try {
      const { token } = h.seedUserSession();

      // Auth limiter: 30 / 15m -> 31st returns 429
      for (let i = 0; i < 30; i += 1) {
        const res = await request(h.app).post('/api/auth/google').send({});
        expect(res.status).not.toBe(429);
      }
      const auth429 = await request(h.app).post('/api/auth/google').send({});
      expect(auth429.status).toBe(429);
      expect(Number(auth429.headers['retry-after'])).toBeGreaterThanOrEqual(1);
      expect(auth429.body.error).toBeTruthy();

      // Upload limiter: 30 / 10m -> 31st returns 429
      for (let i = 0; i < 30; i += 1) {
        const res = await request(h.app)
          .post('/api/uploads')
          .set('Authorization', `Bearer ${token}`)
          .send({});
        expect(res.status).not.toBe(429);
      }
      const upload429 = await request(h.app)
        .post('/api/uploads')
        .set('Authorization', `Bearer ${token}`)
        .send({});
      expect(upload429.status).toBe(429);
      expect(Number(upload429.headers['retry-after'])).toBeGreaterThanOrEqual(1);

      // General write limiter: 120 / 1m -> 121st returns 429
      for (let i = 0; i < 120; i += 1) {
        const res = await request(h.app)
          .patch('/api/wellness/period')
          .set('Authorization', `Bearer ${token}`)
          .send({ period: 'Weekly' });
        expect(res.status).toBe(200);
      }
      const write429 = await request(h.app)
        .patch('/api/wellness/period')
        .set('Authorization', `Bearer ${token}`)
        .send({ period: 'Weekly' });
      expect(write429.status).toBe(429);
      expect(Number(write429.headers['retry-after'])).toBeGreaterThanOrEqual(1);
    } finally {
      h.cleanup();
    }
  });

  it('sets HTTP security headers, removes X-Powered-By, and supports strictCsp + HSTS', async () => {
    const h = createTestHarness({ strictCsp: true });
    try {
      const res = await request(h.app)
        .get('/api/health')
        .set('X-Forwarded-Proto', 'https');

      expect(res.status).toBe(200);
      expect(res.headers['x-powered-by']).toBeUndefined();
      expect(res.headers['x-content-type-options']).toBe('nosniff');
      expect(res.headers['x-frame-options']).toBe('DENY');
      expect(res.headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
      expect(res.headers['permissions-policy']).toContain('geolocation=(self)');
      expect(res.headers['permissions-policy']).toContain('microphone=(self)');
      expect(res.headers['permissions-policy']).toContain('camera=(self)');
      expect(res.headers['permissions-policy']).toContain('payment=()');
      expect(res.headers['permissions-policy']).toContain('usb=()');
      expect(res.headers['strict-transport-security']).toBe('max-age=31536000; includeSubDomains');

      const csp = res.headers['content-security-policy'];
      expect(csp).toContain("frame-ancestors 'none'");
      expect(csp).toContain("object-src 'none'");
      expect(csp).toContain("script-src 'self' https://accounts.google.com");
      expect(csp).not.toContain("script-src 'self' 'unsafe-inline'");
    } finally {
      h.cleanup();
    }
  });
});

describe('Wellness health_history bucket_key across dates/periods', () => {
  let h;
  let user;
  let token;

  beforeEach(() => {
    vi.useFakeTimers();
    h = createTestHarness();
    const seeded = h.seedUserSession();
    user = seeded.user;
    token = seeded.token;
  });

  afterEach(() => {
    vi.useRealTimers();
    h.cleanup();
  });

  it('deduplicates same-day/week/quarter check-ins by bucket_key and splits across boundaries', async () => {
    const payloadWithScore = (s) => ({
      nothingness: s,
      pureness: s,
      gratitude: s,
      balanceEnergy: s,
      kindness: s,
      physicalActivity: s
    });

    // Day 1: 2026-01-05 (W1, Q1)
    vi.setSystemTime(new Date(2026, 0, 5, 10, 0, 0));
    await request(h.app).put('/api/wellness/checkin').set('Authorization', `Bearer ${token}`).send(payloadWithScore(60));

    // Same day later: updates in place
    vi.setSystemTime(new Date(2026, 0, 5, 18, 0, 0));
    await request(h.app).put('/api/wellness/checkin').set('Authorization', `Bearer ${token}`).send(payloadWithScore(80));

    // Day 2 same week (2026-01-06): new Weekly bucket, updates Monthly W1 and Yearly Q1
    vi.setSystemTime(new Date(2026, 0, 6, 10, 0, 0));
    await request(h.app).put('/api/wellness/checkin').set('Authorization', `Bearer ${token}`).send(payloadWithScore(70));

    // Week 2 same month (2026-01-12): new Monthly W2 bucket, updates Yearly Q1
    vi.setSystemTime(new Date(2026, 0, 12, 10, 0, 0));
    await request(h.app).put('/api/wellness/checkin').set('Authorization', `Bearer ${token}`).send(payloadWithScore(90));

    // Q2 (2026-04-10): new Yearly Q2 bucket
    vi.setSystemTime(new Date(2026, 3, 10, 10, 0, 0));
    await request(h.app).put('/api/wellness/checkin').set('Authorization', `Bearer ${token}`).send(payloadWithScore(100));

    const weekly = h.db
      .prepare("SELECT label, bucket_key, score FROM health_history WHERE user_id = ? AND period = 'Weekly' ORDER BY sort_order ASC")
      .all(user.id);
    expect(weekly.map((r) => [r.bucket_key, r.score])).toEqual([
      ['2026-01-05', 80],
      ['2026-01-06', 70],
      ['2026-01-12', 90],
      ['2026-04-10', 100]
    ]);

    const monthly = h.db
      .prepare("SELECT label, bucket_key, score FROM health_history WHERE user_id = ? AND period = 'Monthly' ORDER BY sort_order ASC")
      .all(user.id);
    expect(monthly.map((r) => [r.label, r.bucket_key, r.score])).toEqual([
      ['W1', '2026-01-W1', 70],
      ['W2', '2026-01-W2', 90],
      ['W2', '2026-04-W2', 100]
    ]);

    const yearly = h.db
      .prepare("SELECT label, bucket_key, score FROM health_history WHERE user_id = ? AND period = 'Yearly' ORDER BY sort_order ASC")
      .all(user.id);
    expect(yearly.map((r) => [r.label, r.bucket_key, r.score])).toEqual([
      ['Q1', '2026-Q1', 90],
      ['Q2', '2026-Q2', 100]
    ]);
  });
});

describe('SESSION_SECRET production fail-closed & strict 400 input bounds', () => {
  let prevNodeEnv;
  let prevSecret;

  beforeEach(() => {
    prevNodeEnv = process.env.NODE_ENV;
    prevSecret = process.env.SESSION_SECRET;
  });

  afterEach(() => {
    if (prevNodeEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = prevNodeEnv;
    if (prevSecret === undefined) delete process.env.SESSION_SECRET;
    else process.env.SESSION_SECRET = prevSecret;
  });

  it('throws when NODE_ENV=production and SESSION_SECRET is unset or blank', () => {
    process.env.NODE_ENV = 'production';
    delete process.env.SESSION_SECRET;
    expect(() => getSessionSecret()).toThrow(/SESSION_SECRET/);

    process.env.SESSION_SECRET = '   ';
    expect(() => getSessionSecret()).toThrow(/SESSION_SECRET/);

    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sahwell-prod-secret-'));
    const db = initDatabase(path.join(tmpDir, 'prod.db'));
    try {
      expect(() => createApp({ db, uploadsDir: path.join(tmpDir, 'uploads') })).toThrow(/SESSION_SECRET/);
    } finally {
      db.close();
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }

    process.env.SESSION_SECRET = 'prod-strong-secret-value';
    expect(getSessionSecret()).toBe('prod-strong-secret-value');
  });

  it('enforces strict 400 validation bounds across profile, feed, replies, community, comments, period, and blocks', async () => {
    const h = createTestHarness();
    try {
      const { token } = h.seedUserSession('bounds@gmail.com', 'Bounds User', 'sub_bounds');

      // Profile bounds
      for (const badProfile of [
        { name: '' },
        { name: '   ' },
        { name: 'a'.repeat(61) },
        { radiusKm: 0 },
        { radiusKm: 11 },
        { radiusKm: 'five' },
        { theme: 'neon' },
        { language: 'fr' },
        { lat: 91, lng: 0 },
        { lat: 10, lng: null },
        { locationPrivacy: 'false' },
        { notificationsEnabled: 1 },
        { fullWidthDesktop: 'yes' }
      ]) {
        const res = await request(h.app)
          .patch('/api/profile')
          .set('Authorization', `Bearer ${token}`)
          .send(badProfile);
        expect(res.status).toBe(400);
      }

      // Feed bounds
      for (const badFeed of [
        { type: 'INVALID', category: 'Food', title: 'Ok', reason: 'Ok' },
        { type: 'NEED', category: 'Food', title: '', reason: 'Ok' },
        { type: 'NEED', category: 'Food', title: 't'.repeat(121), reason: 'Ok' },
        { type: 'NEED', category: 'Food', title: 'Ok', reason: '' },
        { type: 'NEED', category: 'Food', title: 'Ok', reason: Array(31).fill('w').join(' ') },
        { type: 'NEED', category: 'Food', title: 'Ok', reason: 'Ok', image: 'https://evil.example/x.png' },
        { type: 'NEED', category: 'Food', title: 'Ok', reason: 'Ok', image: '/uploads/../secret.png' }
      ]) {
        const res = await request(h.app)
          .post('/api/feed')
          .set('Authorization', `Bearer ${token}`)
          .send(badFeed);
        expect(res.status).toBe(400);
      }

      const validFeed = await request(h.app)
        .post('/api/feed')
        .set('Authorization', `Bearer ${token}`)
        .send({ type: 'NEED', category: 'Food', title: 'Valid Post', reason: 'Short reason' });
      expect(validFeed.status).toBe(201);
      const feedId = validFeed.body.feedPosts[0].id;

      // Feed reply bounds
      for (const badReply of [
        { text: '' },
        { text: 'x'.repeat(501) },
        { text: '', isVoice: true, audioUrl: '/uploads/nonexistent.webm' },
        { text: '', isVoice: true, audioUrl: '/uploads/image.png' },
        { text: '', isVoice: true, audioUrl: '/uploads/../escape.webm' }
      ]) {
        const res = await request(h.app)
          .post(`/api/feed/${feedId}/replies`)
          .set('Authorization', `Bearer ${token}`)
          .send(badReply);
        expect(res.status).toBe(400);
      }

      // Community bounds
      for (const badComm of [
        { title: 'Ok', text: 'Ok', category: 'Invalid Category' },
        { title: '', text: 'Ok' },
        { title: 'Ok', text: '' },
        { title: 't'.repeat(141), text: 'Ok' },
        { title: 'Ok', text: 'x'.repeat(1501) },
        { title: 'Ok', text: 'Ok', image: 'javascript:alert(1)' }
      ]) {
        const res = await request(h.app)
          .post('/api/community')
          .set('Authorization', `Bearer ${token}`)
          .send(badComm);
        expect(res.status).toBe(400);
      }

      const validComm = await request(h.app)
        .post('/api/community')
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'Valid Comm', text: 'Valid body' });
      expect(validComm.status).toBe(201);
      const commId = validComm.body.communityPosts[0].id;

      // Comment bounds
      for (const badComment of [{ text: '' }, { text: 'c'.repeat(501) }]) {
        const res = await request(h.app)
          .post(`/api/community/${commId}/comments`)
          .set('Authorization', `Bearer ${token}`)
          .send(badComment);
        expect(res.status).toBe(400);
      }

      // Period & block bounds
      const badPeriod = await request(h.app)
        .patch('/api/wellness/period')
        .set('Authorization', `Bearer ${token}`)
        .send({ period: 'Daily' });
      expect(badPeriod.status).toBe(400);

      for (const badBlock of [{ name: '' }, { name: 'Bounds User' }]) {
        const res = await request(h.app)
          .post('/api/blocks')
          .set('Authorization', `Bearer ${token}`)
          .send(badBlock);
        expect(res.status).toBe(400);
      }
    } finally {
      h.cleanup();
    }
  });
});

describe('Food Safety consent enforcement on POST /api/feed', () => {
  let h;
  let token;

  beforeEach(() => {
    h = createTestHarness();
    token = h.seedUserSession('foodsafety@gmail.com', 'Food Safety User', 'sub_food_safety').token;
  });

  afterEach(() => {
    h.cleanup();
  });

  it('rejects GIVE HELP + Food without foodSafetyAccepted: true and allows accepted, NEED + Food, and non-Food', async () => {
    for (const invalidConsent of [undefined, false, 'true', 1, null]) {
      const payload = {
        type: 'GIVE HELP',
        category: 'Food',
        title: 'Homemade Dal',
        reason: 'Freshly cooked spare portions.'
      };
      if (invalidConsent !== undefined) {
        payload.foodSafetyAccepted = invalidConsent;
      }
      const res = await request(h.app)
        .post('/api/feed')
        .set('Authorization', `Bearer ${token}`)
        .send(payload);
      expect(res.status).toBe(400);
      expect(res.body.error).toBe('Please accept the Food Safety Rules before sharing food.');
    }

    const giveFoodAccepted = await request(h.app)
      .post('/api/feed')
      .set('Authorization', `Bearer ${token}`)
      .send({
        type: 'GIVE HELP',
        category: 'Food',
        title: 'Sealed Apples',
        reason: 'Extra unopened bag of apples.',
        foodSafetyAccepted: true
      });
    expect(giveFoodAccepted.status).toBe(201);
    expect(giveFoodAccepted.body.feedPosts.some((p) => p.title === 'Sealed Apples')).toBe(true);

    const needFood = await request(h.app)
      .post('/api/feed')
      .set('Authorization', `Bearer ${token}`)
      .send({
        type: 'NEED',
        category: 'Food',
        title: 'Need Rice',
        reason: 'Looking for 1kg rice.'
      });
    expect(needFood.status).toBe(201);
    expect(needFood.body.feedPosts.some((p) => p.title === 'Need Rice')).toBe(true);

    const giveTools = await request(h.app)
      .post('/api/feed')
      .set('Authorization', `Bearer ${token}`)
      .send({
        type: 'GIVE HELP',
        category: 'Tools',
        title: 'Spare Hammer',
        reason: 'Available to borrow today.'
      });
    expect(giveTools.status).toBe(201);
    expect(giveTools.body.feedPosts.some((p) => p.title === 'Spare Hammer')).toBe(true);
  });
});
