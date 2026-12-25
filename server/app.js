const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const express = require('express');
const { initDatabase, ensureUserWellness } = require('./db');
const {
  COOKIE_NAME,
  SESSION_TTL_MS,
  parseCookies,
  extractToken,
  getSessionSecret,
  createSession,
  deleteSession,
  deleteUserSessions,
  resolveSessionUser,
  verifyGoogleCredential,
  findOrCreateUser,
  requireAuth
} = require('./auth');
const {
  normalizeCoords,
  snapCoordsToGrid,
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

const ALLOWED_COMMUNITY_CATEGORIES = new Set([
  'Tips & Tricks (Grow Plants)',
  'Knowledge & Experience'
]);

const ALLOWED_AUDIO_EXTENSIONS = new Set(['webm', 'ogg', 'm4a', 'mp3']);
const ALLOWED_IMAGE_EXTENSIONS = new Set(['png', 'jpg', 'webp', 'gif']);
const UPLOAD_ORPHAN_MAX_AGE_MS = 2 * 60 * 60 * 1000;
const MAX_USER_UPLOAD_BYTES = 40 * 1024 * 1024;
const ALLOWED_REPORT_STATUSES = new Set(['reviewed', 'dismissed', 'actioned']);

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

const FALLBACK_PRIVACY_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sahwell Privacy Policy</title>
</head>
<body style="font-family: system-ui, sans-serif; max-width: 720px; margin: 2rem auto; padding: 0 1rem; line-height: 1.6; color: #0f172a;">
  <h1>Sahwell Privacy Policy</h1>
  <p>Sahwell collects only the minimum information required to provide local mutual aid, community sharing, and personal wellness tracking.</p>
  <ul>
    <li><strong>Account Information:</strong> Google Sign-In email, display name, and Google subject identifier for authentication.</li>
    <li><strong>Location Privacy:</strong> Nearby coordinates are snapped to an approximate ~0.3 km grid to prevent exact pinpointing, and Ghost Mode disables post and profile coordinates.</li>
    <li><strong>User Controls &amp; Deletion:</strong> You can delete your account and all associated posts, comments, replies, wellness history, and uploaded media at any time using Account Deletion in Settings.</li>
  </ul>
</body>
</html>`;

const FALLBACK_TERMS_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sahwell Terms of Service</title>
</head>
<body style="font-family: system-ui, sans-serif; max-width: 720px; margin: 2rem auto; padding: 0 1rem; line-height: 1.6; color: #0f172a;">
  <h1>Sahwell Terms of Service</h1>
  <p>By using Sahwell, you agree to participate respectfully in hyper-local mutual aid, community wisdom sharing, and personal wellness tracking.</p>
  <ul>
    <li><strong>Eligibility &amp; Community Rules:</strong> Sahwell is for adults (18+). Members must post accurate, lawful content and may report or block abusive activity.</li>
    <li><strong>Food Safety Rules:</strong> Contributors offering food must follow in-app food safety standards, allergen transparency, and safe storage rules. Sahwell does not inspect or guarantee shared items.</li>
    <li><strong>Non-Medical Wellness Disclaimer:</strong> Wellness levels and streaks are for general personal fitness and relaxation only and do not constitute medical advice.</li>
  </ul>
</body>
</html>`;

const FALLBACK_CHILD_SAFETY_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sahwell Child Safety Standards</title>
</head>
<body style="font-family: system-ui, sans-serif; max-width: 720px; margin: 2rem auto; padding: 0 1rem; line-height: 1.6; color: #0f172a;">
  <h1>Sahwell Child Safety Standards</h1>
  <p>Sahwell maintains zero tolerance for Child Sexual Abuse and Exploitation (CSAE) and Child Sexual Abuse Material (CSAM) across its platform (com.sahwell.app).</p>
  <ul>
    <li><strong>Age &amp; Conduct:</strong> Sahwell is strictly for adults (18+). Any CSAE, CSAM, grooming, or child endangerment results in immediate content removal and account termination.</li>
    <li><strong>In-App Reporting:</strong> Users can report posts and block abusive accounts directly inside Nearby Feed and Community.</li>
    <li><strong>Authority Reporting &amp; Contact:</strong> Confirmed CSAM is reported to relevant national/regional authorities. Child safety inquiries: deepraj786poot@gmail.com.</li>
  </ul>
</body>
</html>`;

function safeString(val) {
  return typeof val === 'string' ? val : '';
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

function checkUploadOwnership(db, filename, userId) {
  if (!db || !userId) return { ok: true };
  const row = db.prepare('SELECT owner_id FROM uploads WHERE filename = ?').get(filename);
  if (row && row.owner_id !== userId) {
    return { ok: false, status: 403, error: "You cannot attach another user's uploaded media." };
  }
  return { ok: true };
}

function checkAdminAuth(req) {
  const configuredKey = safeString(process.env.ADMIN_API_KEY).trim();
  if (!configuredKey) {
    return { ok: false, status: 404, error: 'Endpoint not found' };
  }
  const authHeader = safeString(req.headers.authorization);
  if (!authHeader.startsWith('Bearer ')) {
    return { ok: false, status: 401, error: 'Admin authentication required.' };
  }
  const provided = authHeader.slice(7).trim();
  const expectedBuf = Buffer.from(configuredKey, 'utf8');
  const providedBuf = Buffer.from(provided, 'utf8');
  if (expectedBuf.length !== providedBuf.length || !crypto.timingSafeEqual(expectedBuf, providedBuf)) {
    return { ok: false, status: 401, error: 'Invalid admin credentials.' };
  }
  return { ok: true };
}

function emitModerationReport(report) {
  console.warn(
    '[Moderation Report]',
    JSON.stringify({
      id: report.id,
      postType: report.post_type,
      postId: report.post_id,
      reporterId: report.reporter_id,
      reportedUserId: report.reported_user_id,
      reason: report.reason,
      createdAt: report.created_at
    })
  );
  const webhookUrl = safeString(process.env.MODERATION_WEBHOOK_URL).trim();
  if (!webhookUrl) return;
  try {
    const parsed = new URL(webhookUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return;
  } catch {
    return;
  }
  Promise.resolve()
    .then(() =>
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(report),
        signal: AbortSignal.timeout(5000)
      })
    )
    .then((resp) => {
      if (!resp.ok) {
        console.warn('[Moderation Webhook] Non-OK response:', resp.status);
      }
    })
    .catch((err) => {
      console.warn('[Moderation Webhook] Delivery failed:', err && (err.code || err.message));
    });
}

function sanitizeImageUrl(rawUrl, uploadsDir = '', db = null, ownerUserId = '') {
  if (rawUrl === undefined || rawUrl === null || rawUrl === '') return { ok: true, url: '' };
  if (typeof rawUrl !== 'string' || rawUrl.length > 1000) {
    return { ok: false, error: 'Image URL is too long or invalid.' };
  }
  const filename = extractUploadFilename(rawUrl);
  if (!filename) {
    return { ok: false, error: 'Image URL must reference a valid /uploads/ file.' };
  }
  const extMatch = filename.match(/\.([a-zA-Z0-9]+)$/);
  const ext = extMatch ? extMatch[1].toLowerCase() : '';
  if (!ALLOWED_IMAGE_EXTENSIONS.has(ext)) {
    return { ok: false, error: 'Image URL must reference a supported image file (.png, .jpg, .webp, .gif).' };
  }
  if (uploadsDir) {
    const resolvedDir = path.resolve(uploadsDir);
    const resolvedFile = path.resolve(resolvedDir, filename);
    if (!resolvedFile.startsWith(resolvedDir + path.sep) || !fs.existsSync(resolvedFile)) {
      return { ok: false, error: 'Uploaded image file does not exist on server.' };
    }
  }
  const ownCheck = checkUploadOwnership(db, filename, ownerUserId);
  if (!ownCheck.ok) return ownCheck;
  return { ok: true, url: `/uploads/${filename}` };
}

function validatePickupTimeRange(reason, strictFood = false) {
  const trimmed = reason.trim();
  const match12h = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)\s*(?:to|-)\s*(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (match12h) {
    const h1 = Number(match12h[1]);
    const m1 = Number(match12h[2]);
    const p1 = match12h[3].toUpperCase();
    const h2 = Number(match12h[4]);
    const m2 = Number(match12h[5]);
    const p2 = match12h[6].toUpperCase();
    if (h1 < 1 || h1 > 12 || m1 > 59 || h2 < 1 || h2 > 12 || m2 > 59) {
      return { ok: false, error: 'Invalid pickup time format.' };
    }
    const fromMins = (h1 % 12) * 60 + (p1 === 'PM' ? 720 : 0) + m1;
    const toMins = (h2 % 12) * 60 + (p2 === 'PM' ? 720 : 0) + m2;
    if (fromMins >= toMins) {
      return { ok: false, error: 'Pickup end time must be after start time.' };
    }
    return { ok: true };
  }

  const match24h = trimmed.match(/^(\d{1,2}):(\d{2})\s*(?:to|-)\s*(\d{1,2}):(\d{2})$/i);
  if (match24h) {
    const h1 = Number(match24h[1]);
    const m1 = Number(match24h[2]);
    const h2 = Number(match24h[3]);
    const m2 = Number(match24h[4]);
    if (h1 > 23 || m1 > 59 || h2 > 23 || m2 > 59) {
      return { ok: false, error: 'Invalid pickup time format.' };
    }
    if (h1 * 60 + m1 >= h2 * 60 + m2) {
      return { ok: false, error: 'Pickup end time must be after start time.' };
    }
    return { ok: true };
  }

  if (strictFood && /\d{1,2}:\d{2}|\b(?:am|pm)\b|\d+\s*(?:to|-)\s*\d+/i.test(trimmed)) {
    return { ok: false, error: 'Invalid pickup time format.' };
  }

  return { ok: true };
}

function extractUploadFilename(rawUrl) {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  const match = trimmed.match(/^\/uploads\/([a-zA-Z0-9._-]+)$/);
  if (!match || trimmed.includes('..')) return null;
  const filename = match[1];
  if (!filename || filename === '.' || filename === '..') return null;
  return filename;
}

function sanitizeAudioUrl(rawUrl, uploadsDir, db = null, ownerUserId = '') {
  const filename = extractUploadFilename(rawUrl);
  if (!filename) {
    return { ok: false, error: 'A valid uploaded audioUrl (/uploads/...) is required.' };
  }
  const extMatch = filename.match(/\.([a-zA-Z0-9]+)$/);
  const ext = extMatch ? extMatch[1].toLowerCase() : '';
  if (!ALLOWED_AUDIO_EXTENSIONS.has(ext)) {
    return { ok: false, error: 'Audio URL must reference a supported audio file (.webm, .ogg, .m4a, .mp3).' };
  }
  const resolvedDir = path.resolve(uploadsDir);
  const resolvedFile = path.resolve(resolvedDir, filename);
  if (!resolvedFile.startsWith(resolvedDir + path.sep) || !fs.existsSync(resolvedFile)) {
    return { ok: false, error: 'Uploaded audio file does not exist on server.' };
  }
  const ownCheck = checkUploadOwnership(db, filename, ownerUserId);
  if (!ownCheck.ok) return ownCheck;
  return { ok: true, url: `/uploads/${filename}` };
}

function verifyUploadMagicBytes(buffer, ext) {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) return false;
  switch (ext) {
    case 'png':
      return (
        buffer.length >= 8 &&
        buffer[0] === 0x89 &&
        buffer[1] === 0x50 &&
        buffer[2] === 0x4e &&
        buffer[3] === 0x47 &&
        buffer[4] === 0x0d &&
        buffer[5] === 0x0a &&
        buffer[6] === 0x1a &&
        buffer[7] === 0x0a
      );
    case 'jpg':
      return buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    case 'gif': {
      if (buffer.length < 6) return false;
      const sig = buffer.subarray(0, 6).toString('ascii');
      return sig === 'GIF87a' || sig === 'GIF89a';
    }
    case 'webp':
      return (
        buffer.length >= 12 &&
        buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
        buffer.subarray(8, 12).toString('ascii') === 'WEBP'
      );
    case 'webm':
      return (
        buffer.length >= 4 &&
        buffer[0] === 0x1a &&
        buffer[1] === 0x45 &&
        buffer[2] === 0xdf &&
        buffer[3] === 0xa3
      );
    case 'ogg':
      return buffer.length >= 4 && buffer.subarray(0, 4).toString('ascii') === 'OggS';
    case 'm4a':
      return buffer.length >= 12 && buffer.subarray(4, 8).toString('ascii') === 'ftyp';
    case 'mp3': {
      if (buffer.length >= 3 && buffer.subarray(0, 3).toString('ascii') === 'ID3') {
        return true;
      }
      return (
        buffer.length >= 2 &&
        buffer[0] === 0xff &&
        (buffer[1] & 0xe0) === 0xe0 &&
        (buffer[1] & 0x18) !== 0x08 &&
        (buffer[1] & 0x06) !== 0x00
      );
    }
    default:
      return false;
  }
}

function deleteUnreferencedUploads(db, uploadsDir, candidateUrls) {
  if (!Array.isArray(candidateUrls) || candidateUrls.length === 0) return;
  const seen = new Set();
  const resolvedDir = path.resolve(uploadsDir);
  const refStmt = db.prepare(`
    SELECT (
      EXISTS(SELECT 1 FROM feed_posts WHERE image_url = ?) OR
      EXISTS(SELECT 1 FROM community_posts WHERE image_url = ?) OR
      EXISTS(SELECT 1 FROM feed_replies WHERE audio_url = ?)
    ) AS in_use
  `);
  const delUploadStmt = db.prepare('DELETE FROM uploads WHERE filename = ?');

  for (const rawUrl of candidateUrls) {
    const filename = extractUploadFilename(rawUrl);
    if (!filename) continue;
    const normalizedUrl = `/uploads/${filename}`;
    if (seen.has(normalizedUrl)) continue;
    seen.add(normalizedUrl);

    const row = refStmt.get(normalizedUrl, normalizedUrl, normalizedUrl);
    if (row && row.in_use) continue;

    const resolvedFile = path.resolve(resolvedDir, filename);
    if (!resolvedFile.startsWith(resolvedDir + path.sep)) continue;
    try {
      fs.unlinkSync(resolvedFile);
      delUploadStmt.run(filename);
    } catch (err) {
      if (err && err.code === 'ENOENT') {
        delUploadStmt.run(filename);
      } else {
        console.error('[Uploads] Failed to delete unreferenced file:', filename, err.code || err.message);
      }
    }
  }
}

function pruneExpiredData(db, uploadsDir) {
  const now = Date.now();
  const { prunedSessions, prunedPosts, candidateUrls } = runInTransaction(db, () => {
    const sessRes = db.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(now);
    const expiredPosts = db.prepare('SELECT id, image_url FROM feed_posts WHERE expires_at <= ?').all(now);
    const urls = [];
    for (const p of expiredPosts) {
      if (p.image_url) urls.push(p.image_url);
    }
    if (expiredPosts.length > 0) {
      const replyAudioRows = db
        .prepare(
          `SELECT audio_url FROM feed_replies
           WHERE post_id IN (SELECT id FROM feed_posts WHERE expires_at <= ?)
             AND audio_url != ''`
        )
        .all(now);
      for (const r of replyAudioRows) {
        if (r.audio_url) urls.push(r.audio_url);
      }
    }
    const postRes = db.prepare('DELETE FROM feed_posts WHERE expires_at <= ?').run(now);
    return {
      prunedSessions: Number(sessRes && sessRes.changes) || 0,
      prunedPosts: Number(postRes && postRes.changes) || 0,
      candidateUrls: urls
    };
  });

  deleteUnreferencedUploads(db, uploadsDir, candidateUrls);

  if (uploadsDir && fs.existsSync(uploadsDir)) {
    try {
      const resolvedDir = path.resolve(uploadsDir);
      const staleCandidates = [];
      const entries = fs.readdirSync(resolvedDir, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isFile()) continue;
        const filePath = path.resolve(resolvedDir, entry.name);
        if (!filePath.startsWith(resolvedDir + path.sep)) continue;
        try {
          const stat = fs.statSync(filePath);
          if (now - stat.mtimeMs >= UPLOAD_ORPHAN_MAX_AGE_MS) {
            staleCandidates.push(`/uploads/${entry.name}`);
          }
        } catch {}
      }
      if (staleCandidates.length > 0) {
        deleteUnreferencedUploads(db, uploadsDir, staleCandidates);
      }
    } catch (err) {
      console.error('[Uploads] Orphan sweep failed:', err && (err.code || err.message));
    }
  }

  return { prunedSessions, prunedPosts };
}

function hasBlockRelationship(db, currentUser, targetUserId, targetAuthorName) {
  if (!currentUser || !currentUser.id) return false;
  const normalizedTargetId = typeof targetUserId === 'string' ? targetUserId.trim() : '';
  if (normalizedTargetId) {
    if (currentUser.id === normalizedTargetId) return false;
    const row = db
      .prepare(
        `SELECT 1 FROM blocked_users
         WHERE (user_id = ? AND blocked_user_id = ?)
            OR (user_id = ? AND blocked_user_id = ?)
         LIMIT 1`
      )
      .get(normalizedTargetId, currentUser.id, currentUser.id, normalizedTargetId);
    return Boolean(row);
  }
  if (!targetAuthorName || targetAuthorName === currentUser.name) return false;
  const legacyRow = db
    .prepare(
      `SELECT 1 FROM blocked_users
       WHERE user_id = ? AND blocked_user_id = '' AND blocked_name = ?
       LIMIT 1`
    )
    .get(currentUser.id, targetAuthorName);
  return Boolean(legacyRow);
}

function isTrustedProxyRequest(req) {
  const trust = req.app && req.app.get('trust proxy fn');
  const remoteAddr = req.socket && req.socket.remoteAddress;
  return typeof trust === 'function' && Boolean(remoteAddr && trust(remoteAddr, 0));
}

function isValidHostHeader(hostStr) {
  if (!hostStr || /[\s/@\\]/.test(hostStr)) return false;
  return /^[a-z0-9.-]+(:\d{1,5})?$/.test(hostStr) || /^\[[0-9a-f:]+\](:\d{1,5})?$/.test(hostStr);
}

function isLocalOrInternalHost(hostStr) {
  if (!hostStr) return false;
  const bracketMatch = hostStr.match(/^\[([^\]]+)\](?::\d+)?$/);
  const hostname = bracketMatch ? bracketMatch[1] : hostStr.replace(/:\d+$/, '');
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1';
}

function isRequestHttps(req) {
  return Boolean(req.secure);
}

function getCookieOptions(req, includeMaxAge = true) {
  const opts = {
    httpOnly: true,
    sameSite: 'lax',
    secure: isRequestHttps(req),
    path: '/'
  };
  if (includeMaxAge) {
    opts.maxAge = SESSION_TTL_MS;
  }
  return opts;
}

function buildCspHeader() {
  return [
    "default-src 'self'",
    "script-src 'self' https://accounts.google.com/gsi/client",
    "style-src 'self' 'unsafe-inline' https://accounts.google.com/gsi/style https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https://*.googleusercontent.com https://accounts.google.com",
    "media-src 'self' data: blob:",
    "connect-src 'self' https://accounts.google.com https://oauth2.googleapis.com",
    'frame-src https://accounts.google.com',
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'"
  ].join('; ');
}

function createRateLimiter({ windowMs, max }) {
  const store = new Map();
  return {
    check(key) {
      const now = Date.now();
      if (store.size > 2000) {
        for (const [k, v] of store.entries()) {
          if (v.resetAt <= now) store.delete(k);
        }
      }
      let entry = store.get(key);
      if (!entry || entry.resetAt <= now) {
        entry = { count: 0, resetAt: now + windowMs };
        store.set(key, entry);
      }
      entry.count += 1;
      if (entry.count > max) {
        return {
          allowed: false,
          retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000))
        };
      }
      return { allowed: true, retryAfterSec: 0 };
    }
  };
}

function isSameOriginUrl(rawUrl, expectedProto, expectedHost) {
  if (typeof rawUrl !== 'string' || !rawUrl || rawUrl === 'null' || !expectedHost) return false;
  try {
    const parsed = new URL(rawUrl);
    return parsed.host.toLowerCase() === expectedHost && parsed.protocol === `${expectedProto}:`;
  } catch {
    return false;
  }
}

function normalizeApiPath(p) {
  return String(p || '').toLowerCase().replace(/\/+$/, '') || '/';
}

function isOwnPostAuthor(post, user) {
  return post.user_id ? post.user_id === user.id : post.author_name === user.name;
}

function isJsonMutationRoute(method, reqPath) {
  const normalizedPath = normalizeApiPath(reqPath);
  if (method === 'POST') {
    return (
      normalizedPath === '/api/auth/google' ||
      normalizedPath === '/api/uploads' ||
      normalizedPath === '/api/feed' ||
      /^\/api\/feed\/[^/]+\/replies$/.test(normalizedPath) ||
      normalizedPath === '/api/community' ||
      /^\/api\/community\/[^/]+\/comments$/.test(normalizedPath) ||
      normalizedPath === '/api/blocks'
    );
  }
  if (method === 'PATCH') {
    return (
      normalizedPath === '/api/profile' ||
      normalizedPath === '/api/wellness/period' ||
      /^\/api\/admin\/reports\/[^/]+$/.test(normalizedPath)
    );
  }
  if (method === 'PUT') {
    return normalizedPath === '/api/wellness/checkin';
  }
  return false;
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
  getSessionSecret();
  const db = options.db || initDatabase(options.dbPath);
  const uploadsDir = options.uploadsDir || process.env.UPLOADS_DIR || path.join(__dirname, '..', 'uploads');
  const publicDir = options.publicDir || path.join(__dirname, '..', 'public');

  try {
    fs.mkdirSync(uploadsDir, { recursive: true });
  } catch (err) {
    console.error('[Uploads] Failed to ensure uploads directory:', err.code || err.message, err);
  }

  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 'loopback, linklocal, uniquelocal');

  const cspHeader = buildCspHeader();
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'geolocation=(self), microphone=(self), camera=(self), payment=(), usb=()');
    res.setHeader('Content-Security-Policy', cspHeader);
    if (isRequestHttps(req)) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  // Ensure PWA service worker is never aggressively cached
  app.get('/sw.js', (req, res, next) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    next();
  });

  // Play Store Privacy Policy (serves public/privacy.html if present, or safe fallback)
  app.get('/privacy', (req, res) => {
    const privacyPath = path.join(publicDir, 'privacy.html');
    if (fs.existsSync(privacyPath)) {
      return res.sendFile(privacyPath);
    }
    return res.status(200).type('html').send(FALLBACK_PRIVACY_HTML);
  });

  // Play Store Terms of Service (serves public/terms.html if present, or safe fallback)
  app.get('/terms', (req, res) => {
    const termsPath = path.join(publicDir, 'terms.html');
    if (fs.existsSync(termsPath)) {
      return res.sendFile(termsPath);
    }
    return res.status(200).type('html').send(FALLBACK_TERMS_HTML);
  });

  // Play Store Child Safety Standards / CSAE Policy (serves public/child-safety.html or fallback)
  app.get('/child-safety', (req, res) => {
    const safetyPath = path.join(publicDir, 'child-safety.html');
    if (fs.existsSync(safetyPath)) {
      return res.sendFile(safetyPath);
    }
    return res.status(200).type('html').send(FALLBACK_CHILD_SAFETY_HTML);
  });

  // Android Digital Asset Links for Play Store TWA verification
  app.get('/.well-known/assetlinks.json', (req, res) => {
    const packageName = (process.env.ANDROID_PACKAGE_NAME || '').trim();
    const fingerprintsRaw = (process.env.ANDROID_SHA256_FINGERPRINTS || '').trim();
    const fingerprints = fingerprintsRaw
      ? fingerprintsRaw.split(',').map((s) => s.trim()).filter(Boolean)
      : [];

    if (packageName && fingerprints.length > 0) {
      return res.json([
        {
          relation: ['delegate_permission/common.handle_all_urls'],
          target: {
            namespace: 'android_app',
            package_name: packageName,
            sha256_cert_fingerprints: fingerprints
          }
        }
      ]);
    }

    const staticPath = path.join(publicDir, '.well-known', 'assetlinks.json');
    if (fs.existsSync(staticPath)) {
      return res.sendFile(staticPath);
    }
    return res.status(404).json({ error: 'Digital Asset Links not configured.' });
  });

  app.use(express.static(publicDir));

  const auth = requireAuth(db);

  // Serve uploaded media only to authenticated users with nosniff
  app.use(
    '/uploads',
    auth,
    (req, res, next) => {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Content-Security-Policy', "default-src 'none'");
      res.setHeader('Cache-Control', 'private, no-store');
      next();
    },
    express.static(uploadsDir, { cacheControl: false })
  );

  // CSRF + JSON Content-Type enforcement on API mutation routes
  app.use('/api', (req, res, next) => {
    if (!['POST', 'PATCH', 'PUT', 'DELETE'].includes(req.method)) {
      return next();
    }

    const authHeader = req.headers.authorization || '';
    const isBearer = authHeader.startsWith('Bearer ') && Boolean(authHeader.slice(7).trim());
    const cookies = parseCookies(req.headers.cookie);
    const hasCookieAuth = Boolean(cookies[COOKIE_NAME]);

    if (!isBearer) {
      const secFetchSite = String(req.headers['sec-fetch-site'] || '').trim().toLowerCase();
      if (secFetchSite === 'cross-site') {
        return res.status(403).json({ error: 'Cross-site request blocked.' });
      }

      const rawHost = String(req.get('host') || '').trim().toLowerCase();
      const trustedProxy = isTrustedProxyRequest(req);
      const rawFwdHost = trustedProxy ? String(req.get('x-forwarded-host') || '') : '';
      const fwdHosts = rawFwdHost
        .split(',')
        .map((h) => h.trim().toLowerCase())
        .filter(Boolean);
      const fwdHost = fwdHosts.length === 1 && isValidHostHeader(fwdHosts[0]) ? fwdHosts[0] : '';
      const canUseFwdHost = Boolean(
        fwdHost && (fwdHost === rawHost || !rawHost || isLocalOrInternalHost(rawHost))
      );
      const expectedHost = canUseFwdHost ? fwdHost : rawHost;
      const expectedProto = String(req.protocol || 'http').toLowerCase();
      if (req.headers.origin !== undefined) {
        if (!isSameOriginUrl(req.headers.origin, expectedProto, expectedHost)) {
          return res.status(403).json({ error: 'Cross-origin request blocked.' });
        }
      } else if (req.headers.referer !== undefined) {
        if (!isSameOriginUrl(req.headers.referer, expectedProto, expectedHost)) {
          return res.status(403).json({ error: 'Cross-origin referer blocked.' });
        }
      } else if (hasCookieAuth && secFetchSite && secFetchSite !== 'same-origin' && secFetchSite !== 'none') {
        return res.status(403).json({ error: 'Cross-site cookie request blocked.' });
      }
    }

    const contentType = req.headers['content-type'];
    const isJsonContent = typeof contentType === 'string' && /^application\/json\b/i.test(contentType);
    const fullApiPath = normalizeApiPath(`/api${req.path}`);
    const hasBody = Number(req.headers['content-length']) > 0 || Boolean(req.headers['transfer-encoding']);

    if (isJsonMutationRoute(req.method, fullApiPath)) {
      if (!isJsonContent) {
        return res.status(415).json({ error: 'Content-Type must be application/json.' });
      }
    } else if ((contentType !== undefined || hasBody) && !isJsonContent) {
      return res.status(415).json({ error: 'Content-Type must be application/json.' });
    }

    return next();
  });

  // In-memory rate limiting for auth, uploads, and write mutations
  const authLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 30 });
  const uploadLimiter = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 30 });
  const writeLimiter = createRateLimiter({ windowMs: 60 * 1000, max: 120 });

  app.use('/api', (req, res, next) => {
    if (options.rateLimit === false) return next();
    if (!['POST', 'PATCH', 'PUT', 'DELETE'].includes(req.method)) return next();

    const ip = req.ip || 'unknown';
    const fullApiPath = normalizeApiPath(`/api${req.path}`);
    let result;
    if (req.method === 'POST' && fullApiPath === '/api/auth/google') {
      result = authLimiter.check(`auth:${ip}`);
    } else if (req.method === 'POST' && fullApiPath === '/api/uploads') {
      result = uploadLimiter.check(`upload:${ip}`);
    } else {
      result = writeLimiter.check(`write:${ip}`);
    }

    if (!result.allowed) {
      res.setHeader('Retry-After', String(result.retryAfterSec));
      return res.status(429).json({ error: 'Too many requests. Please try again later.' });
    }
    return next();
  });

  // Scope 6mb JSON limit strictly to authenticated POST /api/uploads; 100kb elsewhere
  const uploadJsonParser = express.json({ limit: '6mb' });
  const defaultJsonParser = express.json({ limit: '100kb' });
  app.use((req, res, next) => {
    if (normalizeApiPath(req.path) === '/api/uploads') {
      return next();
    }
    return defaultJsonParser(req, res, next);
  });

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

        res.cookie(COOKIE_NAME, token, getCookieOptions(req, true));

        return res.json({
          token,
          ...buildBootstrapPayload(db, user)
        });
      } catch (dbErr) {
        return next(dbErr);
      }
    })
  );

  // Logout (current session)
  app.post('/api/auth/logout', (req, res) => {
    const token = extractToken(req);
    if (token) {
      deleteSession(db, token);
    }
    res.clearCookie(COOKIE_NAME, getCookieOptions(req, false));
    res.json({ ok: true });
  });

  // Logout all active sessions for current user
  app.post('/api/auth/logout-all', auth, (req, res) => {
    deleteUserSessions(db, req.user.id);
    res.clearCookie(COOKIE_NAME, getCookieOptions(req, false));
    res.json({ ok: true });
  });

  // Full bootstrap state for authenticated user
  app.get('/api/bootstrap', auth, (req, res) => {
    const queryCoords = normalizeCoords(req.query && req.query.lat, req.query && req.query.lng);
    res.json(buildBootstrapPayload(db, req.user, queryCoords));
  });

  // Get authenticated user's profile
  app.get('/api/profile', auth, (req, res) => {
    res.json({ user: serializeUser(req.user) });
  });

  // Update profile & app preferences
  app.patch('/api/profile', auth, (req, res) => {
    const body = plainBody(req);
    const updates = [];
    const params = [];
    const hasLat = Object.prototype.hasOwnProperty.call(body, 'lat');
    const hasLng = Object.prototype.hasOwnProperty.call(body, 'lng');

    if (body.name !== undefined) {
      if (typeof body.name !== 'string') {
        return res.status(400).json({ error: 'Name must be 1-60 characters.' });
      }
      const cleanName = body.name.trim();
      if (!cleanName || cleanName.length > 60) {
        return res.status(400).json({ error: 'Name must be 1-60 characters.' });
      }
      updates.push('name = ?');
      params.push(cleanName);
    }
    if (body.location !== undefined) {
      if (typeof body.location !== 'string') {
        return res.status(400).json({ error: 'Location must be a string (max 80 characters).' });
      }
      const cleanLocation = body.location.trim();
      if (cleanLocation.length > 80) {
        return res.status(400).json({ error: 'Location cannot exceed 80 characters.' });
      }
      updates.push('location = ?');
      params.push(cleanLocation);
    }
    if (body.bio !== undefined) {
      if (typeof body.bio !== 'string') {
        return res.status(400).json({ error: 'Bio must be a string (max 200 characters).' });
      }
      const cleanBio = body.bio.trim();
      if (cleanBio.length > 200) {
        return res.status(400).json({ error: 'Bio cannot exceed 200 characters.' });
      }
      updates.push('bio = ?');
      params.push(cleanBio);
    }
    if (body.locationPrivacy !== undefined) {
      if (typeof body.locationPrivacy !== 'boolean') {
        return res.status(400).json({ error: 'locationPrivacy must be a boolean.' });
      }
      updates.push('location_privacy = ?');
      params.push(body.locationPrivacy ? 1 : 0);
    }
    const isGhostMode =
      body.locationPrivacy === false ||
      (body.locationPrivacy === undefined && Number(req.user.location_privacy) === 0);
    if (body.locationPrivacy === false || (isGhostMode && (hasLat || hasLng))) {
      updates.push('lat = NULL', 'lng = NULL');
    } else if (hasLat || hasLng) {
      if (body.lat === null && body.lng === null) {
        updates.push('lat = NULL', 'lng = NULL');
      } else {
        const coords = normalizeCoords(body.lat, body.lng);
        if (!coords) {
          return res.status(400).json({ error: 'Valid latitude (-90..90) and longitude (-180..180) are required.' });
        }
        const snapped = snapCoordsToGrid(coords);
        updates.push('lat = ?', 'lng = ?');
        params.push(snapped.lat, snapped.lng);
      }
    }
    if (body.theme !== undefined) {
      if (body.theme !== 'light' && body.theme !== 'dark') {
        return res.status(400).json({ error: 'Theme must be light or dark.' });
      }
      updates.push('theme = ?');
      params.push(body.theme);
    }
    if (body.language !== undefined) {
      if (!['en', 'hi', 'pa'].includes(body.language)) {
        return res.status(400).json({ error: 'Language must be en, hi, or pa.' });
      }
      updates.push('language = ?');
      params.push(body.language);
    }
    if (body.radiusKm !== undefined) {
      const parsedRadius = safeFiniteNumber(body.radiusKm);
      if (parsedRadius === null || parsedRadius < 1 || parsedRadius > 10) {
        return res.status(400).json({ error: 'Radius must be between 1 and 10 km.' });
      }
      updates.push('radius_km = ?');
      params.push(Math.round(parsedRadius));
    }
    if (body.notificationsEnabled !== undefined) {
      if (typeof body.notificationsEnabled !== 'boolean') {
        return res.status(400).json({ error: 'notificationsEnabled must be a boolean.' });
      }
      updates.push('notifications_enabled = ?');
      params.push(body.notificationsEnabled ? 1 : 0);
    }
    if (body.fullWidthDesktop !== undefined) {
      if (typeof body.fullWidthDesktop !== 'boolean') {
        return res.status(400).json({ error: 'fullWidthDesktop must be a boolean.' });
      }
      updates.push('full_width_desktop = ?');
      params.push(body.fullWidthDesktop ? 1 : 0);
    }

    const updated = runInTransaction(db, () => {
      const prevUser = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
      if (!prevUser) {
        return null;
      }
      const effectiveUpdates = [...updates];
      const effectiveParams = [...params];
      const prevGhostMode =
        body.locationPrivacy === false ||
        (body.locationPrivacy === undefined && Number(prevUser.location_privacy) === 0);
      if (prevGhostMode && !effectiveUpdates.includes('lat = NULL')) {
        effectiveUpdates.push('lat = NULL', 'lng = NULL');
      }

      if (effectiveUpdates.length > 0) {
        effectiveParams.push(req.user.id);
        db.prepare(`UPDATE users SET ${effectiveUpdates.join(', ')} WHERE id = ?`).run(...effectiveParams);
      }

      const nextUser = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
      if (!nextUser) {
        return null;
      }
      if (typeof body.name === 'string' && nextUser.name !== prevUser.name) {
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
                 AND existing.blocked_user_id = blocked_users.blocked_user_id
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

  // Delete account & cascade all user data and unreferenced uploaded media
  app.delete('/api/profile', auth, (req, res) => {
    const candidateUrls = runInTransaction(db, () => {
      const urls = [];
      const feedImgs = db
        .prepare("SELECT image_url FROM feed_posts WHERE user_id = ? AND image_url != ''")
        .all(req.user.id);
      for (const row of feedImgs) urls.push(row.image_url);

      const commImgs = db
        .prepare("SELECT image_url FROM community_posts WHERE user_id = ? AND image_url != ''")
        .all(req.user.id);
      for (const row of commImgs) urls.push(row.image_url);

      const replyAudios = db
        .prepare(
          `SELECT audio_url FROM feed_replies
           WHERE (user_id = ? OR post_id IN (SELECT id FROM feed_posts WHERE user_id = ?))
             AND audio_url != ''`
        )
        .all(req.user.id, req.user.id);
      for (const row of replyAudios) urls.push(row.audio_url);

      const ownedUploads = db
        .prepare('SELECT filename FROM uploads WHERE owner_id = ?')
        .all(req.user.id);
      for (const row of ownedUploads) urls.push(`/uploads/${row.filename}`);

      db.prepare('DELETE FROM uploads WHERE owner_id = ?').run(req.user.id);
      db.prepare('DELETE FROM blocked_users WHERE blocked_user_id = ?').run(req.user.id);
      db.prepare('DELETE FROM users WHERE id = ?').run(req.user.id);
      return urls;
    });

    deleteUnreferencedUploads(db, uploadsDir, candidateUrls);
    res.clearCookie(COOKIE_NAME, getCookieOptions(req, false));
    res.json({ ok: true });
  });

  // Media upload (images & voice audio) via strict base64 data URL + magic-byte validation
  app.post(
    '/api/uploads',
    auth,
    uploadJsonParser,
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
      const rawBase64 = match[2].trim();
      if (!rawBase64 || rawBase64.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(rawBase64)) {
        return res.status(400).json({ error: 'Invalid base64 encoding.' });
      }
      const buffer = Buffer.from(rawBase64, 'base64');
      if (buffer.length === 0 || buffer.length > 4 * 1024 * 1024) {
        return res.status(400).json({ error: 'File must be between 1 byte and 4 MB.' });
      }
      if (!verifyUploadMagicBytes(buffer, ext)) {
        return res.status(400).json({ error: `Uploaded file signature does not match ${mime}.` });
      }

      const usageRow = db
        .prepare('SELECT COALESCE(SUM(size_bytes), 0) AS total_bytes FROM uploads WHERE owner_id = ?')
        .get(req.user.id);
      const usedBytes = Number(usageRow && usageRow.total_bytes) || 0;
      if (usedBytes + buffer.length > MAX_USER_UPLOAD_BYTES) {
        return res.status(413).json({
          error: 'Upload storage limit reached (40 MB max). Please delete old posts or drafts.'
        });
      }

      const now = Date.now();
      const filename = `${now}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
      const filePath = path.join(uploadsDir, filename);
      try {
        await fs.promises.mkdir(uploadsDir, { recursive: true });
        await fs.promises.writeFile(filePath, buffer);
        db.prepare(
          'INSERT INTO uploads (filename, owner_id, size_bytes, created_at) VALUES (?, ?, ?, ?)'
        ).run(filename, req.user.id, buffer.length, now);
      } catch (err) {
        try {
          await fs.promises.unlink(filePath);
        } catch {}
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
    const { type, category, title, reason, image, lat, lng, foodSafetyAccepted } = plainBody(req);
    const cleanType = type === 'GIVE HELP' ? 'GIVE HELP' : type === 'NEED' ? 'NEED' : '';
    if (!cleanType) {
      return res.status(400).json({ error: 'Post type must be NEED or GIVE HELP.' });
    }
    if (category !== undefined && category !== null && typeof category !== 'string') {
      return res.status(400).json({ error: 'Invalid feed category.' });
    }
    const rawCat = category === undefined || category === null ? '' : category.trim();
    if (rawCat && !ALLOWED_CATEGORIES.has(rawCat)) {
      return res.status(400).json({ error: 'Invalid feed category.' });
    }
    const cleanCat = rawCat || 'Others';
    if (cleanType === 'GIVE HELP' && cleanCat === 'Food' && foodSafetyAccepted !== true) {
      return res.status(400).json({ error: 'Please accept the Food Safety Rules before sharing food.' });
    }
    const cleanTitle = safeString(title).trim();
    const cleanReason = safeString(reason).trim();

    if (!cleanTitle || cleanTitle.length > 120) {
      return res.status(400).json({ error: 'Title is required (max 120 characters).' });
    }
    if (!cleanReason) {
      return res.status(400).json({ error: cleanType === 'GIVE HELP' ? 'Pickup time is required.' : 'Reason is required.' });
    }
    if (cleanReason.length > 500) {
      return res.status(400).json({ error: 'Reason cannot exceed 500 characters.' });
    }
    if (countWords(cleanReason) > 30) {
      return res.status(400).json({ error: 'Reason cannot exceed 30 words.' });
    }
    if (cleanType === 'GIVE HELP') {
      const pickupCheck = validatePickupTimeRange(cleanReason, cleanCat === 'Food');
      if (!pickupCheck.ok) {
        return res.status(400).json({ error: pickupCheck.error });
      }
    }

    const imgCheck = sanitizeImageUrl(image, uploadsDir, db, req.user.id);
    if (!imgCheck.ok) {
      return res.status(imgCheck.status || 400).json({ error: imgCheck.error });
    }
    const cleanImage = imgCheck.url;
    const isGhostMode = Number(req.user.location_privacy) === 0;
    const rawCoords = isGhostMode ? null : normalizeCoords(lat, lng);
    const postCoords = rawCoords ? snapCoordsToGrid(rawCoords) : null;
    const now = Date.now();
    const expiresAt = now + 24 * 3600 * 1000;
    const id = 'p_' + crypto.randomUUID().slice(0, 10);

    runInTransaction(db, () => {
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
    });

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

    const candidateUrls = runInTransaction(db, () => {
      const urls = [];
      if (post.image_url) urls.push(post.image_url);
      const replyAudios = db
        .prepare("SELECT audio_url FROM feed_replies WHERE post_id = ? AND audio_url != ''")
        .all(post.id);
      for (const r of replyAudios) urls.push(r.audio_url);

      db.prepare('DELETE FROM feed_posts WHERE id = ?').run(post.id);
      db.prepare('INSERT INTO activity_logs (user_id, type, text, created_at) VALUES (?, ?, ?, ?)').run(
        req.user.id,
        'post',
        `Resolved & closed "${post.title}"`,
        Date.now()
      );
      return urls;
    });

    deleteUnreferencedUploads(db, uploadsDir, candidateUrls);

    const viewerCoords = getQueryViewerCoords(req, req.user);
    res.json({
      ok: true,
      feedPosts: getFeedPostsForUser(db, req.user.id, req.user.radius_km, viewerCoords),
      activityLog: getActivityLogForUser(db, req.user.id)
    });
  });

  // Nearby Feed: Report & block post author (persisted to moderation reports queue)
  app.post('/api/feed/:id/report', auth, (req, res) => {
    const post = db
      .prepare('SELECT id, user_id, author_name, title, reason, image_url FROM feed_posts WHERE id = ?')
      .get(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found.' });
    if (isOwnPostAuthor(post, req.user)) {
      return res.status(400).json({ error: 'Cannot block yourself.' });
    }
    const reason = safeString(plainBody(req).reason).trim().slice(0, 200) || 'Reported feed post';
    const now = Date.now();
    const reportRow = {
      id: 'rep_' + crypto.randomUUID().slice(0, 12),
      reporter_id: req.user.id,
      reported_user_id: post.user_id || '',
      post_type: 'feed',
      post_id: post.id,
      reason,
      content_snapshot: JSON.stringify({ title: post.title || '', text: post.reason || '' }),
      media_url: post.image_url || '',
      status: 'open',
      created_at: now
    };

    runInTransaction(db, () => {
      db.prepare(
        'INSERT OR IGNORE INTO blocked_users (user_id, blocked_name, blocked_user_id, reason, created_at) VALUES (?, ?, ?, ?, ?)'
      ).run(
        req.user.id,
        post.author_name,
        post.user_id || '',
        reason,
        now
      );
      db.prepare(`
        INSERT INTO reports (
          id, reporter_id, reported_user_id, post_type, post_id, reason, content_snapshot, media_url, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        reportRow.id,
        reportRow.reporter_id,
        reportRow.reported_user_id,
        reportRow.post_type,
        reportRow.post_id,
        reportRow.reason,
        reportRow.content_snapshot,
        reportRow.media_url,
        reportRow.status,
        reportRow.created_at
      );
    });

    emitModerationReport(reportRow);

    const viewerCoords = getQueryViewerCoords(req, req.user);
    res.json({
      ok: true,
      blockedUsers: getBlockedNames(db, req.user.id),
      feedPosts: getFeedPostsForUser(db, req.user.id, req.user.radius_km, viewerCoords),
      communityPosts: getCommunityPostsForUser(db, req.user.id)
    });
  });

  // Nearby Feed: Add reply (text or real uploaded voice note)
  app.post('/api/feed/:id/replies', auth, (req, res) => {
    const { text, isVoice, audioUrl, durationSec } = plainBody(req);
    if (isVoice !== undefined && typeof isVoice !== 'boolean') {
      return res.status(400).json({ error: 'isVoice must be a boolean.' });
    }
    if (text !== undefined && text !== null && typeof text !== 'string') {
      return res.status(400).json({ error: 'Reply text must be a string.' });
    }
    const voiceFlag = isVoice === true;
    const cleanText = safeString(text).trim();
    if (cleanText.length > 500) {
      return res.status(400).json({ error: 'Reply text cannot exceed 500 characters.' });
    }

    const trimmedAudio = typeof audioUrl === 'string' ? audioUrl.trim() : '';
    let cleanAudio = '';
    if (voiceFlag || trimmedAudio) {
      const audioCheck = sanitizeAudioUrl(trimmedAudio, uploadsDir, db, req.user.id);
      if (!audioCheck.ok) {
        return res.status(audioCheck.status || 400).json({ error: audioCheck.error });
      }
      cleanAudio = audioCheck.url;
    }

    if (!cleanText && !cleanAudio) {
      return res.status(400).json({ error: 'Reply text or audio is required.' });
    }

    const now = Date.now();
    const replyId = 'r_' + crypto.randomUUID().slice(0, 10);
    const parsedDuration = safeFiniteNumber(durationSec);
    const dur = Math.max(0, Math.min(300, Math.round(parsedDuration || 0)));

    const txResult = runInTransaction(db, () => {
      const post = db.prepare('SELECT * FROM feed_posts WHERE id = ?').get(req.params.id);
      if (!post) {
        return { status: 404, error: 'Post not found.' };
      }
      if (post.expires_at <= now) {
        return { status: 410, error: 'This post has expired after 24 hours.' };
      }
      if (hasBlockRelationship(db, req.user, post.user_id, post.author_name)) {
        return { status: 403, error: 'Cannot reply to a blocked user.' };
      }

      db.prepare(`
        INSERT INTO feed_replies (id, post_id, user_id, author_name, text, is_voice, audio_url, duration_sec, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        replyId,
        post.id,
        req.user.id,
        req.user.name,
        cleanText || `Voice note (0:${String(dur).padStart(2, '0')})`,
        voiceFlag ? 1 : 0,
        cleanAudio,
        dur,
        now
      );

      db.prepare('INSERT INTO activity_logs (user_id, type, text, created_at) VALUES (?, ?, ?, ?)').run(
        req.user.id,
        'help',
        `${voiceFlag ? 'Sent voice help on' : 'Replied to'} "${post.title}"`,
        now
      );
      return { status: 201 };
    });

    if (txResult.status !== 201) {
      return res.status(txResult.status).json({ error: txResult.error });
    }

    const viewerCoords = getQueryViewerCoords(req, req.user);
    res.status(201).json({
      feedPosts: getFeedPostsForUser(db, req.user.id, req.user.radius_km, viewerCoords),
      activityLog: getActivityLogForUser(db, req.user.id)
    });
  });

  // Nearby Feed: Delete own reply
  app.delete('/api/feed/:id/replies/:replyId', auth, (req, res) => {
    const reply = db
      .prepare('SELECT * FROM feed_replies WHERE id = ? AND post_id = ?')
      .get(req.params.replyId, req.params.id);
    if (!reply) {
      return res.status(404).json({ error: 'Reply not found.' });
    }
    if (reply.user_id !== req.user.id) {
      return res.status(403).json({ error: 'You can only delete your own replies.' });
    }

    runInTransaction(db, () => {
      db.prepare('DELETE FROM feed_replies WHERE id = ? AND post_id = ?').run(reply.id, reply.post_id);
      db.prepare('INSERT INTO activity_logs (user_id, type, text, created_at) VALUES (?, ?, ?, ?)').run(
        req.user.id,
        'help',
        'Deleted feed reply',
        Date.now()
      );
    });

    if (reply.audio_url) {
      deleteUnreferencedUploads(db, uploadsDir, [reply.audio_url]);
    }

    const viewerCoords = getQueryViewerCoords(req, req.user);
    res.json({
      ok: true,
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
    if (category !== undefined && category !== null && typeof category !== 'string') {
      return res.status(400).json({ error: 'Invalid community category.' });
    }
    const rawCat = category === undefined || category === null ? '' : category.trim();
    if (rawCat && !ALLOWED_COMMUNITY_CATEGORIES.has(rawCat)) {
      return res.status(400).json({ error: 'Invalid community category.' });
    }
    const cleanCat = rawCat || 'Tips & Tricks (Grow Plants)';

    if (!cleanTitle || !cleanText) {
      return res.status(400).json({ error: 'Both title and experience text are required.' });
    }
    if (cleanTitle.length > 140) {
      return res.status(400).json({ error: 'Title cannot exceed 140 characters.' });
    }
    if (cleanText.length > 1500) {
      return res.status(400).json({ error: 'Experience text cannot exceed 1500 characters.' });
    }

    const imgCheck = sanitizeImageUrl(image, uploadsDir, db, req.user.id);
    if (!imgCheck.ok) {
      return res.status(imgCheck.status || 400).json({ error: imgCheck.error });
    }
    const now = Date.now();
    const id = 'c_' + crypto.randomUUID().slice(0, 10);
    const cleanImage = imgCheck.url;

    runInTransaction(db, () => {
      db.prepare(`
        INSERT INTO community_posts (id, user_id, author_name, avatar_color, category, title, text, image_url, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id,
        req.user.id,
        req.user.name,
        req.user.avatar_color || 'bg-emerald-600',
        cleanCat,
        cleanTitle,
        cleanText,
        cleanImage,
        now
      );

      db.prepare('INSERT INTO activity_logs (user_id, type, text, created_at) VALUES (?, ?, ?, ?)').run(
        req.user.id,
        'community',
        `Shared community post "${cleanTitle.slice(0, 60)}"`,
        now
      );
    });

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

    runInTransaction(db, () => {
      db.prepare('DELETE FROM community_posts WHERE id = ?').run(post.id);
      db.prepare('INSERT INTO activity_logs (user_id, type, text, created_at) VALUES (?, ?, ?, ?)').run(
        req.user.id,
        'community',
        `Deleted community post "${post.title.slice(0, 60)}"`,
        Date.now()
      );
    });

    if (post.image_url) {
      deleteUnreferencedUploads(db, uploadsDir, [post.image_url]);
    }

    res.json({
      ok: true,
      communityPosts: getCommunityPostsForUser(db, req.user.id),
      activityLog: getActivityLogForUser(db, req.user.id)
    });
  });

  // Community: Toggle Thanks
  app.post('/api/community/:id/thanks', auth, (req, res) => {
    const txResult = runInTransaction(db, () => {
      const post = db.prepare('SELECT id, user_id, author_name FROM community_posts WHERE id = ?').get(req.params.id);
      if (!post) return { status: 404, error: 'Community post not found.' };
      if (hasBlockRelationship(db, req.user, post.user_id, post.author_name)) {
        return { status: 403, error: 'Cannot interact with a blocked user.' };
      }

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
      return { status: 200 };
    });

    if (txResult.status !== 200) {
      return res.status(txResult.status).json({ error: txResult.error });
    }

    res.json({
      communityPosts: getCommunityPostsForUser(db, req.user.id)
    });
  });

  // Community: Toggle Repost
  app.post('/api/community/:id/repost', auth, (req, res) => {
    const txResult = runInTransaction(db, () => {
      const post = db.prepare('SELECT id, user_id, author_name FROM community_posts WHERE id = ?').get(req.params.id);
      if (!post) return { status: 404, error: 'Community post not found.' };
      if (hasBlockRelationship(db, req.user, post.user_id, post.author_name)) {
        return { status: 403, error: 'Cannot interact with a blocked user.' };
      }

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
      return { status: 200 };
    });

    if (txResult.status !== 200) {
      return res.status(txResult.status).json({ error: txResult.error });
    }

    res.json({
      communityPosts: getCommunityPostsForUser(db, req.user.id)
    });
  });

  // Community: Add comment
  app.post('/api/community/:id/comments', auth, (req, res) => {
    const text = safeString(plainBody(req).text).trim();
    if (!text || text.length > 500) {
      return res.status(400).json({ error: 'Comment must be 1-500 characters.' });
    }

    const id = 'cc_' + crypto.randomUUID().slice(0, 10);
    const txResult = runInTransaction(db, () => {
      const post = db.prepare('SELECT id, user_id, author_name FROM community_posts WHERE id = ?').get(req.params.id);
      if (!post) return { status: 404, error: 'Community post not found.' };
      if (hasBlockRelationship(db, req.user, post.user_id, post.author_name)) {
        return { status: 403, error: 'Cannot comment on a blocked user post.' };
      }

      db.prepare(`
        INSERT INTO community_comments (id, post_id, user_id, author_name, text, created_at)
        VALUES (?, ?, ?, ?, ?, ?)
      `).run(id, post.id, req.user.id, req.user.name, text, Date.now());
      return { status: 201 };
    });

    if (txResult.status !== 201) {
      return res.status(txResult.status).json({ error: txResult.error });
    }

    res.status(201).json({
      communityPosts: getCommunityPostsForUser(db, req.user.id)
    });
  });

  // Community: Delete own comment
  app.delete('/api/community/:id/comments/:commentId', auth, (req, res) => {
    const comment = db
      .prepare('SELECT * FROM community_comments WHERE id = ? AND post_id = ?')
      .get(req.params.commentId, req.params.id);
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found.' });
    }
    if (comment.user_id !== req.user.id) {
      return res.status(403).json({ error: 'You can only delete your own comments.' });
    }

    runInTransaction(db, () => {
      db.prepare('DELETE FROM community_comments WHERE id = ? AND post_id = ?').run(comment.id, comment.post_id);
      db.prepare('INSERT INTO activity_logs (user_id, type, text, created_at) VALUES (?, ?, ?, ?)').run(
        req.user.id,
        'community',
        'Deleted community comment',
        Date.now()
      );
    });

    res.json({
      ok: true,
      communityPosts: getCommunityPostsForUser(db, req.user.id),
      activityLog: getActivityLogForUser(db, req.user.id)
    });
  });

  // Report & block post author (persisted to moderation reports queue)
  app.post('/api/community/:id/report', auth, (req, res) => {
    const post = db
      .prepare('SELECT id, user_id, author_name, title, text, image_url FROM community_posts WHERE id = ?')
      .get(req.params.id);
    if (!post) return res.status(404).json({ error: 'Community post not found.' });
    if (isOwnPostAuthor(post, req.user)) {
      return res.status(400).json({ error: 'Cannot block yourself.' });
    }
    const reason = safeString(plainBody(req).reason).trim().slice(0, 200) || 'Reported community post';
    const now = Date.now();
    const reportRow = {
      id: 'rep_' + crypto.randomUUID().slice(0, 12),
      reporter_id: req.user.id,
      reported_user_id: post.user_id || '',
      post_type: 'community',
      post_id: post.id,
      reason,
      content_snapshot: JSON.stringify({ title: post.title || '', text: post.text || '' }),
      media_url: post.image_url || '',
      status: 'open',
      created_at: now
    };

    runInTransaction(db, () => {
      db.prepare(
        'INSERT OR IGNORE INTO blocked_users (user_id, blocked_name, blocked_user_id, reason, created_at) VALUES (?, ?, ?, ?, ?)'
      ).run(
        req.user.id,
        post.author_name,
        post.user_id || '',
        reason,
        now
      );
      db.prepare(`
        INSERT INTO reports (
          id, reporter_id, reported_user_id, post_type, post_id, reason, content_snapshot, media_url, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        reportRow.id,
        reportRow.reporter_id,
        reportRow.reported_user_id,
        reportRow.post_type,
        reportRow.post_id,
        reportRow.reason,
        reportRow.content_snapshot,
        reportRow.media_url,
        reportRow.status,
        reportRow.created_at
      );
    });

    emitModerationReport(reportRow);

    const viewerCoords = getQueryViewerCoords(req, req.user);
    res.json({
      blockedUsers: getBlockedNames(db, req.user.id),
      communityPosts: getCommunityPostsForUser(db, req.user.id),
      feedPosts: getFeedPostsForUser(db, req.user.id, req.user.radius_km, viewerCoords)
    });
  });

  // Admin moderation queue (hidden with 404 when ADMIN_API_KEY is unset)
  app.get('/api/admin/reports', (req, res) => {
    const adminCheck = checkAdminAuth(req);
    if (!adminCheck.ok) {
      return res.status(adminCheck.status).json({ error: adminCheck.error });
    }
    const rawStatus = req.query && req.query.status !== undefined ? safeString(req.query.status).trim().toLowerCase() : 'open';
    const statusFilter = rawStatus || 'open';
    if (statusFilter !== 'all' && statusFilter !== 'open' && !ALLOWED_REPORT_STATUSES.has(statusFilter)) {
      return res.status(400).json({ error: 'Invalid report status filter.' });
    }
    const reports =
      statusFilter === 'all'
        ? db.prepare('SELECT * FROM reports ORDER BY created_at DESC LIMIT 200').all()
        : db.prepare('SELECT * FROM reports WHERE status = ? ORDER BY created_at DESC LIMIT 200').all(statusFilter);
    return res.json({ reports });
  });

  app.patch('/api/admin/reports/:id', (req, res) => {
    const adminCheck = checkAdminAuth(req);
    if (!adminCheck.ok) {
      return res.status(adminCheck.status).json({ error: adminCheck.error });
    }
    const body = plainBody(req);
    const nextStatus = safeString(body.status).trim().toLowerCase();
    if (!ALLOWED_REPORT_STATUSES.has(nextStatus)) {
      return res.status(400).json({ error: 'Status must be reviewed, dismissed, or actioned.' });
    }
    const resolvedBy = safeString(body.resolvedBy).trim().slice(0, 80) || 'admin';
    const now = Date.now();
    const updateRes = db
      .prepare('UPDATE reports SET status = ?, resolved_at = ?, resolved_by = ? WHERE id = ?')
      .run(nextStatus, now, resolvedBy, req.params.id);
    if (!updateRes || Number(updateRes.changes) === 0) {
      return res.status(404).json({ error: 'Report not found.' });
    }
    const report = db.prepare('SELECT * FROM reports WHERE id = ?').get(req.params.id);
    return res.json({ ok: true, report });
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
      const yyyy = nowDate.getFullYear();
      const mm = String(nowDate.getMonth() + 1).padStart(2, '0');
      const dd = String(nowDate.getDate()).padStart(2, '0');
      const weekLabel = WEEKDAYS[nowDate.getDay()];
      const monthBucketNum = Math.min(4, Math.floor((nowDate.getDate() - 1) / 7) + 1);
      const monthLabel = `W${monthBucketNum}`;
      const yearBucketNum = Math.floor(nowDate.getMonth() / 3) + 1;
      const yearLabel = `Q${yearBucketNum}`;

      const periodTargets = [
        { period: 'Weekly', label: weekLabel, bucketKey: `${yyyy}-${mm}-${dd}` },
        { period: 'Monthly', label: monthLabel, bucketKey: `${yyyy}-${mm}-W${monthBucketNum}` },
        { period: 'Yearly', label: yearLabel, bucketKey: `${yyyy}-Q${yearBucketNum}` }
      ];

      for (const { period, label, bucketKey } of periodTargets) {
        const existing = db
          .prepare(
            'SELECT id FROM health_history WHERE user_id = ? AND period = ? AND bucket_key = ? ORDER BY sort_order DESC LIMIT 1'
          )
          .get(req.user.id, period, bucketKey);
        if (existing) {
          db.prepare('UPDATE health_history SET label = ?, score = ?, updated_at = ? WHERE id = ?').run(
            label,
            avg,
            now,
            existing.id
          );
        } else {
          const maxRow = db
            .prepare('SELECT COALESCE(MAX(sort_order), -1) AS max_order FROM health_history WHERE user_id = ? AND period = ?')
            .get(req.user.id, period);
          const nextOrder = Number(maxRow.max_order) + 1;
          db.prepare(
            'INSERT INTO health_history (user_id, period, label, bucket_key, score, sort_order, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
          ).run(req.user.id, period, label, bucketKey, avg, nextOrder, now);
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
    if (!name || name.length > 80) {
      return res.status(400).json({ error: 'Invalid user name to block.' });
    }
    const targetUser = db
      .prepare('SELECT id FROM users WHERE name = ? AND id != ? ORDER BY created_at ASC LIMIT 1')
      .get(name, req.user.id);
    if (targetUser && targetUser.id === req.user.id) {
      return res.status(400).json({ error: 'Invalid user name to block.' });
    }
    if (!targetUser && name === req.user.name) {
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

  return {
    app,
    db,
    pruneExpired: () => pruneExpiredData(db, uploadsDir)
  };
}

module.exports = {
  createApp,
  pruneExpiredData
};
