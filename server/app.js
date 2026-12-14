const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const express = require('express');
const { initDatabase, ensureUserWellness } = require('./db');
const {
  COOKIE_NAME,
  SESSION_TTL_MS,
  extractToken,
  createSession,
  deleteSession,
  resolveSessionUser,
  verifyGoogleCredential,
  findOrCreateUser,
  requireAuth
} = require('./auth');
const {
  normalizeCoords,
  resolveViewerCoords,
  serializeUser,
  getBlockedNames,
  getFeedPostsForUser,
  getCommunityPostsForUser,
  getWellnessForUser,
  getActivityLogForUser,
  buildBootstrapPayload
} = require('./serializers');

const ALLOWED_CATEGORIES = new Set([
  'Food',
  'Water',
  'Health',
  'Tools',
  'Ride',
  'Education',
  'Lift',
  'Others'
]);

const ALLOWED_UPLOAD_MIMES = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'audio/webm': 'webm',
  'audio/ogg': 'ogg',
  'audio/mp4': 'm4a',
  'audio/mpeg': 'mp3'
};

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function safeString(val) {
  if (typeof val === 'string') return val;
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  return '';
}

function safeFiniteNumber(val) {
  if (typeof val === 'number') {
    return Number.isFinite(val) ? val : null;
  }
  if (typeof val === 'string') {
    if (val.trim() === '') return null;
    const num = Number(val);
    return Number.isFinite(num) ? num : null;
  }
  return null;
}

function plainBody(req) {
  const body = req && req.body;
  return body && typeof body === 'object' && !Array.isArray(body) ? body : {};
}

function countWords(str) {
  const trimmed = safeString(str).trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function clampScore(val, fallback = 0) {
  const num = safeFiniteNumber(val);
  if (num === null) return fallback;
  return Math.max(0, Math.min(100, Math.round(num)));
}

function sanitizeImageUrl(rawUrl) {
  if (rawUrl === undefined || rawUrl === null || rawUrl === '') return { ok: true, url: '' };
  if (typeof rawUrl !== 'string' || rawUrl.length > 1000) {
    return { ok: false, error: 'Image URL is too long or invalid.' };
  }
  const trimmed = rawUrl.trim();
  if (!trimmed) return { ok: true, url: '' };
  if (/^\/uploads\/[a-zA-Z0-9._-]+$/.test(trimmed)) {
    return { ok: true, url: trimmed };
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return { ok: true, url: trimmed };
    }
  } catch {}
  return { ok: false, error: 'Image URL must use http(s) or /uploads/.' };
}

function getQueryViewerCoords(req, userRow) {
  const queryCoords = normalizeCoords(req.query && req.query.lat, req.query && req.query.lng);
  return resolveViewerCoords(queryCoords, userRow);
}

function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

function runInTransaction(db, fn) {
  db.exec('BEGIN IMMEDIATE;');
  try {
    const result = fn();
    db.exec('COMMIT;');
    return result;
  } catch (err) {
    try {
      db.exec('ROLLBACK;');
    } catch {}
    throw err;
  }
}

function createApp(options = {}) {
  const db = options.db || initDatabase(options.dbPath);
  const uploadsDir = options.uploadsDir || process.env.UPLOADS_DIR || path.join(__dirname, '..', 'uploads');
  const publicDir = options.publicDir || path.join(__dirname, '..', 'public');

  try {
    fs.mkdirSync(uploadsDir, { recursive: true });
  } catch (err) {
    console.error('[Uploads] Failed to ensure uploads directory:', err.code || err.message, err);
  }

  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '6mb' }));

  // Ensure PWA service worker is never aggressively cached
  app.get('/sw.js', (req, res, next) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    next();
  });

  // Serve uploaded media and static frontend
  app.use('/uploads', express.static(uploadsDir, { maxAge: '1d' }));
  app.use(express.static(publicDir));

  // Health check
  app.get('/api/health', (req, res) => {
    try {
      const row = db.prepare('SELECT 1 AS ok').get();
      if (!row || row.ok !== 1) {
        return res.status(503).json({ ok: false, error: 'Database check failed', timestamp: Date.now() });
      }
      return res.json({ ok: true, db: 'ok', timestamp: Date.now() });
    } catch {
      return res.status(503).json({ ok: false, error: 'Database unavailable', timestamp: Date.now() });
    }
  });

  // Auth configuration (tells frontend whether real Google OAuth is active)
  app.get('/api/auth/config', (req, res) => {
    const clientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
    res.json({
      googleClientId: clientId || null,
      configured: Boolean(clientId)
    });
  });

  // Boot session probe (returns 200 authenticated:false instead of 401 when unauthenticated)
  app.get('/api/auth/session', (req, res) => {
    const token = extractToken(req);
    const user = resolveSessionUser(db, token);
    if (!user) {
      return res.json({ authenticated: false });
    }
    const queryCoords = normalizeCoords(req.query && req.query.lat, req.query && req.query.lng);
    return res.json({
      authenticated: true,
      ...buildBootstrapPayload(db, user, queryCoords)
    });
  });

  // Google Sign-In (requires GOOGLE_CLIENT_ID and verified Google ID token)
  app.post(
    '/api/auth/google',
    asyncHandler(async (req, res, next) => {
      const configuredClientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
      if (!configuredClientId) {
        return res.status(503).json({ error: 'Google OAuth is not configured on the server.' });
      }

      const { idToken } = plainBody(req);
      if (typeof idToken !== 'string' || !idToken.trim()) {
        return res.status(401).json({ error: 'Google ID token is required.' });
      }

      let profile;
      try {
        profile = await verifyGoogleCredential(idToken.trim());
      } catch (err) {
        const status = safeFiniteNumber(err && err.statusCode) || 401;
        if (status >= 500) {
          console.error('[API Error]', req.method, req.originalUrl, err);
        }
        return res.status(status).json({ error: err.message || 'Google authentication failed' });
      }

      try {
        const { user, token } = runInTransaction(db, () => {
          const u = findOrCreateUser(db, profile);
          const session = createSession(db, u.id);
          db.prepare('INSERT INTO activity_logs (user_id, type, text, created_at) VALUES (?, ?, ?, ?)').run(
            u.id,
            'auth',
            'Signed in with Google',
            Date.now()
          );
          return { user: u, token: session.token };
        });

        const isHttps = Boolean(req.secure || req.headers['x-forwarded-proto'] === 'https');
        res.cookie(COOKIE_NAME, token, {
          httpOnly: true,
          sameSite: 'lax',
          secure: isHttps,
          maxAge: SESSION_TTL_MS,
          path: '/'
        });

        return res.json({
          token,
          ...buildBootstrapPayload(db, user)
        });
      } catch (dbErr) {
        return next(dbErr);
      }
    })
  );

  // Logout
  app.post('/api/auth/logout', (req, res) => {
    const token = extractToken(req);
    if (token) {
      deleteSession(db, token);
    }
    const isHttps = Boolean(req.secure || req.headers['x-forwarded-proto'] === 'https');
    res.clearCookie(COOKIE_NAME, { path: '/', secure: isHttps, sameSite: 'lax' });
    res.json({ ok: true });
  });

  const auth = requireAuth(db);

  // Full bootstrap state for authenticated user
  app.get('/api/bootstrap', auth, (req, res) => {
    const queryCoords = normalizeCoords(req.query && req.query.lat, req.query && req.query.lng);
    res.json(buildBootstrapPayload(db, req.user, queryCoords));
  });

  // Update profile & app preferences
  app.patch('/api/profile', auth, (req, res) => {
    const body = plainBody(req);
    const updates = [];
    const params = [];

    if (typeof body.name === 'string') {
      const cleanName = body.name.trim();
      if (!cleanName || cleanName.length > 60) {
        return res.status(400).json({ error: 'Name must be 1-60 characters.' });
      }
      updates.push('name = ?');
      params.push(cleanName);
    }
    if (typeof body.location === 'string') {
      updates.push('location = ?');
      params.push(body.location.trim().slice(0, 80));
    }
    if (typeof body.bio === 'string') {
      updates.push('bio = ?');
      params.push(body.bio.trim().slice(0, 200));
    }
    if (Object.prototype.hasOwnProperty.call(body, 'lat') || Object.prototype.hasOwnProperty.call(body, 'lng')) {
      if (body.lat === null && body.lng === null) {
        updates.push('lat = NULL', 'lng = NULL');
      } else {
        const coords = normalizeCoords(body.lat, body.lng);
        if (!coords) {
          return res.status(400).json({ error: 'Valid latitude (-90..90) and longitude (-180..180) are required.' });
        }
        updates.push('lat = ?', 'lng = ?');
        params.push(coords.lat, coords.lng);
      }
    }
    if (body.theme === 'light' || body.theme === 'dark') {
      updates.push('theme = ?');
      params.push(body.theme);
    }
    if (['en', 'hi', 'pa'].includes(body.language)) {
      updates.push('language = ?');
      params.push(body.language);
    }
    if (body.radiusKm !== undefined) {
      const parsedRadius = safeFiniteNumber(body.radiusKm);
      const r = Math.max(1, Math.min(10, Math.round(parsedRadius || 10)));
      updates.push('radius_km = ?');
      params.push(r);
    }
    if (typeof body.locationPrivacy === 'boolean') {
      updates.push('location_privacy = ?');
      params.push(body.locationPrivacy ? 1 : 0);
    }
    if (typeof body.notificationsEnabled === 'boolean') {
      updates.push('notifications_enabled = ?');
      params.push(body.notificationsEnabled ? 1 : 0);
    }
    if (typeof body.fullWidthDesktop === 'boolean') {
      updates.push('full_width_desktop = ?');
      params.push(body.fullWidthDesktop ? 1 : 0);
    }

    const updated = runInTransaction(db, () => {
      if (updates.length > 0) {
        params.push(req.user.id);
        db.prepare(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`).run(...params);
      }

      const nextUser = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
      if (!nextUser) {
        return null;
      }
      if (typeof body.name === 'string' && nextUser.name !== req.user.name) {
        db.prepare('UPDATE feed_posts SET author_name = ? WHERE user_id = ?').run(nextUser.name, req.user.id);
        db.prepare('UPDATE feed_replies SET author_name = ? WHERE user_id = ?').run(nextUser.name, req.user.id);
        db.prepare('UPDATE community_posts SET author_name = ? WHERE user_id = ?').run(nextUser.name, req.user.id);
        db.prepare('UPDATE community_comments SET author_name = ? WHERE user_id = ?').run(nextUser.name, req.user.id);
        db.prepare(
          `DELETE FROM blocked_users
           WHERE blocked_user_id = ?
             AND blocked_name != ?
             AND EXISTS (
               SELECT 1 FROM blocked_users existing
               WHERE existing.user_id = blocked_users.user_id
                 AND existing.blocked_name = ?
             )`
        ).run(req.user.id, nextUser.name, nextUser.name);
        db.prepare('UPDATE blocked_users SET blocked_name = ? WHERE blocked_user_id = ?').run(nextUser.name, req.user.id);
      }
      return nextUser;
    });

    if (!updated) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    const viewerCoords = getQueryViewerCoords(req, updated);
    res.json({
      user: serializeUser(updated),
      feedPosts: getFeedPostsForUser(db, updated.id, updated.radius_km, viewerCoords),
      communityPosts: getCommunityPostsForUser(db, updated.id)
    });
  });

  // Media upload (images & voice audio) via base64 data URL
  app.post(
    '/api/uploads',
    auth,
    asyncHandler(async (req, res) => {
      const { dataUrl } = plainBody(req);
      if (typeof dataUrl !== 'string') {
        return res.status(400).json({ error: 'Missing media dataUrl.' });
      }
      const match = dataUrl.match(/^data:([a-zA-Z0-9/+.-]+)(?:;[^;,]+)*;base64,(.+)$/);
      if (!match) {
        return res.status(400).json({ error: 'Invalid base64 data URL format.' });
      }
      const mime = match[1].toLowerCase();
      const ext = ALLOWED_UPLOAD_MIMES[mime];
      if (!ext) {
        return res.status(400).json({ error: `Unsupported media type: ${mime}` });
      }
      const buffer = Buffer.from(match[2], 'base64');
      if (buffer.length === 0 || buffer.length > 4 * 1024 * 1024) {
        return res.status(400).json({ error: 'File must be between 1 byte and 4 MB.' });
      }

      const filename = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
      try {
        await fs.promises.mkdir(uploadsDir, { recursive: true });
        await fs.promises.writeFile(path.join(uploadsDir, filename), buffer);
      } catch (err) {
        const code = err && err.code;
        console.error('[Upload Error]', code || 'UNKNOWN', err);
        if (code === 'ENOSPC' || code === 'EDQUOT') {
          return res.status(507).json({ error: 'Insufficient storage space for media upload.' });
        }
        return res.status(500).json({ error: 'Failed to save uploaded media.' });
      }
      return res.status(201).json({ url: `/uploads/${filename}` });
    })
  );

  // Nearby Feed: List
  app.get('/api/feed', auth, (req, res) => {
    const rawRadius = req.query && req.query.radiusKm;
    const parsedRadius = safeFiniteNumber(rawRadius);
    const fallbackRadius = Number(req.user.radius_km || 10);
    const effectiveRadius = parsedRadius !== null && parsedRadius > 0 ? parsedRadius : fallbackRadius;
    const radius = Math.max(1, Math.min(10, effectiveRadius));
    const viewerCoords = getQueryViewerCoords(req, req.user);
    res.json({
      feedPosts: getFeedPostsForUser(db, req.user.id, radius, viewerCoords)
    });
  });

  // Nearby Feed: Create (24h expiry + max 30 words reason + optional real GPS lat/lng)
  app.post('/api/feed', auth, (req, res) => {
    const { type, category, title, reason, image, lat, lng } = plainBody(req);
    const cleanType = type === 'GIVE HELP' ? 'GIVE HELP' : type === 'NEED' ? 'NEED' : '';
    if (!cleanType) {
      return res.status(400).json({ error: 'Post type must be NEED or GIVE HELP.' });
    }
    const cleanCat = ALLOWED_CATEGORIES.has(category) ? category : 'Others';
    const cleanTitle = safeString(title).trim();
    const cleanReason = safeString(reason).trim();

    if (!cleanTitle || cleanTitle.length > 120) {
      return res.status(400).json({ error: 'Title is required (max 120 characters).' });
    }
    if (!cleanReason) {
      return res.status(400).json({ error: 'Reason is required.' });
    }
    if (countWords(cleanReason) > 30) {
      return res.status(400).json({ error: 'Reason cannot exceed 30 words.' });
    }

    const imgCheck = sanitizeImageUrl(image);
    if (!imgCheck.ok) {
      return res.status(400).json({ error: imgCheck.error });
    }
    const cleanImage = imgCheck.url;
    const postCoords = normalizeCoords(lat, lng);
    const now = Date.now();
    const expiresAt = now + 24 * 3600 * 1000;
    const id = 'p_' + crypto.randomUUID().slice(0, 10);

    db.prepare(`
      INSERT INTO feed_posts (
        id, user_id, type, category, title, reason, author_name, lat, lng, distance_km, map_x, map_y, image_url, created_at, expires_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, NULL, NULL, ?, ?, ?)
    `).run(
      id,
      req.user.id,
      cleanType,
      cleanCat,
      cleanTitle,
      cleanReason,
      req.user.name,
      postCoords ? postCoords.lat : null,
      postCoords ? postCoords.lng : null,
      cleanImage,
      now,
      expiresAt
    );

    db.prepare('INSERT INTO activity_logs (user_id, type, text, created_at) VALUES (?, ?, ?, ?)').run(
      req.user.id,
      'post',
      `Posted "${cleanTitle}"`,
      now
    );

    const viewerCoords = getQueryViewerCoords(req, req.user);
    res.status(201).json({
      feedPosts: getFeedPostsForUser(db, req.user.id, req.user.radius_km, viewerCoords),
      activityLog: getActivityLogForUser(db, req.user.id)
    });
  });

  // Nearby Feed: Delete / Resolve own post
  app.delete('/api/feed/:id', auth, (req, res) => {
    const post = db.prepare('SELECT * FROM feed_posts WHERE id = ?').get(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found.' });
    }
    if (post.user_id !== req.user.id) {
      return res.status(403).json({ error: 'You can only remove your own posts.' });
    }

    db.prepare('DELETE FROM feed_posts WHERE id = ?').run(post.id);
    db.prepare('INSERT INTO activity_logs (user_id, type, text, created_at) VALUES (?, ?, ?, ?)').run(
      req.user.id,
      'post',
      `Resolved & closed "${post.title}"`,
      Date.now()
    );

    const viewerCoords = getQueryViewerCoords(req, req.user);
    res.json({
      ok: true,
      feedPosts: getFeedPostsForUser(db, req.user.id, req.user.radius_km, viewerCoords),
      activityLog: getActivityLogForUser(db, req.user.id)
    });
  });

  // Nearby Feed: Add reply (text or real uploaded voice note)
  app.post('/api/feed/:id/replies', auth, (req, res) => {
    const post = db.prepare('SELECT * FROM feed_posts WHERE id = ?').get(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found.' });
    }
    if (post.expires_at <= Date.now()) {
      return res.status(410).json({ error: 'This post has expired after 24 hours.' });
    }

    const { text, isVoice, audioUrl, durationSec } = plainBody(req);
    const cleanText = safeString(text).trim();
    const trimmedAudio = typeof audioUrl === 'string' ? audioUrl.trim() : '';
    const hasValidAudio = /^\/uploads\/[a-zA-Z0-9._-]+$/.test(trimmedAudio);

    if (isVoice && !hasValidAudio) {
      return res.status(400).json({ error: 'A valid uploaded audioUrl (/uploads/...) is required for voice replies.' });
    }

    const cleanAudio = hasValidAudio ? trimmedAudio : '';
    if (!cleanText && !cleanAudio) {
      return res.status(400).json({ error: 'Reply text or audio is required.' });
    }

    const now = Date.now();
    const replyId = 'r_' + crypto.randomUUID().slice(0, 10);
    const parsedDuration = safeFiniteNumber(durationSec);
    const dur = Math.max(0, Math.min(300, Math.round(parsedDuration || 0)));

    db.prepare(`
      INSERT INTO feed_replies (id, post_id, user_id, author_name, text, is_voice, audio_url, duration_sec, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      replyId,
      post.id,
      req.user.id,
      req.user.name,
      cleanText || `Voice note (0:${String(dur).padStart(2, '0')})`,
      isVoice ? 1 : 0,
      cleanAudio,
      dur,
      now
    );

    db.prepare('INSERT INTO activity_logs (user_id, type, text, created_at) VALUES (?, ?, ?, ?)').run(
      req.user.id,
      'help',
      `${isVoice ? 'Sent voice help on' : 'Replied to'} "${post.title}"`,
      now
    );

    const viewerCoords = getQueryViewerCoords(req, req.user);
    res.status(201).json({
      feedPosts: getFeedPostsForUser(db, req.user.id, req.user.radius_km, viewerCoords),
      activityLog: getActivityLogForUser(db, req.user.id)
    });
  });

  // Community: List
  app.get('/api/community', auth, (req, res) => {
    res.json({
      communityPosts: getCommunityPostsForUser(db, req.user.id)
    });
  });

  // Community: Create tip / experience
  app.post('/api/community', auth, (req, res) => {
    const { title, text, category, image } = plainBody(req);
    const cleanTitle = safeString(title).trim();
    const cleanText = safeString(text).trim();
    const cleanCat =
      category === 'Knowledge & Experience' ? 'Knowledge & Experience' : 'Tips & Tricks (Grow Plants)';

    if (!cleanTitle || !cleanText) {
      return res.status(400).json({ error: 'Both title and experience text are required.' });
    }

    const imgCheck = sanitizeImageUrl(image);
    if (!imgCheck.ok) {
      return res.status(400).json({ error: imgCheck.error });
    }
    const now = Date.now();
    const id = 'c_' + crypto.randomUUID().slice(0, 10);
    const cleanImage = imgCheck.url;

    db.prepare(`
      INSERT INTO community_posts (id, user_id, author_name, avatar_color, category, title, text, image_url, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      req.user.id,
      req.user.name,
      req.user.avatar_color || 'bg-emerald-600',
      cleanCat,
      cleanTitle.slice(0, 140),
      cleanText.slice(0, 1500),
      cleanImage,
      now
    );

    db.prepare('INSERT INTO activity_logs (user_id, type, text, created_at) VALUES (?, ?, ?, ?)').run(
      req.user.id,
      'community',
      `Shared community post "${cleanTitle.slice(0, 60)}"`,
      now
    );

    res.status(201).json({
      communityPosts: getCommunityPostsForUser(db, req.user.id),
      activityLog: getActivityLogForUser(db, req.user.id)
    });
  });

  // Community: Delete own post
  app.delete('/api/community/:id', auth, (req, res) => {
    const post = db.prepare('SELECT * FROM community_posts WHERE id = ?').get(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Community post not found.' });
    }
    if (post.user_id !== req.user.id) {
      return res.status(403).json({ error: 'You can only delete your own community posts.' });
    }

    db.prepare('DELETE FROM community_posts WHERE id = ?').run(post.id);
    db.prepare('INSERT INTO activity_logs (user_id, type, text, created_at) VALUES (?, ?, ?, ?)').run(
      req.user.id,
      'community',
      `Deleted community post "${post.title.slice(0, 60)}"`,
      Date.now()
    );

    res.json({
      ok: true,
      communityPosts: getCommunityPostsForUser(db, req.user.id),
      activityLog: getActivityLogForUser(db, req.user.id)
    });
  });

  // Community: Toggle Thanks
  app.post('/api/community/:id/thanks', auth, (req, res) => {
    const post = db.prepare('SELECT id FROM community_posts WHERE id = ?').get(req.params.id);
    if (!post) return res.status(404).json({ error: 'Community post not found.' });

    runInTransaction(db, () => {
      const existing = db
        .prepare('SELECT 1 FROM community_thanks WHERE post_id = ? AND user_id = ?')
        .get(post.id, req.user.id);

      if (existing) {
        db.prepare('DELETE FROM community_thanks WHERE post_id = ? AND user_id = ?').run(post.id, req.user.id);
      } else {
        db.prepare('INSERT OR IGNORE INTO community_thanks (post_id, user_id, created_at) VALUES (?, ?, ?)').run(
          post.id,
          req.user.id,
          Date.now()
        );
      }
    });

    res.json({
      communityPosts: getCommunityPostsForUser(db, req.user.id)
    });
  });

  // Community: Toggle Repost
  app.post('/api/community/:id/repost', auth, (req, res) => {
    const post = db.prepare('SELECT id FROM community_posts WHERE id = ?').get(req.params.id);
    if (!post) return res.status(404).json({ error: 'Community post not found.' });

    runInTransaction(db, () => {
      const existing = db
        .prepare('SELECT 1 FROM community_reposts WHERE post_id = ? AND user_id = ?')
        .get(post.id, req.user.id);

      if (existing) {
        db.prepare('DELETE FROM community_reposts WHERE post_id = ? AND user_id = ?').run(post.id, req.user.id);
      } else {
        db.prepare('INSERT OR IGNORE INTO community_reposts (post_id, user_id, created_at) VALUES (?, ?, ?)').run(
          post.id,
          req.user.id,
          Date.now()
        );
      }
    });

    res.json({
      communityPosts: getCommunityPostsForUser(db, req.user.id)
    });
  });

  // Community: Add comment
  app.post('/api/community/:id/comments', auth, (req, res) => {
    const post = db.prepare('SELECT id FROM community_posts WHERE id = ?').get(req.params.id);
    if (!post) return res.status(404).json({ error: 'Community post not found.' });

    const text = safeString(plainBody(req).text).trim();
    if (!text) return res.status(400).json({ error: 'Comment text is required.' });

    const id = 'cc_' + crypto.randomUUID().slice(0, 10);
    db.prepare(`
      INSERT INTO community_comments (id, post_id, user_id, author_name, text, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(id, post.id, req.user.id, req.user.name, text.slice(0, 500), Date.now());

    res.status(201).json({
      communityPosts: getCommunityPostsForUser(db, req.user.id)
    });
  });

  // Report & block post author
  app.post('/api/community/:id/report', auth, (req, res) => {
    const post = db.prepare('SELECT user_id, author_name FROM community_posts WHERE id = ?').get(req.params.id);
    if (!post) return res.status(404).json({ error: 'Community post not found.' });
    if (post.user_id === req.user.id || post.author_name === req.user.name) {
      return res.status(400).json({ error: 'Cannot block yourself.' });
    }

    db.prepare(
      'INSERT OR IGNORE INTO blocked_users (user_id, blocked_name, blocked_user_id, reason, created_at) VALUES (?, ?, ?, ?, ?)'
    ).run(
      req.user.id,
      post.author_name,
      post.user_id || '',
      'Reported community post',
      Date.now()
    );

    const viewerCoords = getQueryViewerCoords(req, req.user);
    res.json({
      blockedUsers: getBlockedNames(db, req.user.id),
      communityPosts: getCommunityPostsForUser(db, req.user.id),
      feedPosts: getFeedPostsForUser(db, req.user.id, req.user.radius_km, viewerCoords)
    });
  });

  // Wellness: Save Daily Check-in
  app.put('/api/wellness/checkin', auth, (req, res) => {
    const body = plainBody(req);
    const overall = runInTransaction(db, () => {
      ensureUserWellness(db, req.user.id);
      const cur = db.prepare('SELECT * FROM health_pillars WHERE user_id = ?').get(req.user.id);
      const next = {
        nothingness: clampScore(body.nothingness, cur ? cur.nothingness : 0),
        pureness: clampScore(body.pureness, cur ? cur.pureness : 0),
        gratitude: clampScore(body.gratitude, cur ? cur.gratitude : 0),
        balanceEnergy: clampScore(body.balanceEnergy, cur ? cur.balance_energy : 0),
        kindness: clampScore(body.kindness, cur ? cur.kindness : 0),
        physicalActivity: clampScore(body.physicalActivity, cur ? cur.physical_activity : 0)
      };

      const avg = Math.round(
        (next.nothingness +
          next.pureness +
          next.gratitude +
          next.balanceEnergy +
          next.kindness +
          next.physicalActivity) /
          6
      );
      const now = Date.now();

      db.prepare(`
        UPDATE health_pillars
        SET nothingness = ?, pureness = ?, gratitude = ?, balance_energy = ?, kindness = ?, physical_activity = ?, updated_at = ?
        WHERE user_id = ?
      `).run(
        next.nothingness,
        next.pureness,
        next.gratitude,
        next.balanceEnergy,
        next.kindness,
        next.physicalActivity,
        now,
        req.user.id
      );

      const nowDate = new Date(now);
      const weekLabel = WEEKDAYS[nowDate.getDay()];
      const monthLabel = `W${Math.min(4, Math.floor((nowDate.getDate() - 1) / 7) + 1)}`;
      const yearLabel = `Q${Math.floor(nowDate.getMonth() / 3) + 1}`;

      const periodTargets = [
        { period: 'Weekly', label: weekLabel },
        { period: 'Monthly', label: monthLabel },
        { period: 'Yearly', label: yearLabel }
      ];

      for (const { period, label } of periodTargets) {
        const existing = db
          .prepare('SELECT id FROM health_history WHERE user_id = ? AND period = ? AND label = ? ORDER BY sort_order DESC LIMIT 1')
          .get(req.user.id, period, label);
        if (existing) {
          db.prepare('UPDATE health_history SET score = ?, updated_at = ? WHERE id = ?').run(avg, now, existing.id);
        } else {
          const maxRow = db
            .prepare('SELECT COALESCE(MAX(sort_order), -1) AS max_order FROM health_history WHERE user_id = ? AND period = ?')
            .get(req.user.id, period);
          const nextOrder = Number(maxRow.max_order) + 1;
          db.prepare(
            'INSERT INTO health_history (user_id, period, label, score, sort_order, updated_at) VALUES (?, ?, ?, ?, ?, ?)'
          ).run(req.user.id, period, label, avg, nextOrder, now);
        }
      }

      db.prepare('INSERT INTO activity_logs (user_id, type, text, created_at) VALUES (?, ?, ?, ?)').run(
        req.user.id,
        'health',
        `Synced Daily Wellness Check-in (${avg}%)`,
        now
      );

      return avg;
    });

    res.json({
      overallScore: overall,
      health: getWellnessForUser(db, req.user.id),
      activityLog: getActivityLogForUser(db, req.user.id)
    });
  });

  // Wellness: Update Chart Period
  app.patch('/api/wellness/period', auth, (req, res) => {
    const period = plainBody(req).period;
    if (!['Weekly', 'Monthly', 'Yearly'].includes(period)) {
      return res.status(400).json({ error: 'Invalid period.' });
    }
    ensureUserWellness(db, req.user.id);
    db.prepare('UPDATE health_pillars SET chart_period = ?, updated_at = ? WHERE user_id = ?').run(
      period,
      Date.now(),
      req.user.id
    );
    res.json({ health: getWellnessForUser(db, req.user.id) });
  });

  // Block / Unblock user
  app.post('/api/blocks', auth, (req, res) => {
    const name = safeString(plainBody(req).name).trim();
    if (!name || name === req.user.name) {
      return res.status(400).json({ error: 'Invalid user name to block.' });
    }
    const targetUser = db.prepare('SELECT id FROM users WHERE name = ?').get(name);
    if (targetUser && targetUser.id === req.user.id) {
      return res.status(400).json({ error: 'Invalid user name to block.' });
    }
    db.prepare(
      'INSERT OR IGNORE INTO blocked_users (user_id, blocked_name, blocked_user_id, reason, created_at) VALUES (?, ?, ?, ?, ?)'
    ).run(
      req.user.id,
      name,
      targetUser ? targetUser.id : '',
      'Blocked by user',
      Date.now()
    );
    const viewerCoords = getQueryViewerCoords(req, req.user);
    res.json({
      blockedUsers: getBlockedNames(db, req.user.id),
      feedPosts: getFeedPostsForUser(db, req.user.id, req.user.radius_km, viewerCoords),
      communityPosts: getCommunityPostsForUser(db, req.user.id)
    });
  });

  app.delete('/api/blocks/:name', auth, (req, res) => {
    const name = req.params.name;
    db.prepare('DELETE FROM blocked_users WHERE user_id = ? AND blocked_name = ?').run(req.user.id, name);
    const viewerCoords = getQueryViewerCoords(req, req.user);
    res.json({
      blockedUsers: getBlockedNames(db, req.user.id),
      feedPosts: getFeedPostsForUser(db, req.user.id, req.user.radius_km, viewerCoords),
      communityPosts: getCommunityPostsForUser(db, req.user.id)
    });
  });

  // SPA fallback for non-API routes
  app.use((req, res, next) => {
    if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) {
      return res.status(404).json({ error: 'Endpoint not found' });
    }
    const indexPath = path.join(publicDir, 'index.html');
    if (fs.existsSync(indexPath)) {
      return res.sendFile(indexPath);
    }
    next();
  });

  // Express JSON & payload error handler
  app.use((err, req, res, next) => {
    if (!err) return next();
    if (err.type === 'entity.too.large' || err.status === 413 || err.statusCode === 413) {
      return res.status(413).json({ error: 'Request payload is too large.' });
    }
    if (
      err.type === 'entity.parse.failed' ||
      (err instanceof SyntaxError && (err.status === 400 || err.statusCode === 400))
    ) {
      return res.status(400).json({ error: 'Malformed JSON request body.' });
    }
    const rawStatus = Number(err.status || err.statusCode) || 500;
    const status = rawStatus >= 400 && rawStatus < 600 ? rawStatus : 500;
    if (status >= 500) {
      console.error('[API Error]', req.method, req.originalUrl, err);
    }
    return res.status(status).json({
      error: status >= 500 ? 'Internal server error' : err.message || 'Request failed'
    });
  });

  return { app, db };
}

module.exports = {
  createApp
};
