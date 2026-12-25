/* global document, window */
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const { test, expect } = require('@playwright/test');
const { AxeBuilder } = require('@axe-core/playwright');

if (!process.env.SESSION_SECRET && process.env.SAHWELL_E2E_SESSION_SECRET) {
  process.env.SESSION_SECRET = process.env.SAHWELL_E2E_SESSION_SECRET;
}

const { initDatabase, ensureUserWellness } = require('../../server/db');
const { findOrCreateUser, createSession } = require('../../server/auth');
const { buildBootstrapPayload } = require('../../server/serializers');

const MOCK_GSI_SCRIPT = `
(() => {
  let gsiConfig = null;
  window.google = {
    accounts: {
      id: {
        initialize(cfg) {
          gsiConfig = cfg;
        },
        renderButton(container) {
          if (!container) return;
          container.innerHTML = '';
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.id = 'mockGsiSignInBtn';
          btn.className = 'px-5 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-sm';
          btn.textContent = 'Continue with Google';
          btn.addEventListener('click', () => {
            if (gsiConfig && typeof gsiConfig.callback === 'function') {
              gsiConfig.callback({ credential: 'e2e-mock-google-id-token' });
            }
          });
          container.appendChild(btn);
        },
        disableAutoSelect() {}
      }
    }
  };
})();
`;

function createValidPngBuffer(width = 8, height = 8) {
  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    crcTable[n] = c >>> 0;
  }
  const crc32 = (buf) => {
    let c = 0xffffffff;
    for (let i = 0; i < buf.length; i += 1) {
      c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  };
  const makeChunk = (type, data) => {
    const typeBuf = Buffer.from(type, 'ascii');
    const lenBuf = Buffer.alloc(4);
    lenBuf.writeUInt32BE(data.length, 0);
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
    return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
  };

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = 1 + width * 4;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    const rowStart = y * stride;
    raw[rowStart] = 0;
    for (let x = 0; x < width; x += 1) {
      const px = rowStart + 1 + x * 4;
      raw[px] = 16;
      raw[px + 1] = 185;
      raw[px + 2] = 129;
      raw[px + 3] = 255;
    }
  }
  const idat = zlib.deflateSync(raw);
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', idat),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
}

async function setupBrowserGuards(page, { gsiMode = 'success' } = {}) {
  const consoleErrors = [];
  const pageErrors = [];

  await page.addInitScript(() => {
    window.__cspViolations = [];
    document.addEventListener('securitypolicyviolation', (ev) => {
      window.__cspViolations.push({
        violatedDirective: ev.violatedDirective,
        effectiveDirective: ev.effectiveDirective,
        blockedURI: ev.blockedURI
      });
    });
  });

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(String(err));
  });

  await page.route('https://fonts.googleapis.com/**', (route) =>
    route.fulfill({ status: 200, contentType: 'text/css', body: '' })
  );
  await page.route('https://fonts.gstatic.com/**', (route) =>
    route.fulfill({ status: 200, contentType: 'font/woff2', body: '' })
  );

  let currentGsiMode = gsiMode;
  await page.route('https://accounts.google.com/gsi/client', (route) => {
    if (currentGsiMode === 'abort') {
      return route.abort('failed');
    }
    return route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: MOCK_GSI_SCRIPT
    });
  });

  return {
    setGsiMode(nextMode) {
      currentGsiMode = nextMode;
    },
    async assertClean({ allowGsiAbortConsoleError = false, allowExpected401ConsoleError = false } = {}) {
      const filteredConsole = consoleErrors.filter((text) => {
        if (allowGsiAbortConsoleError && /Failed to load resource: net::ERR_FAILED/i.test(text)) {
          return false;
        }
        if (
          allowExpected401ConsoleError &&
          /Failed to load resource: the server responded with a status of 401/i.test(text)
        ) {
          return false;
        }
        return true;
      });
      expect(filteredConsole, `Unexpected console errors: ${filteredConsole.join(' | ')}`).toEqual([]);
      expect(pageErrors, `Unexpected page errors: ${pageErrors.join(' | ')}`).toEqual([]);
      const cspViolations = await page.evaluate(() => window.__cspViolations || []);
      expect(cspViolations, `Unexpected CSP violations: ${JSON.stringify(cspViolations)}`).toEqual([]);
    }
  };
}

async function tabUntilFocused(page, selector, maxTabs = 50) {
  for (let i = 0; i < maxTabs; i += 1) {
    await page.keyboard.press('Tab');
    const isMatch = await page.evaluate((sel) => {
      const target = document.querySelector(sel);
      return Boolean(target && document.activeElement === target);
    }, selector);
    if (isMatch) return true;
  }
  return false;
}

async function assertNoHorizontalOverflow(page, label) {
  const metrics = await page.evaluate(() => {
    const docEl = document.documentElement;
    const shell = document.getElementById('appShell');
    return {
      innerWidth: window.innerWidth,
      docScrollWidth: docEl.scrollWidth,
      shellClientWidth: shell ? shell.clientWidth : 0,
      shellScrollWidth: shell ? shell.scrollWidth : 0
    };
  });
  expect(
    metrics.docScrollWidth,
    `Document horizontal overflow at ${label}: ${JSON.stringify(metrics)}`
  ).toBeLessThanOrEqual(metrics.innerWidth);
  if (metrics.shellClientWidth > 0) {
    expect(
      metrics.shellScrollWidth,
      `#appShell horizontal overflow at ${label}: ${JSON.stringify(metrics)}`
    ).toBeLessThanOrEqual(metrics.shellClientWidth);
  }
}

async function assertZeroInlineHandlersAndScripts(page) {
  const result = await page.evaluate(() => {
    const inlineScripts = document.querySelectorAll('script:not([src])').length;
    const allEls = Array.from(document.querySelectorAll('*'));
    const inlineHandlers = [];
    for (const el of allEls) {
      for (const attr of Array.from(el.attributes)) {
        if (/^on/i.test(attr.name)) {
          inlineHandlers.push(`${el.tagName.toLowerCase()}[${attr.name}]`);
        }
      }
    }
    return { inlineScripts, inlineHandlers };
  });
  expect(result.inlineScripts).toBe(0);
  expect(result.inlineHandlers).toEqual([]);
}

async function runAxeScan(page, viewName) {
  await page.evaluate(async () => {
    const finiteAnims = document
      .getAnimations()
      .filter((anim) => anim.effect && anim.effect.getComputedTiming().iterations !== Infinity);
    await Promise.all(finiteAnims.map((anim) => anim.finished.catch(() => {})));
  });
  const results = await new AxeBuilder({ page })
    .options({ preload: false })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  const severe = results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
  expect(
    severe,
    `Critical/serious Axe violations on ${viewName}: ${JSON.stringify(
      severe.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })),
      null,
      2
    )}`
  ).toEqual([]);
}

let db;

function seedUserWithSession({ email, name, sub, lat = null, lng = null }) {
  let user = findOrCreateUser(db, { email, name, sub });
  if (Number.isFinite(lat) && Number.isFinite(lng)) {
    db.prepare('UPDATE users SET lat = ?, lng = ?, location_privacy = 1 WHERE id = ?').run(lat, lng, user.id);
    user = db.prepare('SELECT * FROM users WHERE id = ?').get(user.id);
  }
  const { token } = createSession(db, user.id);
  return { user, token };
}

function seedFeedPost(authorUser, { type = 'NEED', category = 'Water', title, reason, lat = null, lng = null }) {
  const now = Date.now();
  const id = `p_e2e_${crypto.randomUUID().slice(0, 8)}`;
  db.prepare(`
    INSERT INTO feed_posts (
      id, user_id, type, category, title, reason, author_name, lat, lng, distance_km, map_x, map_y, image_url, created_at, expires_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, NULL, NULL, '', ?, ?)
  `).run(id, authorUser.id, type, category, title, reason, authorUser.name, lat, lng, now, now + 24 * 3600 * 1000);
  return id;
}

function seedCommunityPost(authorUser, { category = 'Tips & Tricks (Grow Plants)', title, text }) {
  const now = Date.now();
  const id = `c_e2e_${crypto.randomUUID().slice(0, 8)}`;
  db.prepare(`
    INSERT INTO community_posts (
      id, user_id, author_name, avatar_color, category, title, text, image_url, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, '', ?)
  `).run(id, authorUser.id, authorUser.name, authorUser.avatar_color || 'bg-emerald-600', category, title, text, now);
  return id;
}

test.beforeAll(() => {
  const tmpDir = process.env.SAHWELL_E2E_TMPDIR;
  if (!tmpDir) {
    throw new Error('SAHWELL_E2E_TMPDIR must be set by playwright.config.js');
  }
  const dbPath = path.join(tmpDir, 'e2e.db');
  db = initDatabase(dbPath);
});

test.afterAll(() => {
  if (db) {
    db.close();
  }
});

test.describe('1) Unauth & Login UX', () => {
  test('Splash -> Onboarding -> Login (EN/HI/PA, Dark mode, Quick Tour, GSI fallback & mock, /privacy, assetlinks)', async ({
    page,
    request,
    baseURL
  }) => {
    const guards = await setupBrowserGuards(page, { gsiMode: 'abort' });

    const rootRes = await page.goto('/');
    expect(rootRes).not.toBeNull();
    expect(rootRes.status()).toBe(200);
    expect(rootRes.headers()['content-security-policy']).toContain("default-src 'self'");

    // Splash screen -> keyboard Tab + Enter transitions to Onboarding
    const splashBtn = page.locator('[data-action="finish-splash"]');
    await expect(splashBtn).toBeVisible();
    await expect(page.getByText('Tap anywhere to continue')).toBeVisible();
    const splashFocused = await tabUntilFocused(page, '[data-action="finish-splash"]');
    expect(splashFocused).toBe(true);
    await page.keyboard.press('Enter');

    // Onboarding slides 1 -> 2 -> 3 -> Login
    await expect(page.getByText('1 / 3 • HYPER-LOCAL HELP')).toBeVisible();
    await page.locator('[data-action="onboarding-next"]').click();
    await expect(page.getByText('2 / 3 • COMMUNITY WISDOM')).toBeVisible();
    await page.locator('[data-action="onboarding-prev"]').click();
    await expect(page.getByText('1 / 3 • HYPER-LOCAL HELP')).toBeVisible();
    await page.locator('[data-action="onboarding-next"]').click();
    await page.locator('[data-action="onboarding-next"]').click();
    await expect(page.getByText('3 / 3 • INNER BALANCE')).toBeVisible();
    await page.getByRole('button', { name: "Got it! Let's Start" }).click();

    // Login screen & GSI fallback when gsi/client fails
    await expect(page.getByRole('heading', { name: 'SAHWELL' })).toBeVisible();
    await expect(page.locator('[data-action="retry-gsi"]')).toBeVisible();

    // Language switching EN -> HI -> PA -> EN
    await page.locator('[data-action="set-language"][data-lang="hi"]').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'hi');
    await expect(page.getByText('अपने 10 किमी दायरे में आपका स्वागत है')).toBeVisible();

    await page.locator('[data-action="set-language"][data-lang="pa"]').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'pa');
    await expect(page.getByText('ਆਪਣੇ 10 ਕਿਮੀ ਘੇਰੇ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ')).toBeVisible();

    await page.locator('[data-action="set-language"][data-lang="en"]').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByText('Welcome to your 10 km circle')).toBeVisible();

    // Dark mode toggle on Login
    await page.locator('[data-action="toggle-theme"]').click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await page.locator('[data-action="toggle-theme"]').click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);

    // SW-20: rapid language/theme toggles keep at most 1 visible toast
    await expect(page.locator('#toastContainer > div')).toHaveCount(1);
    const toastCount = await page.locator('#toastContainer > div').count();
    expect(toastCount).toBeLessThanOrEqual(1);

    // Quick Tour returns to Onboarding and Skip returns to Login
    await page.locator('[data-action="open-tour"]').click();
    await expect(page.getByText('1 / 3 • HYPER-LOCAL HELP')).toBeVisible();
    await page.getByRole('button', { name: 'Skip' }).click();
    await expect(page.getByText('Welcome to your 10 km circle')).toBeVisible();

    // Retry GSI with mocked Google client -> sign in via mocked /api/auth/google
    guards.setGsiMode('success');
    await page.route('**/api/auth/google', async (route) => {
      const reqBody = route.request().postDataJSON();
      expect(reqBody.idToken).toBe('e2e-mock-google-id-token');
      const { user, token } = seedUserWithSession({
        email: 'e2e-gsi-mock@example.com',
        name: 'GSI Mock User',
        sub: 'sub_e2e_gsi_mock'
      });
      const payload = buildBootstrapPayload(db, user);
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        headers: {
          'Set-Cookie': `sahwell_token=${token}; Path=/; HttpOnly; SameSite=Lax`
        },
        body: JSON.stringify({ token, ...payload })
      });
    });

    await page.locator('[data-action="retry-gsi"]').click();
    await expect(page.locator('#mockGsiSignInBtn')).toBeVisible();
    await page.locator('#mockGsiSignInBtn').click();
    await expect(page.locator('#headerSyncBtn')).toBeVisible();
    await expect(page.getByText('Welcome to Sahwell! 🌱')).toBeVisible();

    // Log out to inspect /privacy link from Login screen
    await page.locator('[data-action="open-drawer"]').click();
    await page.locator('#menuDrawer [data-action="logout-user"]').click();
    await expect(page.getByText('Welcome to your 10 km circle')).toBeVisible();

    // Verify direct /child-safety link on Login footer
    const loginChildSafetyLink = page.locator('#viewRoot a[href="/child-safety"]');
    await expect(loginChildSafetyLink).toBeVisible();
    await loginChildSafetyLink.click();
    await expect(page).toHaveURL(`${baseURL}/child-safety`);
    await expect(page.getByRole('heading', { name: 'Sahwell Child Safety Standards' })).toBeVisible();
    await assertZeroInlineHandlersAndScripts(page);

    await page.locator('a[href="/"]').click();
    await expect(page.getByText('Welcome to your 10 km circle')).toBeVisible();

    const privacyLink = page.locator('#viewRoot a[href="/privacy"]');
    await expect(privacyLink).toBeVisible();
    await privacyLink.click();
    await expect(page).toHaveURL(`${baseURL}/privacy`);
    await expect(page.getByRole('heading', { name: 'Sahwell Privacy Policy' })).toBeVisible();
    await expect(page.getByText('1. Account, Eligibility (18+) & Google Sign-In Data')).toBeVisible();
    await expect(page.getByText('6. Session Control, Deleting Your Account & Contact')).toBeVisible();
    await assertZeroInlineHandlersAndScripts(page);

    // Return to login screen via Back to App and verify /terms link + page
    await page.locator('a[href="/"]').click();
    await expect(page.getByText('Welcome to your 10 km circle')).toBeVisible();
    const termsLink = page.locator('#viewRoot a[href="/terms"]');
    await expect(termsLink).toBeVisible();
    await termsLink.click();
    await expect(page).toHaveURL(`${baseURL}/terms`);
    await expect(page.getByRole('heading', { name: 'Sahwell Terms of Service' })).toBeVisible();
    await expect(page.getByText('3. Food Sharing & Food Safety Rules')).toBeVisible();
    await expect(page.getByText('5. Wellness Levels (Non-Medical Disclaimer)')).toBeVisible();
    await expect(page.locator('body')).not.toContainText(/focus timer/i);
    await assertZeroInlineHandlersAndScripts(page);

    // Follow footer link from /terms to /child-safety and verify CSAE page
    await page.locator('footer a[href="/child-safety"]').click();
    await expect(page).toHaveURL(`${baseURL}/child-safety`);
    await expect(page.getByRole('heading', { name: 'Sahwell Child Safety Standards' })).toBeVisible();
    await expect(page.getByText('1. Zero Tolerance Against CSAE & CSAM')).toBeVisible();
    await expect(page.getByText('4. Designated Child Safety Contact')).toBeVisible();

    // /.well-known/assetlinks.json returns valid Digital Asset Links JSON
    const assetRes = await request.get('/.well-known/assetlinks.json');
    expect(assetRes.status()).toBe(200);
    expect(assetRes.headers()['content-type']).toContain('application/json');
    const assetJson = await assetRes.json();
    expect(Array.isArray(assetJson)).toBe(true);
    expect(assetJson.length).toBeGreaterThan(0);
    expect(assetJson[0].relation).toContain('delegate_permission/common.handle_all_urls');
    expect(assetJson[0].target.namespace).toBe('android_app');

    await assertZeroInlineHandlersAndScripts(page);
    await guards.assertClean({ allowGsiAbortConsoleError: true });
  });
});

test.describe('2) Full User Journeys', () => {
  test('Cookie auth -> Header Sync -> Feed -> Map & Ghost Mode -> Community -> Levels -> Profile & Delete Account', async ({
    browser,
    baseURL
  }) => {
    test.setTimeout(60000);
    const context = await browser.newContext({
      permissions: ['geolocation'],
      geolocation: { latitude: 28.6139, longitude: 77.209 }
    });
    const page = await context.newPage();
    const guards = await setupBrowserGuards(page);

    const pngBuffer = createValidPngBuffer(8, 8);
    const { user: mainUser, token: mainToken } = seedUserWithSession({
      email: 'e2e-journey@example.com',
      name: 'E2E Journey User',
      sub: 'sub_e2e_journey',
      lat: 28.6139,
      lng: 77.209
    });
    const { user: neighborAsha } = seedUserWithSession({
      email: 'asha-neighbor@example.com',
      name: 'Neighbor Asha',
      sub: 'sub_e2e_asha',
      lat: 28.622,
      lng: 77.216
    });
    const { user: neighborKabir } = seedUserWithSession({
      email: 'kabir-neighbor@example.com',
      name: 'Neighbor Kabir',
      sub: 'sub_e2e_kabir',
      lat: 28.618,
      lng: 77.212
    });

    const ashaFeedTitle = 'Asha Spare Water Filter';
    const ashaFeedId = seedFeedPost(neighborAsha, {
      type: 'GIVE HELP',
      category: 'Water',
      title: ashaFeedTitle,
      reason: 'Two clean ceramic filter cartridges available near the park gate.',
      lat: 28.622,
      lng: 77.216
    });

    const kabirCommTitle = 'Kabir Neem Spray Recipe';
    seedCommunityPost(neighborKabir, {
      category: 'Tips & Tricks (Grow Plants)',
      title: kabirCommTitle,
      text: 'Mix 5 ml cold-pressed neem oil with mild soap water weekly.'
    });

    await context.addCookies([{ name: 'sahwell_token', value: mainToken, url: baseURL }]);

    await page.goto('/');
    await expect(page.locator('#headerSyncBtn')).toBeVisible();
    await expect(page.locator('#headerSyncBtn svg#headerSyncIcon')).toBeVisible();
    await expect(page.getByText(ashaFeedTitle)).toBeVisible();

    // Header SVG #headerSyncBtn syncs with server
    const syncRespPromise = page.waitForResponse(
      (res) => res.url().includes('/api/bootstrap') && res.request().method() === 'GET'
    );
    await page.locator('#headerSyncBtn').click();
    const syncResp = await syncRespPromise;
    expect(syncResp.status()).toBe(200);
    await expect(page.getByText('Feed & community up to date')).toBeVisible();

    // Feed post: PNG upload + 30-word limit + submit
    await page.locator('[data-action="open-create-post"]').click();
    await expect(page.locator('#draftTitleInp')).toBeVisible();
    await page.locator('#draftTitleInp').fill('Need 2 drinking water cans');

    const thirtyFiveWords = Array.from({ length: 35 }, (_, idx) => `word${idx + 1}`).join(' ');
    await page.locator('#draftReasonInp').fill(thirtyFiveWords);
    await expect(page.locator('#postWordCount')).toContainText('30 / 30 words max');
    const clampedWords = (await page.locator('#draftReasonInp').inputValue()).trim().split(/\s+/);
    expect(clampedWords).toHaveLength(30);
    await page.locator('#draftReasonInp').fill('Urgently need two clean water cans near sector four gate.');

    const uploadFeedRespPromise = page.waitForResponse(
      (res) => res.url().endsWith('/api/uploads') && res.request().method() === 'POST'
    );
    await page.locator('#draftPhotoInput').setInputFiles({
      name: 'feed-water.png',
      mimeType: 'image/png',
      buffer: pngBuffer
    });
    const uploadFeedResp = await uploadFeedRespPromise;
    expect(uploadFeedResp.status()).toBe(201);
    const { url: feedImageUrl } = await uploadFeedResp.json();
    expect(feedImageUrl).toMatch(/^\/uploads\/.+\.png$/);
    await expect(page.locator('#modalContent img[alt="Preview"]')).toHaveAttribute('src', feedImageUrl);

    const createFeedRespPromise = page.waitForResponse(
      (res) => res.url().includes('/api/feed') && res.request().method() === 'POST'
    );
    await page.locator('#submitFeedBtn').click();
    const createFeedResp = await createFeedRespPromise;
    expect(createFeedResp.status()).toBe(201);

    await expect(page.getByText('Need 2 drinking water cans')).toBeVisible();
    const feedImgLoaded = await page
      .locator(`#tabContent img[src="${feedImageUrl}"]`)
      .evaluate((img) => img.complete && img.naturalWidth > 0);
    expect(feedImgLoaded).toBe(true);

    // Feed Help reply + delete own reply
    await page.locator(`[data-action="open-help-modal"][data-id="${ashaFeedId}"]`).click();
    await expect(page.locator('#helpReplyInput')).toBeVisible();
    await page.locator('#helpReplyInput').fill('I can pick this up around 5 PM.');
    const replyCreatePromise = page.waitForResponse(
      (res) => res.url().includes(`/api/feed/${ashaFeedId}/replies`) && res.request().method() === 'POST'
    );
    await page.locator('[data-action="submit-help-reply"]').click();
    expect((await replyCreatePromise).status()).toBe(201);
    await expect(page.getByText('I can pick this up around 5 PM.')).toBeVisible();

    const replyDeletePromise = page.waitForResponse(
      (res) => res.url().includes(`/api/feed/${ashaFeedId}/replies/`) && res.request().method() === 'DELETE'
    );
    await page.locator('[data-action="delete-feed-reply"]').click();
    expect((await replyDeletePromise).status()).toBe(200);
    await expect(page.getByText('I can pick this up around 5 PM.')).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(page.locator('#modalOverlay')).toBeHidden();

    // Feed 🚩 report & block Neighbor Asha
    await page.locator(`[data-action="open-report-feed"][data-id="${ashaFeedId}"]`).click();
    await expect(page.getByText('Report & Block User?')).toBeVisible();
    const feedReportPromise = page.waitForResponse(
      (res) => res.url().includes(`/api/feed/${ashaFeedId}/report`) && res.request().method() === 'POST'
    );
    await page.locator('[data-action="confirm-report-post"][data-kind="feed"]').click();
    expect((await feedReportPromise).status()).toBe(200);
    await expect(page.getByText(ashaFeedTitle)).toBeHidden();

    // Map radar pins & Ghost Mode (locationPrivacy toggle suppresses GPS & pins)
    await page.locator('[data-action="set-subtab"][data-subtab="map"]').click();
    await expect(page.locator('[data-action="select-map-pin"]')).toHaveCount(1);
    await expect(page.getByText('1 Active Pins')).toBeVisible();
    const assertPinDoesNotOverlapYou = async () => {
      const youBox = await page.locator('#homeSubContent .z-10').boundingBox();
      const pinBox = await page.locator('[data-action="select-map-pin"]').first().boundingBox();
      expect(youBox).not.toBeNull();
      expect(pinBox).not.toBeNull();
      const overlaps =
        pinBox.x < youBox.x + youBox.width &&
        pinBox.x + pinBox.width > youBox.x &&
        pinBox.y < youBox.y + youBox.height &&
        pinBox.y + pinBox.height > youBox.y;
      expect(overlaps, `Map pin overlaps center "You" dot: pin=${JSON.stringify(pinBox)} you=${JSON.stringify(youBox)}`).toBe(false);
    };
    await assertPinDoesNotOverlapYou();
    await page.locator('[data-action="select-map-pin"]').first().click();
    await assertPinDoesNotOverlapYou();
    await expect(page.getByText('Need 2 drinking water cans')).toBeVisible();

    // Track browser geolocation calls while Ghost Mode is enabled
    await page.evaluate(() => {
      window.__geoCalls = 0;
      const origGet = navigator.geolocation.getCurrentPosition.bind(navigator.geolocation);
      navigator.geolocation.getCurrentPosition = (...args) => {
        window.__geoCalls += 1;
        return origGet(...args);
      };
    });

    await page.locator('[data-action="open-drawer"]').click();
    const ghostPatchPromise = page.waitForResponse(
      (res) => res.url().includes('/api/profile') && res.request().method() === 'PATCH'
    );
    await page.locator('#drawerGhostToggleBtn').click();
    const ghostPatchResp = await ghostPatchPromise;
    expect(ghostPatchResp.status()).toBe(200);
    expect(ghostPatchResp.request().postDataJSON().locationPrivacy).toBe(false);
    await expect(page.locator('#drawerGhostToggleBtn')).toHaveAttribute('aria-pressed', 'true');
    await page.keyboard.press('Escape');
    await expect(page.locator('#drawerOverlay')).toBeHidden();

    // Verify Map radar now shows Ghost Mode and 0 pins
    await expect(page.locator('#homeSubContent').getByText('👻 Ghost Mode')).toBeVisible();
    await expect(page.locator('[data-action="select-map-pin"]')).toHaveCount(0);

    // Create a Feed post in Ghost Mode: verify lat/lng omitted from POST /api/feed
    await page.locator('[data-action="open-create-post"]').click();
    await page.locator('#draftTitleInp').fill('Ghost Mode Post Check');
    await page.locator('#draftReasonInp').fill('Posting without coordinates while Ghost Mode is enabled.');
    const ghostFeedPromise = page.waitForResponse(
      (res) => res.url().includes('/api/feed') && res.request().method() === 'POST'
    );
    await page.locator('#submitFeedBtn').click();
    const ghostFeedResp = await ghostFeedPromise;
    expect(ghostFeedResp.status()).toBe(201);
    const ghostPostPayload = ghostFeedResp.request().postDataJSON();
    expect(ghostPostPayload.lat).toBeUndefined();
    expect(ghostPostPayload.lng).toBeUndefined();
    await expect(page.getByText('Ghost Mode Post Check')).toBeVisible();
    await expect(page.getByText('Location not shared').first()).toBeVisible();
    const geoCallsInGhostMode = await page.evaluate(() => window.__geoCalls);
    expect(geoCallsInGhostMode).toBe(0);

    // Community: post + PNG upload + Thanks + Repost + Comment + Delete comment + Report & Block + Unblock
    await page.locator('[data-action="set-tab"][data-tab="community"]').click();
    await expect(page.getByText(kabirCommTitle)).toBeVisible();

    await page.locator('#commTitleInp').fill('Terracotta Pot Mulching');
    await page.locator('#commTextInp').fill('Dry leaves keep potting soil cool through afternoon sun.');
    await page.locator('#commCatSel').selectOption('Knowledge & Experience');

    const commUploadPromise = page.waitForResponse(
      (res) => res.url().endsWith('/api/uploads') && res.request().method() === 'POST'
    );
    await page.locator('#commPhotoInput').setInputFiles({
      name: 'comm-mulch.png',
      mimeType: 'image/png',
      buffer: pngBuffer
    });
    const commUploadResp = await commUploadPromise;
    expect(commUploadResp.status()).toBe(201);
    const { url: commImageUrl } = await commUploadResp.json();

    const commCreatePromise = page.waitForResponse(
      (res) => res.url().endsWith('/api/community') && res.request().method() === 'POST'
    );
    await page.locator('[data-action="publish-comm-tip"]').click();
    expect((await commCreatePromise).status()).toBe(201);
    await expect(page.getByText('Terracotta Pot Mulching')).toBeVisible();
    const commImgLoaded = await page
      .locator(`#tabContent img[src="${commImageUrl}"]`)
      .evaluate((img) => img.complete && img.naturalWidth > 0);
    expect(commImgLoaded).toBe(true);

    // Thanks & Repost & Comment & Delete comment on Neighbor Kabir's post
    const kabirCard = page.locator('article', { hasText: kabirCommTitle });
    await kabirCard.locator('[data-action="toggle-comm-thanks"]').click();
    await expect(kabirCard.locator('[data-action="toggle-comm-thanks"]')).toContainText('(1)');

    await kabirCard.locator('[data-action="toggle-comm-repost"]').click();
    await expect(kabirCard.locator('[data-action="toggle-comm-repost"]')).toContainText('(1)');

    await kabirCard.locator('[data-action="open-comm-comments"]').click();
    await expect(page.locator('#commCommentInp')).toBeVisible();
    await page.locator('#commCommentInp').fill('Worked nicely on my tomatoes!');
    const addCommentPromise = page.waitForResponse(
      (res) => res.url().includes('/comments') && res.request().method() === 'POST'
    );
    await page.locator('[data-action="add-comm-comment"]').click();
    expect((await addCommentPromise).status()).toBe(201);
    await expect(page.getByText('Worked nicely on my tomatoes!')).toBeVisible();

    const delCommentPromise = page.waitForResponse(
      (res) => res.url().includes('/comments/') && res.request().method() === 'DELETE'
    );
    await page.locator('[data-action="delete-comm-comment"]').click();
    expect((await delCommentPromise).status()).toBe(200);
    await expect(page.getByText('Worked nicely on my tomatoes!')).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(page.locator('#modalOverlay')).toBeHidden();

    // Report & Block Neighbor Kabir -> Unblock via Drawer -> Kabir post reappears
    await kabirCard.locator('[data-action="open-report-comm"]').click();
    await page.locator('[data-action="confirm-report-post"][data-kind="community"]').click();
    await expect(page.getByText(kabirCommTitle)).toBeHidden();

    await page.locator('[data-action="open-drawer"]').click();
    await page.locator('[data-action="drawer-open-blocked"]').click();
    const kabirBlockRow = page.locator('#modalContent .space-y-2 > div', { hasText: 'Neighbor Kabir' });
    await expect(kabirBlockRow).toBeVisible();
    const unblockPromise = page.waitForResponse(
      (res) => res.url().includes('/api/blocks/') && res.request().method() === 'DELETE'
    );
    await kabirBlockRow.locator('[data-action="unblock-user"]').click();
    expect((await unblockPromise).status()).toBe(200);
    await page.keyboard.press('Escape');
    await expect(page.locator('#modalOverlay')).toBeHidden();
    await expect(page.getByText(kabirCommTitle)).toBeVisible();

    // Levels: SVG callout + Check-in + Weekly/Monthly/Yearly + PNG canvas
    await page.locator('[data-action="set-tab"][data-tab="levels"]').click();
    await expect(page.locator('#wellnessBodySVG')).toBeVisible();

    // Click SVG callout
    await page.locator('#callout_gratitude').click();
    await expect(page.locator('#metric_row_gratitude')).toHaveAttribute('aria-pressed', 'true');

    // Keyboard Tab + Enter activates SVG callout
    const calloutFocused = await tabUntilFocused(page, '#callout_nothingness');
    expect(calloutFocused).toBe(true);
    await page.keyboard.press('Enter');
    await expect(page.locator('#metric_row_nothingness')).toHaveAttribute('aria-pressed', 'true');

    // Daily Check-in sliders -> save -> verify overall score
    await page.locator('[data-action="open-checkin-modal"]').first().click();
    await expect(page.locator('#saveCheckInBtn')).toBeVisible();
    const sliderKeys = ['nothingness', 'pureness', 'gratitude', 'balanceEnergy', 'kindness', 'physicalActivity'];
    for (const key of sliderKeys) {
      await page.locator(`#checkin_slider_${key}`).fill('80');
      await expect(page.locator(`#checkin_val_${key}`)).toHaveText('80%');
    }
    const checkinPromise = page.waitForResponse(
      (res) => res.url().endsWith('/api/wellness/checkin') && res.request().method() === 'PUT'
    );
    await page.locator('#saveCheckInBtn').click();
    expect((await checkinPromise).status()).toBe(200);
    await expect(page.getByText('Overall Balance: 80%')).toBeVisible();

    // Weekly / Monthly / Yearly periods
    for (const period of ['Monthly', 'Yearly', 'Weekly']) {
      const periodPromise = page.waitForResponse(
        (res) => res.url().endsWith('/api/wellness/period') && res.request().method() === 'PATCH'
      );
      await page.locator(`[data-action="change-chart-period"][data-period="${period}"]`).click();
      expect((await periodPromise).status()).toBe(200);
      await expect(page.locator(`[data-action="change-chart-period"][data-period="${period}"]`)).toHaveAttribute(
        'aria-pressed',
        'true'
      );
    }

    // PNG canvas Health Report download
    const downloadPromise = page.waitForEvent('download');
    await page.locator('[data-action="download-health-report"]').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^sahwell-health-report-\d+\.png$/);
    const downloadedPath = await download.path();
    expect(downloadedPath).toBeTruthy();
    const downloadedBytes = fs.readFileSync(downloadedPath);
    expect(downloadedBytes.subarray(0, 8)).toEqual(
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
    );

    // Profile: Notifications toggle + bio edit + Sign out all devices + Delete Account
    await page.locator('[data-action="open-drawer"]').click();
    const notifOffPromise = page.waitForResponse(
      (res) => res.url().includes('/api/profile') && res.request().method() === 'PATCH'
    );
    await page.locator('#drawerNotifToggleBtn').click();
    const notifOffResp = await notifOffPromise;
    expect(notifOffResp.request().postDataJSON().notificationsEnabled).toBe(false);
    await expect(page.locator('#drawerNotifToggleBtn')).toHaveAttribute('aria-pressed', 'false');

    await page.locator('[data-action="drawer-open-profile"]').click();
    await expect(page.locator('#profBioInp')).toBeVisible();
    await page.locator('#profLocInp').fill('Chandigarh');
    await page.locator('#profBioInp').fill('Sharing garden tools and clean water cans.');
    const saveProfPromise = page.waitForResponse(
      (res) => res.url().includes('/api/profile') && res.request().method() === 'PATCH'
    );
    await page.locator('#saveProfileBtn').click();
    expect((await saveProfPromise).status()).toBe(200);
    await expect(page.locator('#modalOverlay')).toBeHidden();

    // Re-open Profile to verify bio persisted + create a second session to verify logout-all invalidates all devices
    await page.locator('[data-action="open-drawer"]').click();
    await page.locator('[data-action="drawer-open-profile"]').click();
    await expect(page.locator('#profBioInp')).toHaveValue('Sharing garden tools and clean water cans.');

    const { token: secondDeviceToken } = createSession(db, mainUser.id);
    const logoutAllPromise = page.waitForResponse(
      (res) => res.url().endsWith('/api/auth/logout-all') && res.request().method() === 'POST'
    );
    await page.locator('[data-action="logout-all"]').click();
    expect((await logoutAllPromise).status()).toBe(200);
    await expect(page.getByText('Welcome to your 10 km circle')).toBeVisible();

    const rejectedSecondRes = await context.request.get('/api/profile', {
      headers: { Authorization: `Bearer ${secondDeviceToken}` }
    });
    expect(rejectedSecondRes.status()).toBe(401);

    // Log back in with a fresh cookie session to verify Delete Account confirmation -> DELETE /api/profile
    const { token: deleteFlowToken } = createSession(db, mainUser.id);
    await context.addCookies([{ name: 'sahwell_token', value: deleteFlowToken, url: baseURL }]);
    await page.goto('/');
    await expect(page.locator('#headerSyncBtn')).toBeVisible();

    await page.locator('[data-action="open-drawer"]').click();
    await page.locator('[data-action="drawer-open-profile"]').click();
    await page.locator('[data-action="open-delete-account-confirm"]').click();
    await expect(page.getByText('Delete Account Permanently?')).toBeVisible();

    const deleteAccPromise = page.waitForResponse(
      (res) => res.url().endsWith('/api/profile') && res.request().method() === 'DELETE'
    );
    await page.locator('#confirmDeleteAccountBtn').click();
    expect((await deleteAccPromise).status()).toBe(200);
    await expect(page.getByText('Welcome to your 10 km circle')).toBeVisible();

    const postDeleteProfileRes = await context.request.get('/api/profile', {
      headers: { Authorization: `Bearer ${deleteFlowToken}` }
    });
    expect(postDeleteProfileRes.status()).toBe(401);
    const postDeleteSessionRes = await context.request.get('/api/auth/session');
    expect(postDeleteSessionRes.status()).toBe(200);
    expect((await postDeleteSessionRes.json()).authenticated).toBe(false);

    await guards.assertClean();
    await context.close();
  });
});

test.describe('3) Accessibility & Strict CSP', () => {
  test('Axe WCAG 2 A/AA on Login, Feed, Community, Levels + Escape + overflow at 375x812 & 1280x800', async ({
    browser,
    baseURL
  }) => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    const guards = await setupBrowserGuards(page);

    // 1. Scan Login screen (skipping splash via onboarding seen key)
    await page.addInitScript(() => {
      window.localStorage.setItem('sahwell_onboarding_seen', '1');
    });
    await page.goto('/');
    await expect(page.getByText('Welcome to your 10 km circle')).toBeVisible();
    await assertZeroInlineHandlersAndScripts(page);
    await assertNoHorizontalOverflow(page, 'Login 1280x800');
    await runAxeScan(page, 'Login');

    await page.setViewportSize({ width: 375, height: 812 });
    await assertNoHorizontalOverflow(page, 'Login 375x812');

    // Seed authenticated user + feed/community/wellness data for authenticated tab scans
    const { user: a11yUser, token: a11yToken } = seedUserWithSession({
      email: 'e2e-a11y@example.com',
      name: 'A11y Tester',
      sub: 'sub_e2e_a11y',
      lat: 28.6139,
      lng: 77.209
    });
    ensureUserWellness(db, a11yUser.id);
    seedFeedPost(a11yUser, {
      type: 'GIVE HELP',
      category: 'Food',
      title: 'Fresh mangoes from backyard tree',
      reason: 'Sharing extra ripe mangoes with neighbors nearby.',
      lat: 28.6139,
      lng: 77.209
    });
    seedCommunityPost(a11yUser, {
      category: 'Tips & Tricks (Grow Plants)',
      title: 'Clay pot watering tip',
      text: 'Water early morning to minimize evaporation.'
    });

    await context.addCookies([{ name: 'sahwell_token', value: a11yToken, url: baseURL }]);
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await expect(page.locator('#headerSyncBtn')).toBeVisible();
    await assertZeroInlineHandlersAndScripts(page);

    // 2. Scan Feed tab + verify Escape closes modal
    await expect(page.getByText('Fresh mangoes from backyard tree')).toBeVisible();
    await assertNoHorizontalOverflow(page, 'Feed 1280x800');
    await runAxeScan(page, 'Feed');

    await page.locator('[data-action="open-create-post"]').click();
    await expect(page.locator('#modalOverlay')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#modalOverlay')).toBeHidden();

    // Check Map & Feed at 375x812
    await page.setViewportSize({ width: 375, height: 812 });
    await assertNoHorizontalOverflow(page, 'Feed 375x812');
    await page.locator('[data-action="set-subtab"][data-subtab="map"]').click();
    await assertNoHorizontalOverflow(page, 'Map 375x812');

    // 3. Scan Community tab at 1280x800 and check 375x812
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.locator('[data-action="set-tab"][data-tab="community"]').click();
    await expect(page.getByText('Clay pot watering tip')).toBeVisible();
    await assertNoHorizontalOverflow(page, 'Community 1280x800');
    await runAxeScan(page, 'Community');

    await page.setViewportSize({ width: 375, height: 812 });
    await assertNoHorizontalOverflow(page, 'Community 375x812');

    // 4. Scan Levels tab at 1280x800 and check 375x812
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.locator('[data-action="set-tab"][data-tab="levels"]').click();
    await expect(page.locator('#wellnessBodySVG')).toBeVisible();
    await assertNoHorizontalOverflow(page, 'Levels 1280x800');
    await runAxeScan(page, 'Levels');

    await page.setViewportSize({ width: 375, height: 812 });
    await assertNoHorizontalOverflow(page, 'Levels 375x812');

    await guards.assertClean();
    await context.close();
  });
});

async function installMockCameraScript(page, { mode = 'live' } = {}) {
  await page.addInitScript(
    ({ initialMode }) => {
      window.__cameraMock = {
        mode: initialMode,
        calls: [],
        stopCount: 0,
        activeTrackCount: 0
      };

      const mediaDevicesMock = {
        async getUserMedia(constraints) {
          const facingObj = constraints && constraints.video && constraints.video.facingMode;
          const facing =
            facingObj && typeof facingObj === 'object' ? facingObj.ideal : facingObj;
          window.__cameraMock.calls.push({
            facingMode: facing || 'unknown',
            audio: Boolean(constraints && constraints.audio)
          });

          if (window.__cameraMock.mode === 'denied') {
            throw new DOMException('Permission denied', 'NotAllowedError');
          }

          const canvas = document.createElement('canvas');
          canvas.width = 320;
          canvas.height = 240;
          const ctx = canvas.getContext('2d');
          const drawFrame = () => {
            if (!ctx) return;
            ctx.fillStyle = facing === 'user' ? '#0284c7' : '#059669';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(32, 32, 96, 96);
          };
          drawFrame();

          const stream = canvas.captureStream(15);
          const frameTimer = window.setInterval(drawFrame, 100);
          for (const track of stream.getTracks()) {
            window.__cameraMock.activeTrackCount += 1;
            const origStop = track.stop.bind(track);
            let stopped = false;
            track.stop = () => {
              if (!stopped) {
                stopped = true;
                window.__cameraMock.stopCount += 1;
                window.__cameraMock.activeTrackCount = Math.max(
                  0,
                  window.__cameraMock.activeTrackCount - 1
                );
                window.clearInterval(frameTimer);
              }
              return origStop();
            };
          }
          return stream;
        }
      };

      try {
        Object.defineProperty(navigator, 'mediaDevices', {
          configurable: true,
          value: mediaDevicesMock
        });
      } catch {
        if (navigator.mediaDevices) {
          navigator.mediaDevices.getUserMedia = mediaDevicesMock.getUserMedia;
        }
      }
    },
    { initialMode: mode }
  );
}

test.describe('4) Camera Capture & Fallback', () => {
  test('Feed & Community Use Camera switches facingMode, uploads JPEG, stops tracks, and preserves fields', async ({
    browser,
    baseURL
  }) => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    const guards = await setupBrowserGuards(page);
    await installMockCameraScript(page, { mode: 'live' });

    const { user: camUser, token: camToken } = seedUserWithSession({
      email: 'e2e-camera-live@example.com',
      name: 'Camera Tester',
      sub: 'sub_e2e_camera_live',
      lat: 28.6139,
      lng: 77.209
    });
    ensureUserWellness(db, camUser.id);
    await context.addCookies([{ name: 'sahwell_token', value: camToken, url: baseURL }]);

    const rootRes = await page.goto('/');
    expect(rootRes).not.toBeNull();
    expect(rootRes.status()).toBe(200);
    expect(rootRes.headers()['permissions-policy']).toContain('camera=(self)');
    await expect(page.locator('#headerSyncBtn')).toBeVisible();

    // Nearby Feed New Post (+) -> type Title & Reason -> Use Camera
    await page.locator('[data-action="open-create-post"]').click();
    await expect(page.locator('#draftTitleInp')).toBeVisible();
    const feedTitle = 'Need solar lantern';
    const feedReason = 'Power outage in block C until morning.';
    await page.locator('#draftTitleInp').fill(feedTitle);
    await page.locator('#draftReasonInp').fill(feedReason);

    await page.locator('[data-action="open-camera-capture"][data-target="feed"]').click();
    await expect(page.locator('#cameraPreviewVideo')).toBeVisible();
    await expect(page.locator('#captureCameraBtn')).toBeEnabled();
    await expect(page.locator('#cameraFacingLabel')).toHaveText('Rear');

    const videoDims = await page.locator('#cameraPreviewVideo').evaluate((v) => ({
      width: v.videoWidth,
      height: v.videoHeight
    }));
    expect(videoDims.width).toBeGreaterThan(0);
    expect(videoDims.height).toBeGreaterThan(0);

    await assertNoHorizontalOverflow(page, 'Camera sheet 1280x800');
    await page.setViewportSize({ width: 375, height: 812 });
    await assertNoHorizontalOverflow(page, 'Camera sheet 375x812');
    await page.setViewportSize({ width: 1280, height: 800 });

    // Switch Camera toggles environment -> user -> environment and stops old tracks
    await page.locator('#switchCameraBtn').click();
    await expect(page.locator('#cameraFacingLabel')).toHaveText('Front');
    await expect(page.locator('#captureCameraBtn')).toBeEnabled();

    await page.locator('#switchCameraBtn').click();
    await expect(page.locator('#cameraFacingLabel')).toHaveText('Rear');
    await expect(page.locator('#captureCameraBtn')).toBeEnabled();

    const mockAfterSwitch = await page.evaluate(() => window.__cameraMock);
    expect(mockAfterSwitch.calls.map((c) => c.facingMode)).toEqual(['environment', 'user', 'environment']);
    expect(mockAfterSwitch.calls.every((c) => c.audio === false)).toBe(true);
    expect(mockAfterSwitch.stopCount).toBeGreaterThanOrEqual(2);
    expect(mockAfterSwitch.activeTrackCount).toBe(1);

    // Capture Photo -> JPEG upload (201) -> track stopped -> New Post modal returns with preview & preserved fields
    const feedUploadPromise = page.waitForResponse(
      (res) => res.url().endsWith('/api/uploads') && res.request().method() === 'POST'
    );
    await page.locator('#captureCameraBtn').click();
    const feedUploadResp = await feedUploadPromise;
    expect(feedUploadResp.status()).toBe(201);
    expect(feedUploadResp.request().postDataJSON().dataUrl).toMatch(/^data:image\/jpeg;base64,/);
    const { url: feedCameraUrl } = await feedUploadResp.json();
    expect(feedCameraUrl).toMatch(/^\/uploads\/.+\.jpg$/);

    await expect(page.locator('#draftTitleInp')).toBeVisible();
    await expect(page.locator('#draftTitleInp')).toHaveValue(feedTitle);
    await expect(page.locator('#draftReasonInp')).toHaveValue(feedReason);
    await expect(page.locator('#modalContent img[alt="Preview"]')).toHaveAttribute('src', feedCameraUrl);

    const mockAfterFeedCapture = await page.evaluate(() => window.__cameraMock);
    expect(mockAfterFeedCapture.activeTrackCount).toBe(0);
    expect(mockAfterFeedCapture.stopCount).toBeGreaterThanOrEqual(3);

    const createFeedPromise = page.waitForResponse(
      (res) => res.url().includes('/api/feed') && res.request().method() === 'POST'
    );
    await page.locator('#submitFeedBtn').click();
    expect((await createFeedPromise).status()).toBe(201);
    await expect(page.getByText(feedTitle)).toBeVisible();

    // Community composer Use Camera -> preserves typed Title/Text -> captures & uploads JPEG
    await page.locator('[data-action="set-tab"][data-tab="community"]').click();
    const commTitle = 'Compost aerator bottle';
    const commText = 'Poke small holes in a recycled bottle for deep root watering.';
    await page.locator('#commTitleInp').fill(commTitle);
    await page.locator('#commTextInp').fill(commText);

    await page.locator('[data-action="open-camera-capture"][data-target="community"]').click();
    await expect(page.locator('#cameraPreviewVideo')).toBeVisible();
    await expect(page.locator('#captureCameraBtn')).toBeEnabled();

    const commUploadPromise = page.waitForResponse(
      (res) => res.url().endsWith('/api/uploads') && res.request().method() === 'POST'
    );
    await page.locator('#captureCameraBtn').click();
    const commUploadResp = await commUploadPromise;
    expect(commUploadResp.status()).toBe(201);
    expect(commUploadResp.request().postDataJSON().dataUrl).toMatch(/^data:image\/jpeg;base64,/);
    const { url: commCameraUrl } = await commUploadResp.json();
    expect(commCameraUrl).toMatch(/^\/uploads\/.+\.jpg$/);

    await expect(page.locator('#modalOverlay')).toBeHidden();
    await expect(page.locator('#commTitleInp')).toHaveValue(commTitle);
    await expect(page.locator('#commTextInp')).toHaveValue(commText);
    await expect(page.locator('#tabContent img[alt="Preview"]')).toHaveAttribute('src', commCameraUrl);

    const mockAfterCommCapture = await page.evaluate(() => window.__cameraMock);
    expect(mockAfterCommCapture.activeTrackCount).toBe(0);
    expect(mockAfterCommCapture.stopCount).toBeGreaterThanOrEqual(4);

    await assertNoHorizontalOverflow(page, 'Community after camera 1280x800');
    await page.setViewportSize({ width: 375, height: 812 });
    await assertNoHorizontalOverflow(page, 'Community after camera 375x812');

    await guards.assertClean();
    await context.close();
  });

  test('Stream cleanup on Escape & Back, plus NotAllowedError calm notice and fallback upload', async ({
    browser,
    baseURL
  }) => {
    const context = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const page = await context.newPage();
    const guards = await setupBrowserGuards(page);
    await installMockCameraScript(page, { mode: 'live' });

    const pngBuffer = createValidPngBuffer(8, 8);
    const { user: fallbackUser, token: fallbackToken } = seedUserWithSession({
      email: 'e2e-camera-fallback@example.com',
      name: 'Fallback Tester',
      sub: 'sub_e2e_camera_fallback',
      lat: 28.6139,
      lng: 77.209
    });
    ensureUserWellness(db, fallbackUser.id);
    await context.addCookies([{ name: 'sahwell_token', value: fallbackToken, url: baseURL }]);

    const rootRes = await page.goto('/');
    expect(rootRes.headers()['permissions-policy']).toContain('camera=(self)');
    await expect(page.locator('#headerSyncBtn')).toBeVisible();

    await page.locator('[data-action="open-create-post"]').click();
    const draftTitle = 'Garden hose clamp';
    const draftReason = 'Need a quick clamp for leaky tap.';
    await page.locator('#draftTitleInp').fill(draftTitle);
    await page.locator('#draftReasonInp').fill(draftReason);

    // 1. Escape closes camera sheet and stops active track
    await page.locator('[data-action="open-camera-capture"][data-target="feed"]').click();
    await expect(page.locator('#captureCameraBtn')).toBeEnabled();
    await page.keyboard.press('Escape');
    await expect(page.locator('#modalOverlay')).toBeHidden();

    const afterEscapeMock = await page.evaluate(() => window.__cameraMock);
    expect(afterEscapeMock.activeTrackCount).toBe(0);
    expect(afterEscapeMock.stopCount).toBe(1);

    // 2. Back button stops active track and returns to New Post with fields preserved
    await page.locator('[data-action="open-create-post"]').click();
    await expect(page.locator('#draftTitleInp')).toHaveValue(draftTitle);
    await expect(page.locator('#draftReasonInp')).toHaveValue(draftReason);

    await page.locator('[data-action="open-camera-capture"][data-target="feed"]').click();
    await expect(page.locator('#captureCameraBtn')).toBeEnabled();
    await page.locator('[data-action="close-camera-capture"]').click();
    await expect(page.locator('#draftTitleInp')).toHaveValue(draftTitle);
    await expect(page.locator('#draftReasonInp')).toHaveValue(draftReason);

    const afterBackMock = await page.evaluate(() => window.__cameraMock);
    expect(afterBackMock.activeTrackCount).toBe(0);
    expect(afterBackMock.stopCount).toBe(2);

    // 3. Denied getUserMedia (NotAllowedError) shows calm notice + #cameraFallbackInput works
    await page.evaluate(() => {
      window.__cameraMock.mode = 'denied';
    });
    await page.locator('[data-action="open-camera-capture"][data-target="feed"]').click();
    await expect(page.locator('#cameraFallbackState')).toBeVisible();
    await expect(page.locator('#cameraFallbackMessage')).toContainText(
      'Live camera is unavailable or permission was denied'
    );
    await expect(page.locator('#captureCameraBtn')).toBeDisabled();

    await assertNoHorizontalOverflow(page, 'Camera fallback 375x812');
    await page.setViewportSize({ width: 1280, height: 800 });
    await assertNoHorizontalOverflow(page, 'Camera fallback 1280x800');

    const fallbackUploadPromise = page.waitForResponse(
      (res) => res.url().endsWith('/api/uploads') && res.request().method() === 'POST'
    );
    await page.locator('#cameraFallbackInput').setInputFiles({
      name: 'fallback-camera.png',
      mimeType: 'image/png',
      buffer: pngBuffer
    });
    const fallbackUploadResp = await fallbackUploadPromise;
    expect(fallbackUploadResp.status()).toBe(201);
    const { url: fallbackUrl } = await fallbackUploadResp.json();
    expect(fallbackUrl).toMatch(/^\/uploads\/.+\.png$/);

    await expect(page.locator('#draftTitleInp')).toHaveValue(draftTitle);
    await expect(page.locator('#draftReasonInp')).toHaveValue(draftReason);
    await expect(page.locator('#modalContent img[alt="Preview"]')).toHaveAttribute('src', fallbackUrl);

    await guards.assertClean();
    await context.close();
  });
});

test.describe('5) Food Safety Rules & Sharing Consent Gate', () => {
  test('GIVE HELP + Food consent gate, Food Safety modal (5 rules, Axe, overflow), card pill, drawer entry, and NEED + Food flow', async ({
    browser,
    baseURL
  }) => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    const guards = await setupBrowserGuards(page);

    const { user: foodUser, token: foodToken } = seedUserWithSession({
      email: 'e2e-food-safety@example.com',
      name: 'Food Safety Tester',
      sub: 'sub_e2e_food_safety',
      lat: 28.6139,
      lng: 77.209
    });
    ensureUserWellness(db, foodUser.id);
    seedFeedPost(foodUser, {
      type: 'NEED',
      category: 'Water',
      title: 'Need clean drinking water',
      reason: 'Tap water supply is off in our block today.',
      lat: 28.6139,
      lng: 77.209
    });

    await context.addCookies([{ name: 'sahwell_token', value: foodToken, url: baseURL }]);

    let postFeedAttempts = 0;
    page.on('request', (req) => {
      if (req.url().includes('/api/feed') && req.method() === 'POST') {
        postFeedAttempts += 1;
      }
    });

    await page.goto('/');
    await expect(page.locator('#headerSyncBtn')).toBeVisible();
    await assertZeroInlineHandlersAndScripts(page);

    // 1. Open New Post (+), select GIVE HELP + Food, verify Reason is replaced by Pickup Time
    await page.locator('[data-action="open-create-post"]').click();
    await expect(page.locator('#draftTitleInp')).toBeVisible();

    await page.locator('[data-action="set-draft-type"][data-type="GIVE HELP"]').click();
    await page.locator('[data-action="set-draft-category"][data-category="Food"]').click();

    await expect(page.locator('#draftReasonInp')).toHaveCount(0);
    await expect(page.locator('#draftPickupTimeSection')).toBeVisible();
    await expect(page.locator('#draftPickupFromInp')).toBeVisible();
    await expect(page.locator('#draftPickupToInp')).toBeVisible();
    await expect(page.locator('#draftFoodSafetyBanner')).toBeVisible();
    await expect(page.locator('#draftFoodSafetyChk')).toBeVisible();
    await expect(page.locator('#draftFoodSafetyChk')).not.toBeChecked();

    const giveFoodTitle = 'Homemade vegetable soup';
    await page.locator('#draftTitleInp').fill(giveFoodTitle);

    // Submitting GIVE HELP without Pickup Time shows error toast & makes 0 POST /api/feed
    await page.locator('#submitFeedBtn').click();
    await expect(page.locator('#toastContainer')).toContainText('pickup time');
    expect(postFeedAttempts).toBe(0);

    // Pick Pickup Time (10:00 AM to 6:00 PM) and verify preview
    await page.locator('#draftPickupFromInp').fill('10:00');
    await page.locator('#draftPickupToInp').fill('18:00');
    await expect(page.locator('#draftPickupPreview')).toContainText('10:00 AM to 6:00 PM');

    // Clicking Submit without accepting #draftFoodSafetyChk shows error toast & makes 0 POST /api/feed
    await page.locator('#submitFeedBtn').click();
    await expect(page.locator('#toastContainer')).toContainText(
      'Please accept the Food Safety Rules before sharing food.'
    );
    expect(postFeedAttempts).toBe(0);

    // 2. Click "Read Food Safety Rules" (open-food-safety with return-draft="1") -> verify all 5 sections + Axe + overflow
    await page.locator('[data-action="open-food-safety"][data-return-draft="1"]').click();
    const foodModal = page.locator('#foodSafetyModal');
    await expect(foodModal).toBeVisible();
    await expect(foodModal).toContainText('#1 food safety rule');
    await expect(foodModal).toContainText('Allergens');
    await expect(foodModal).toContainText('Date marks');
    await expect(foodModal).not.toContainText('volunteer collection');
    await expect(foodModal).toContainText('Temperature control');
    await expect(foodModal).toContainText('5°C');
    await expect(foodModal).toContainText('-18°C');
    await expect(foodModal).toContainText('Spot an issue? Report it');

    await assertNoHorizontalOverflow(page, 'Food Safety modal 1280x800');
    await runAxeScan(page, 'Food Safety Modal');
    await page.setViewportSize({ width: 375, height: 812 });
    await assertNoHorizontalOverflow(page, 'Food Safety modal 375x812');
    await page.setViewportSize({ width: 1280, height: 800 });

    // 3. Click "Agree & Return to Post" -> restores New Post modal with Title & Pickup Time preserved & checkbox checked
    await foodModal.locator('[data-action="agree-food-safety"]').click();
    await expect(page.locator('#draftTitleInp')).toHaveValue(giveFoodTitle);
    await expect(page.locator('#draftPickupFromInp')).toHaveValue('10:00');
    await expect(page.locator('#draftPickupToInp')).toHaveValue('18:00');
    await expect(page.locator('#draftPickupPreview')).toContainText('10:00 AM to 6:00 PM');
    await expect(page.locator('#draftFoodSafetyChk')).toBeChecked();

    // Submit creates POST /api/feed 201 with pickup time & foodSafetyAccepted: true
    const giveFeedPromise = page.waitForResponse(
      (res) => res.url().includes('/api/feed') && res.request().method() === 'POST'
    );
    await page.locator('#submitFeedBtn').click();
    const giveFeedResp = await giveFeedPromise;
    expect(giveFeedResp.status()).toBe(201);
    expect(giveFeedResp.request().postDataJSON().reason).toBe('10:00 AM to 6:00 PM');
    expect(giveFeedResp.request().postDataJSON().foodSafetyAccepted).toBe(true);
    expect(postFeedAttempts).toBe(1);
    await expect(page.locator('#modalOverlay')).toBeHidden();

    // 4. Verify Pickup Time, Get Help vs Help Now labels, & "🛡️ Food Safety" pill on GIVE HELP Food feed card (and absent on non-Food card) + overflow
    const waterCard = page.locator('#tabContent article', { hasText: 'Need clean drinking water' });
    await expect(waterCard).toBeVisible();
    await expect(waterCard.locator('[data-action="open-food-safety"]')).toHaveCount(0);
    await expect(waterCard.locator('[data-action="open-help-modal"]')).toHaveText('Help Now');

    const foodCard = page.locator('#tabContent article', { hasText: giveFoodTitle });
    await expect(foodCard).toBeVisible();
    await expect(foodCard).toContainText('Pickup Time: 10:00 AM to 6:00 PM');
    await expect(foodCard.locator('[data-action="open-help-modal"]')).toHaveText('Get Help');
    await foodCard.locator('[data-action="open-help-modal"]').click();
    await expect(page.locator('#modalContent [data-action="submit-help-reply"]')).toHaveText('Send Request');
    await page.keyboard.press('Escape');
    await expect(page.locator('#modalOverlay')).toBeHidden();
    const cardFoodSafetyPill = foodCard.locator('[data-action="open-food-safety"]');
    await expect(cardFoodSafetyPill).toBeVisible();
    await expect(cardFoodSafetyPill).toContainText('Food Safety');

    await assertNoHorizontalOverflow(page, 'Food feed card 1280x800');
    await page.setViewportSize({ width: 375, height: 812 });
    await assertNoHorizontalOverflow(page, 'Food feed card 375x812');
    await page.setViewportSize({ width: 1280, height: 800 });

    await cardFoodSafetyPill.click();
    await expect(foodModal).toBeVisible();
    await expect(foodModal.locator('[data-action="agree-food-safety"]')).toHaveCount(0);
    await foodModal.getByRole('button', { name: 'Got it' }).click();
    await expect(page.locator('#modalOverlay')).toBeHidden();

    // 5. Verify "🍽️ Food Safety Rules" works from the Menu Drawer
    await page.locator('[data-action="open-drawer"]').click();
    const drawerFoodSafetyBtn = page.locator('#menuDrawer [data-action="open-food-safety"]');
    await expect(drawerFoodSafetyBtn).toBeVisible();
    await expect(drawerFoodSafetyBtn).toContainText('Food Safety Rules');
    await drawerFoodSafetyBtn.click();

    await expect(page.locator('#drawerOverlay')).toBeHidden();
    await expect(foodModal).toBeVisible();
    await expect(foodModal).toContainText('#1 food safety rule');
    await page.keyboard.press('Escape');
    await expect(page.locator('#modalOverlay')).toBeHidden();

    // 6. Verify NEED + Food does NOT show Food Safety banner/checkbox/card pill and posts cleanly
    await page.locator('[data-action="open-create-post"]').click();
    await page.locator('[data-action="set-draft-type"][data-type="NEED"]').click();
    await page.locator('[data-action="set-draft-category"][data-category="Food"]').click();
    await expect(page.locator('#draftFoodSafetyBanner')).toHaveCount(0);
    await expect(page.locator('#draftFoodSafetyChk')).toHaveCount(0);

    const needFoodTitle = 'Need baby food jars';
    const needFoodReason = 'Looking for sealed baby food puree for tonight.';
    await page.locator('#draftTitleInp').fill(needFoodTitle);
    await page.locator('#draftReasonInp').fill(needFoodReason);

    const needFeedPromise = page.waitForResponse(
      (res) => res.url().includes('/api/feed') && res.request().method() === 'POST'
    );
    await page.locator('#submitFeedBtn').click();
    const needFeedResp = await needFeedPromise;
    expect(needFeedResp.status()).toBe(201);
    expect(needFeedResp.request().postDataJSON().foodSafetyAccepted).toBeUndefined();
    const needFoodCard = page.locator('#tabContent article', { hasText: needFoodTitle });
    await expect(needFoodCard).toBeVisible();
    await expect(needFoodCard.locator('[data-action="open-food-safety"]')).toHaveCount(0);

    await guards.assertClean();
    await context.close();
  });
});

test.describe('6) Bariki #182 Frontend Regressions', () => {
  test('Pickup Time From >= To validation & preset sync, 320x568 layout/locks, and mid-session 401 drawer close', async ({
    browser,
    baseURL
  }) => {
    const context = await browser.newContext({ viewport: { width: 320, height: 568 } });
    const page = await context.newPage();
    const guards = await setupBrowserGuards(page);

    const { user: mainUser, token: mainToken } = seedUserWithSession({
      email: 'e2e-bariki-182@example.com',
      name: 'Bariki Tester',
      sub: 'sub_e2e_bariki_182',
      lat: 28.6139,
      lng: 77.209
    });
    ensureUserWellness(db, mainUser.id);
    seedFeedPost(mainUser, {
      type: 'NEED',
      category: 'Water',
      title: 'Bariki Map Pin Check',
      reason: 'Need clean drinking water nearby.',
      lat: 28.6145,
      lng: 77.2095
    });

    const { user: peerUser } = seedUserWithSession({
      email: 'e2e-bariki-peer@example.com',
      name: 'Neighbor Meera',
      sub: 'sub_e2e_bariki_peer',
      lat: 28.614,
      lng: 77.2092
    });
    ensureUserWellness(db, peerUser.id);
    seedCommunityPost(peerUser, {
      category: 'Tips & Tricks (Grow Plants)',
      title: 'Rainwater Barrel Filter',
      text: 'Use fine mesh over the barrel inlet to keep leaves out.'
    });

    await context.addCookies([{ name: 'sahwell_token', value: mainToken, url: baseURL }]);

    let postFeedAttempts = 0;
    page.on('request', (req) => {
      if (req.url().includes('/api/feed') && req.method() === 'POST') {
        postFeedAttempts += 1;
      }
    });

    await page.goto('/');
    await expect(page.locator('#headerSyncBtn')).toBeVisible();
    await assertNoHorizontalOverflow(page, 'Feed 320x568');

    // 1. GIVE HELP Pickup Time rejects From >= To (18:00 -> 09:00 and 12:00 -> 12:00) and manual input clears preset pill
    await page.locator('[data-action="open-create-post"]').click();
    await page.locator('[data-action="set-draft-type"][data-type="GIVE HELP"]').click();
    await page.locator('[data-action="set-draft-category"][data-category="Water"]').click();
    await page.locator('#draftTitleInp').fill('Extra clean water bottles');

    const morningPreset = page.locator('[data-action="set-pickup-preset"][data-from="09:00"][data-to="12:00"]');
    await morningPreset.click();
    await expect(morningPreset).toHaveClass(/bg-emerald-600/);

    await page.locator('#draftPickupFromInp').fill('18:00');
    await page.locator('#draftPickupToInp').fill('09:00');
    await expect(morningPreset).not.toHaveClass(/bg-emerald-600/);
    await expect(page.locator('#draftPickupPreview')).toContainText('Pickup end time must be after start time');

    await page.locator('#submitFeedBtn').click();
    await expect(page.locator('#toastContainer')).toContainText('Pickup end time must be after start time');
    expect(postFeedAttempts).toBe(0);

    await page.locator('#draftPickupFromInp').fill('12:00');
    await page.locator('#draftPickupToInp').fill('12:00');
    await expect(page.locator('#draftPickupPreview')).toContainText('Pickup end time must be after start time');

    await page.locator('#submitFeedBtn').click();
    await expect(page.locator('#toastContainer')).toContainText('Pickup end time must be after start time');
    expect(postFeedAttempts).toBe(0);

    await page.keyboard.press('Escape');
    await expect(page.locator('#modalOverlay')).toBeHidden();

    // 2. At 320x568: Map radar fits inside #appShell with 0 horizontal overflow
    await page.locator('[data-action="set-subtab"][data-subtab="map"]').click();
    const mapRadar = page.locator('#tabContent .aspect-square.rounded-full');
    await expect(mapRadar).toBeVisible();
    const shellBox = await page.locator('#appShell').boundingBox();
    const radarBox = await mapRadar.boundingBox();
    expect(shellBox).not.toBeNull();
    expect(radarBox).not.toBeNull();
    expect(radarBox.width).toBeGreaterThan(200);
    expect(radarBox.x).toBeGreaterThanOrEqual(shellBox.x);
    expect(radarBox.x + radarBox.width).toBeLessThanOrEqual(shellBox.x + shellBox.width + 1);
    await assertNoHorizontalOverflow(page, 'Map radar 320x568');

    // 3. At 320x568: Community Share button stays inside #appShell, and double-clicking Thanks/Repost sends 1 POST each
    await page.locator('[data-action="set-tab"][data-tab="community"]').click();
    const shareBtn = page.locator('[data-action="publish-comm-tip"]');
    await expect(shareBtn).toBeVisible();
    const shareBox = await shareBtn.boundingBox();
    expect(shareBox).not.toBeNull();
    expect(shareBox.x).toBeGreaterThanOrEqual(shellBox.x);
    expect(shareBox.x + shareBox.width).toBeLessThanOrEqual(shellBox.x + shellBox.width + 1);
    await assertNoHorizontalOverflow(page, 'Community 320x568');

    let thanksPostCount = 0;
    let repostPostCount = 0;
    await page.route('**/api/community/*/thanks', async (route) => {
      if (route.request().method() === 'POST') {
        thanksPostCount += 1;
        await new Promise((resolve) => setTimeout(resolve, 150));
      }
      await route.continue();
    });
    await page.route('**/api/community/*/repost', async (route) => {
      if (route.request().method() === 'POST') {
        repostPostCount += 1;
        await new Promise((resolve) => setTimeout(resolve, 150));
      }
      await route.continue();
    });

    const peerCard = page.locator('#tabContent article', { hasText: 'Rainwater Barrel Filter' });
    const thanksBtn = peerCard.locator('[data-action="toggle-comm-thanks"]');
    const repostBtn = peerCard.locator('[data-action="toggle-comm-repost"]');
    await expect(thanksBtn).toContainText('(0)');
    await expect(repostBtn).toContainText('(0)');

    const thanksRespPromise = page.waitForResponse(
      (res) => res.url().includes('/thanks') && res.request().method() === 'POST'
    );
    await thanksBtn.dblclick();
    expect((await thanksRespPromise).status()).toBe(200);
    await expect(thanksBtn).toContainText('(1)');
    expect(thanksPostCount).toBe(1);

    const repostRespPromise = page.waitForResponse(
      (res) => res.url().includes('/repost') && res.request().method() === 'POST'
    );
    await repostBtn.dblclick();
    expect((await repostRespPromise).status()).toBe(200);
    await expect(repostBtn).toContainText('(1)');
    expect(repostPostCount).toBe(1);

    // 4. Mid-session 401 triggered from Menu Drawer closes Drawer cleanly over Login screen
    await page.locator('[data-action="open-drawer"]').click();
    await expect(page.locator('#menuDrawer')).toHaveAttribute('aria-hidden', 'false');
    await expect(page.locator('#drawerNotifToggleBtn')).toBeVisible();

    db.prepare('DELETE FROM sessions WHERE user_id = ?').run(mainUser.id);

    const mid401Promise = page.waitForResponse(
      (res) => res.url().includes('/api/profile') && res.request().method() === 'PATCH'
    );
    await page.locator('#drawerNotifToggleBtn').click();
    expect((await mid401Promise).status()).toBe(401);

    await expect(page.getByText('Welcome to your 10 km circle')).toBeVisible();
    await expect(page.locator('#menuDrawer')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('#drawerOverlay')).toBeHidden();

    await guards.assertClean({ allowExpected401ConsoleError: true });
    await context.close();
  });
});
