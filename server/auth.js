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
  if (process.env.NODE_ENV === 'production') {
    throw new Error('SESSION_SECRET environment variable must be set when NODE_ENV=production');
  }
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

function deleteUserSessions(db, userId) {
  if (!userId) return;
  db.prepare('DELETE FROM sessions WHERE user_id = ?').run(userId);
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
    if (row) {
      try {
        db.prepare('DELETE FROM sessions WHERE token = ?').run(tokenHash);
      } catch (err) {
        console.error('[Auth] Failed to delete expired session:', err);
      }
    }
    return null;
  }

  return row;
}

function createAuthError(message, statusCode) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

async function verifyGoogleCredential(idToken) {
  if (typeof idToken !== 'string' || !idToken.trim()) {
    throw createAuthError('Google ID token is required', 401);
  }
  const expectedClientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
  if (!expectedClientId) {
    throw createAuthError('GOOGLE_CLIENT_ID is not configured on the server', 503);
  }
  let res;
  try {
    res = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken.trim())}`, {
      signal: AbortSignal.timeout(8000)
    });
  } catch (fetchErr) {
    const isTimeout = fetchErr && (fetchErr.name === 'TimeoutError' || fetchErr.name === 'AbortError');
    throw createAuthError(
      isTimeout ? 'Google verification timed out. Please try again.' : 'Unable to reach Google authentication service.',
      isTimeout ? 504 : 502
    );
  }
  if (!res.ok) {
    if (res.status >= 500) {
      throw createAuthError('Google authentication service error. Please try again.', 502);
    }
    throw createAuthError('Invalid Google ID token', 401);
  }
  let payload;
  try {
    payload = await res.json();
  } catch {
    throw createAuthError('Invalid response from Google authentication service.', 502);
  }
  if (payload.aud !== expectedClientId) {
    throw createAuthError('Google token audience mismatch', 401);
  }
  const validIssuers = new Set(['accounts.google.com', 'https://accounts.google.com']);
  if (!validIssuers.has(payload.iss)) {
    throw createAuthError('Google token issuer mismatch', 401);
  }
  if (payload.email_verified !== true && payload.email_verified !== 'true') {
    throw createAuthError('Google account email is not verified', 401);
  }
  const expSec = Number(payload.exp);
  if (
    payload.exp === undefined ||
    payload.exp === null ||
    payload.exp === '' ||
    !Number.isFinite(expSec) ||
    expSec * 1000 <= Date.now()
  ) {
    throw createAuthError('Google ID token expired', 401);
  }
  if (!payload.email) {
    throw createAuthError('Google account email missing', 401);
  }
  const cleanSub = payload.sub ? String(payload.sub).trim() : '';
  if (!cleanSub) {
    throw createAuthError('Google account identifier missing', 401);
  }
  return {
    sub: cleanSub,
    email: String(payload.email).toLowerCase(),
    name: String(payload.name || payload.email.split('@')[0] || 'User')
  };
}

function findOrCreateUser(db, { email, name, sub }) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanSub = String(sub || '').trim();
  const cleanName = String(name || '').trim() || cleanEmail.split('@')[0] || 'User';

  if (!cleanSub) {
    throw createAuthError('Google account identifier missing', 401);
  }

  let user = db.prepare('SELECT * FROM users WHERE google_sub = ?').get(cleanSub);

  if (!user) {
    user = db.prepare('SELECT * FROM users WHERE email = ?').get(cleanEmail);
    if (user) {
      if (user.google_sub && user.google_sub !== cleanSub) {
        throw createAuthError('This email is already linked to a different Google account.', 409);
      }
      if (!user.google_sub) {
        db.prepare('UPDATE users SET google_sub = ? WHERE id = ?').run(cleanSub, user.id);
        user = db.prepare('SELECT * FROM users WHERE id = ?').get(user.id);
      }
    }
  } else if (cleanEmail && user.email !== cleanEmail) {
    const emailOwner = db.prepare('SELECT id FROM users WHERE email = ?').get(cleanEmail);
    if (!emailOwner) {
      db.prepare('UPDATE users SET email = ? WHERE id = ?').run(cleanEmail, user.id);
      user = db.prepare('SELECT * FROM users WHERE id = ?').get(user.id);
    }
  }

  if (!user) {
    const now = Date.now();
    const id = 'u_' + crypto.randomUUID().slice(0, 12);
    const colors = ['bg-emerald-600', 'bg-sky-600', 'bg-rose-600', 'bg-indigo-600', 'bg-amber-600'];
    const avatarColor = colors[Math.floor(Math.random() * colors.length)];

    db.prepare(`
      INSERT INTO users (id, email, google_sub, name, avatar_color, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(email) DO NOTHING
    `).run(id, cleanEmail, cleanSub, cleanName, avatarColor, now);

    user = db.prepare('SELECT * FROM users WHERE email = ?').get(cleanEmail);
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
  parseCookies,
  extractToken,
  getSessionSecret,
  hashSessionToken,
  createSession,
  deleteSession,
  deleteUserSessions,
  resolveSessionUser,
  verifyGoogleCredential,
  findOrCreateUser,
  requireAuth
};
