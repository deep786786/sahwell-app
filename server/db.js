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
      google_sub TEXT NOT NULL DEFAULT '',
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
      bucket_key TEXT NOT NULL DEFAULT '',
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
      PRIMARY KEY (user_id, blocked_user_id, blocked_name)
    );

    CREATE TABLE IF NOT EXISTS reports (
      id TEXT PRIMARY KEY,
      reporter_id TEXT NOT NULL,
      reported_user_id TEXT NOT NULL DEFAULT '',
      post_type TEXT NOT NULL CHECK(post_type IN ('feed', 'community')),
      post_id TEXT NOT NULL,
      reason TEXT NOT NULL DEFAULT '',
      content_snapshot TEXT NOT NULL DEFAULT '',
      media_url TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open', 'reviewed', 'dismissed', 'actioned')),
      created_at INTEGER NOT NULL,
      resolved_at INTEGER,
      resolved_by TEXT
    );

    CREATE TABLE IF NOT EXISTS uploads (
      filename TEXT PRIMARY KEY,
      owner_id TEXT NOT NULL,
      size_bytes INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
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
    ['google_sub', "TEXT NOT NULL DEFAULT ''"],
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
    ['bucket_key', "TEXT NOT NULL DEFAULT ''"],
    ['sort_order', 'INTEGER NOT NULL DEFAULT 0'],
    ['updated_at', 'INTEGER NOT NULL DEFAULT 0']
  ]);

  ensureColumns('blocked_users', [
    ['blocked_user_id', "TEXT NOT NULL DEFAULT ''"],
    ['reason', "TEXT NOT NULL DEFAULT 'Reported by user'"]
  ]);

  db.exec(`
    UPDATE blocked_users
    SET blocked_user_id = (
      SELECT id FROM users
      WHERE name = blocked_users.blocked_name
        AND id != blocked_users.user_id
      LIMIT 1
    )
    WHERE blocked_user_id = ''
      AND (
        SELECT COUNT(*) FROM users
        WHERE name = blocked_users.blocked_name
          AND id != blocked_users.user_id
      ) = 1
  `);

  const blockedCols = db.prepare('PRAGMA table_info(blocked_users)').all();
  const blockedUserIdCol = blockedCols.find((col) => col.name === 'blocked_user_id');
  if (blockedUserIdCol && Number(blockedUserIdCol.pk) === 0) {
    db.exec('BEGIN IMMEDIATE;');
    try {
      db.exec(`
        CREATE TABLE blocked_users_v2 (
          user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          blocked_name TEXT NOT NULL,
          blocked_user_id TEXT NOT NULL DEFAULT '',
          reason TEXT NOT NULL DEFAULT 'Reported by user',
          created_at INTEGER NOT NULL,
          PRIMARY KEY (user_id, blocked_user_id, blocked_name)
        );
        INSERT OR IGNORE INTO blocked_users_v2 (user_id, blocked_name, blocked_user_id, reason, created_at)
        SELECT bu.user_id, bu.blocked_name, COALESCE(bu.blocked_user_id, ''), COALESCE(bu.reason, 'Reported by user'), bu.created_at
        FROM blocked_users bu
        WHERE EXISTS (SELECT 1 FROM users u WHERE u.id = bu.user_id);
        DROP TABLE blocked_users;
        ALTER TABLE blocked_users_v2 RENAME TO blocked_users;
      `);
      db.exec('COMMIT;');
    } catch (err) {
      try {
        db.exec('ROLLBACK;');
      } catch {}
      throw err;
    }
  }

  db.exec(`
    DELETE FROM blocked_users
    WHERE blocked_user_id != ''
      AND rowid NOT IN (
        SELECT MAX(rowid) FROM blocked_users
        WHERE blocked_user_id != ''
        GROUP BY user_id, blocked_user_id
      )
  `);

  db.exec(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_users_google_sub_unique ON users(google_sub) WHERE google_sub != '';
    CREATE INDEX IF NOT EXISTS idx_users_name ON users(name);
    CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);
    CREATE INDEX IF NOT EXISTS idx_feed_posts_expires_created ON feed_posts(expires_at, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_feed_posts_user_id ON feed_posts(user_id);
    CREATE INDEX IF NOT EXISTS idx_feed_posts_image_url ON feed_posts(image_url) WHERE image_url != '';
    CREATE INDEX IF NOT EXISTS idx_feed_replies_post_created ON feed_replies(post_id, created_at ASC);
    CREATE INDEX IF NOT EXISTS idx_feed_replies_user_id ON feed_replies(user_id);
    CREATE INDEX IF NOT EXISTS idx_feed_replies_audio_url ON feed_replies(audio_url) WHERE audio_url != '';
    CREATE INDEX IF NOT EXISTS idx_community_posts_created ON community_posts(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_community_posts_user_id ON community_posts(user_id);
    CREATE INDEX IF NOT EXISTS idx_community_posts_image_url ON community_posts(image_url) WHERE image_url != '';
    CREATE INDEX IF NOT EXISTS idx_community_thanks_user_id ON community_thanks(user_id);
    CREATE INDEX IF NOT EXISTS idx_community_reposts_user_id ON community_reposts(user_id);
    CREATE INDEX IF NOT EXISTS idx_community_comments_post_created ON community_comments(post_id, created_at ASC);
    CREATE INDEX IF NOT EXISTS idx_community_comments_user_id ON community_comments(user_id);
    CREATE INDEX IF NOT EXISTS idx_health_history_user_period ON health_history(user_id, period, sort_order ASC);
    CREATE INDEX IF NOT EXISTS idx_health_history_bucket ON health_history(user_id, period, bucket_key);
    CREATE INDEX IF NOT EXISTS idx_activity_logs_user_created ON activity_logs(user_id, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_blocked_users_blocked_user_id ON blocked_users(blocked_user_id);
    CREATE UNIQUE INDEX IF NOT EXISTS idx_blocked_users_user_target ON blocked_users(user_id, blocked_user_id) WHERE blocked_user_id != '';
    CREATE UNIQUE INDEX IF NOT EXISTS idx_blocked_users_user_name_legacy ON blocked_users(user_id, blocked_name) WHERE blocked_user_id = '';
    CREATE INDEX IF NOT EXISTS idx_reports_status_created ON reports(status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_reports_post ON reports(post_type, post_id);
    CREATE INDEX IF NOT EXISTS idx_uploads_owner_id ON uploads(owner_id);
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
