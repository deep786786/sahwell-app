const crypto = require('node:crypto');
const { ensureUserWellness } = require('./db');

const SESSION_TTL_MS = 30 * 24 * 3600 * 1000;
const COOKIE_NAME = 'sahwell_token';

let ephemeralSessionSecret = null;

function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader) return cookies;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    try {
      cookies[k] = decodeURIComponent(v);
    } catch {
      cookies[k] = v;
    }
  }
  return cookies;
}

function extractToken(req) {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const cookies = parseCookies(req.headers.cookie);
  return cookies[COOKIE_NAME] || '';
}

function getSessionSecret() {
  const envSecret = (process.env.SESSION_SECRET || '').trim();
  if (envSecret) return envSecret;
  if (!ephemeralSessionSecret) {
    ephemeralSessionSecret = crypto.randomBytes(32).toString('hex');
  }
  return ephemeralSessionSecret;
}

function hashSessionToken(rawToken) {
  return crypto
    .createHmac('sha256', getSessionSecret())
    .update(String(rawToken || ''))
    .digest('hex');
}

function createSession(db, userId) {
  const token = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashSessionToken(token);
  const now = Date.now();
  const expiresAt = now + SESSION_TTL_MS;
  db.prepare('INSERT INTO sessions (token, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)').run(
    tokenHash,
    userId,
    expiresAt,
    now
  );
  return { token, expiresAt };
}

function deleteSession(db, rawToken) {
  if (!rawToken) return;
  db.prepare('DELETE FROM sessions WHERE token = ?').run(hashSessionToken(rawToken));
}

function resolveSessionUser(db, rawToken) {
  if (!rawToken) return null;
  const tokenHash = hashSessionToken(rawToken);
  const now = Date.now();
  const row = db.prepare(`
    SELECT s.token, s.expires_at, u.*
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token = ?
  `).get(tokenHash);

  if (!row || row.expires_at <= now) {
    if (row) db.prepare('DELETE FROM sessions WHERE token = ?').run(tokenHash);
    return null;
  }

  return row;
}

async function verifyGoogleCredential(idToken) {
  if (typeof idToken !== 'string' || !idToken.trim()) {
    throw new Error('Google ID token is required');
  }
  const expectedClientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
  if (!expectedClientId) {
    const err = new Error('GOOGLE_CLIENT_ID is not configured on the server');
    err.statusCode = 503;
    throw err;
  }
  const res = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken.trim())}`, {
    signal: AbortSignal.timeout(8000)
  });
  if (!res.ok) {
    throw new Error('Invalid Google ID token');
  }
  const payload = await res.json();
  if (payload.aud !== expectedClientId) {
    throw new Error('Google token audience mismatch');
  }
  const validIssuers = new Set(['accounts.google.com', 'https://accounts.google.com']);
  if (!validIssuers.has(payload.iss)) {
    throw new Error('Google token issuer mismatch');
  }
  if (payload.email_verified !== true && payload.email_verified !== 'true') {
    throw new Error('Google account email is not verified');
  }
  const expSec = Number(payload.exp);
  if (
    payload.exp === undefined ||
    payload.exp === null ||
    payload.exp === '' ||
    !Number.isFinite(expSec) ||
    expSec * 1000 <= Date.now()
  ) {
    throw new Error('Google ID token expired');
  }
  if (!payload.email) {
    throw new Error('Google account email missing');
  }
  return {
    email: String(payload.email).toLowerCase(),
    name: String(payload.name || payload.email.split('@')[0] || 'User')
  };
}

function findOrCreateUser(db, { email, name }) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanName = String(name || '').trim() || cleanEmail.split('@')[0] || 'User';

  let user = db.prepare('SELECT * FROM users WHERE email = ?').get(cleanEmail);
  const now = Date.now();
  if (!user) {
    const id = 'u_' + crypto.randomUUID().slice(0, 12);
    const colors = ['bg-emerald-600', 'bg-sky-600', 'bg-rose-600', 'bg-indigo-600', 'bg-amber-600'];
    const avatarColor = colors[Math.floor(Math.random() * colors.length)];
    db.prepare(`
      INSERT INTO users (id, email, name, avatar_color, created_at)
      VALUES (?, ?, ?, ?, ?)
    `).run(id, cleanEmail, cleanName, avatarColor, now);
    user = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
  }
  ensureUserWellness(db, user.id);
  return user;
}

function requireAuth(db) {
  return (req, res, next) => {
    const token = extractToken(req);
    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    const row = resolveSessionUser(db, token);
    if (!row) {
      return res.status(401).json({ error: 'Session expired. Please login again.' });
    }

    req.sessionToken = token;
    req.user = row;
    next();
  };
}

module.exports = {
  COOKIE_NAME,
  SESSION_TTL_MS,
  extractToken,
  hashSessionToken,
  createSession,
  deleteSession,
  resolveSessionUser,
  verifyGoogleCredential,
  findOrCreateUser,
  requireAuth
};
