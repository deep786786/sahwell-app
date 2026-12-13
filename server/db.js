const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

function initDatabase(dbPath) {
  const resolvedPath = dbPath || process.env.DB_PATH || path.join(__dirname, '..', 'data', 'sahwell.db');
  if (resolvedPath !== ':memory:') {
    fs.mkdirSync(path.dirname(resolvedPath), { recursive: true });
  }

  const db = new DatabaseSync(resolvedPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA busy_timeout = 5000;');
  db.exec('PRAGMA foreign_keys = ON;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      location TEXT NOT NULL DEFAULT '',
      bio TEXT NOT NULL DEFAULT '',
      lat REAL,
      lng REAL,
      avatar_color TEXT NOT NULL DEFAULT 'bg-emerald-600',
      theme TEXT NOT NULL DEFAULT 'light',
      language TEXT NOT NULL DEFAULT 'en',
      radius_km INTEGER NOT NULL DEFAULT 10,
      location_privacy INTEGER NOT NULL DEFAULT 1,
      notifications_enabled INTEGER NOT NULL DEFAULT 1,
      full_width_desktop INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS feed_posts (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      type TEXT NOT NULL CHECK(type IN ('NEED', 'GIVE HELP')),
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      reason TEXT NOT NULL,
      author_name TEXT NOT NULL,
      lat REAL,
      lng REAL,
      distance_km REAL,
      map_x REAL,
      map_y REAL,
      image_url TEXT NOT NULL DEFAULT '',
      created_at INTEGER NOT NULL,
      expires_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS feed_replies (
      id TEXT PRIMARY KEY,
      post_id TEXT NOT NULL REFERENCES feed_posts(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      author_name TEXT NOT NULL,
      text TEXT NOT NULL,
      is_voice INTEGER NOT NULL DEFAULT 0,
      audio_url TEXT NOT NULL DEFAULT '',
      duration_sec INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS community_posts (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      author_name TEXT NOT NULL,
      avatar_color TEXT NOT NULL DEFAULT 'bg-emerald-600',
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      text TEXT NOT NULL,
      image_url TEXT NOT NULL DEFAULT '',
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS community_thanks (
      post_id TEXT NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at INTEGER NOT NULL,
      PRIMARY KEY (post_id, user_id)
    );

    CREATE TABLE IF NOT EXISTS community_reposts (
      post_id TEXT NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at INTEGER NOT NULL,
      PRIMARY KEY (post_id, user_id)
    );

    CREATE TABLE IF NOT EXISTS community_comments (
      id TEXT PRIMARY KEY,
      post_id TEXT NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      author_name TEXT NOT NULL,
      text TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS health_pillars (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      nothingness INTEGER NOT NULL DEFAULT 0,
      pureness INTEGER NOT NULL DEFAULT 0,
      gratitude INTEGER NOT NULL DEFAULT 0,
      balance_energy INTEGER NOT NULL DEFAULT 0,
      kindness INTEGER NOT NULL DEFAULT 0,
      physical_activity INTEGER NOT NULL DEFAULT 0,
      chart_period TEXT NOT NULL DEFAULT 'Weekly',
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS health_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      period TEXT NOT NULL CHECK(period IN ('Weekly', 'Monthly', 'Yearly')),
      label TEXT NOT NULL,
      score INTEGER NOT NULL,
      sort_order INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS activity_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      type TEXT NOT NULL,
      text TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS blocked_users (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      blocked_name TEXT NOT NULL,
      blocked_user_id TEXT NOT NULL DEFAULT '',
      reason TEXT NOT NULL DEFAULT 'Reported by user',
      created_at INTEGER NOT NULL,
      PRIMARY KEY (user_id, blocked_name)
    );
  `);

  // Safe migrations for existing legacy databases
  function ensureColumns(tableName, columns) {
    const existing = new Set(
      db.prepare(`PRAGMA table_info(${tableName})`).all().map((col) => col.name)
    );
    for (const [colName, colDef] of columns) {
      if (!existing.has(colName)) {
        db.exec(`ALTER TABLE ${tableName} ADD COLUMN ${colName} ${colDef}`);
      }
    }
  }

  ensureColumns('users', [
    ['location', "TEXT NOT NULL DEFAULT ''"],
    ['bio', "TEXT NOT NULL DEFAULT ''"],
    ['lat', 'REAL'],
    ['lng', 'REAL'],
    ['avatar_color', "TEXT NOT NULL DEFAULT 'bg-emerald-600'"],
    ['theme', "TEXT NOT NULL DEFAULT 'light'"],
    ['language', "TEXT NOT NULL DEFAULT 'en'"],
    ['radius_km', 'INTEGER NOT NULL DEFAULT 10'],
    ['location_privacy', 'INTEGER NOT NULL DEFAULT 1'],
    ['notifications_enabled', 'INTEGER NOT NULL DEFAULT 1'],
    ['full_width_desktop', 'INTEGER NOT NULL DEFAULT 0'],
    ['created_at', 'INTEGER NOT NULL DEFAULT 0']
  ]);

  ensureColumns('feed_posts', [
    ['lat', 'REAL'],
    ['lng', 'REAL'],
    ['distance_km', 'REAL'],
    ['map_x', 'REAL'],
    ['map_y', 'REAL'],
    ['image_url', "TEXT NOT NULL DEFAULT ''"]
  ]);

  ensureColumns('feed_replies', [
    ['is_voice', 'INTEGER NOT NULL DEFAULT 0'],
    ['audio_url', "TEXT NOT NULL DEFAULT ''"],
    ['duration_sec', 'INTEGER NOT NULL DEFAULT 0']
  ]);

  ensureColumns('community_posts', [
    ['avatar_color', "TEXT NOT NULL DEFAULT 'bg-emerald-600'"],
    ['image_url', "TEXT NOT NULL DEFAULT ''"]
  ]);

  ensureColumns('health_pillars', [
    ['chart_period', "TEXT NOT NULL DEFAULT 'Weekly'"],
    ['updated_at', 'INTEGER NOT NULL DEFAULT 0']
  ]);

  ensureColumns('health_history', [
    ['sort_order', 'INTEGER NOT NULL DEFAULT 0'],
    ['updated_at', 'INTEGER NOT NULL DEFAULT 0']
  ]);

  ensureColumns('blocked_users', [
    ['blocked_user_id', "TEXT NOT NULL DEFAULT ''"],
    ['reason', "TEXT NOT NULL DEFAULT 'Reported by user'"]
  ]);

  db.exec(`
    UPDATE blocked_users
    SET blocked_user_id = COALESCE((SELECT id FROM users WHERE name = blocked_users.blocked_name LIMIT 1), '')
    WHERE blocked_user_id = ''
  `);

  return db;
}

function ensureUserWellness(db, userId) {
  const now = Date.now();
  db.prepare(`
    INSERT OR IGNORE INTO health_pillars (
      user_id, nothingness, pureness, gratitude, balance_energy, kindness, physical_activity, chart_period, updated_at
    ) VALUES (?, 0, 0, 0, 0, 0, 0, 'Weekly', ?)
  `).run(userId, now);
}

module.exports = {
  initDatabase,
  ensureUserWellness
};
