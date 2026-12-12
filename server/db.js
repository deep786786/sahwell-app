const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const DEFAULT_PILLARS = {
  nothingness: 100,
  pureness: 100,
  gratitude: 80,
  balanceEnergy: 100,
  kindness: 75,
  physicalActivity: 50,
  chartPeriod: 'Weekly'
};

const DEFAULT_HISTORY = {
  Weekly: [
    { label: 'Mon', score: 76 },
    { label: 'Tue', score: 80 },
    { label: 'Wed', score: 78 },
    { label: 'Thu', score: 82 },
    { label: 'Fri', score: 85 },
    { label: 'Sat', score: 83 },
    { label: 'Sun', score: 84 }
  ],
  Monthly: [
    { label: 'W1', score: 74 },
    { label: 'W2', score: 79 },
    { label: 'W3', score: 82 },
    { label: 'W4', score: 84 }
  ],
  Yearly: [
    { label: 'Q1', score: 70 },
    { label: 'Q2', score: 76 },
    { label: 'Q3', score: 81 },
    { label: 'Q4', score: 84 }
  ]
};

function initDatabase(dbPath) {
  const resolvedPath = dbPath || process.env.DB_PATH || path.join(__dirname, '..', 'data', 'sahwell.db');
  if (resolvedPath !== ':memory:') {
    fs.mkdirSync(path.dirname(resolvedPath), { recursive: true });
  }

  const db = new DatabaseSync(resolvedPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      location TEXT NOT NULL DEFAULT 'Patiala, Punjab',
      bio TEXT NOT NULL DEFAULT 'Helping neighbors within 10 km & practicing daily mindfulness.',
      avatar_color TEXT NOT NULL DEFAULT 'bg-emerald-600',
      theme TEXT NOT NULL DEFAULT 'light',
      language TEXT NOT NULL DEFAULT 'en',
      radius_km INTEGER NOT NULL DEFAULT 10,
      location_privacy INTEGER NOT NULL DEFAULT 1,
      notifications_enabled INTEGER NOT NULL DEFAULT 1,
      otp_login_enabled INTEGER NOT NULL DEFAULT 1,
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
      distance_km REAL NOT NULL DEFAULT 1.5,
      map_x INTEGER NOT NULL DEFAULT 50,
      map_y INTEGER NOT NULL DEFAULT 50,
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
      nothingness INTEGER NOT NULL DEFAULT 100,
      pureness INTEGER NOT NULL DEFAULT 100,
      gratitude INTEGER NOT NULL DEFAULT 80,
      balance_energy INTEGER NOT NULL DEFAULT 100,
      kindness INTEGER NOT NULL DEFAULT 75,
      physical_activity INTEGER NOT NULL DEFAULT 50,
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

  // Safe migration for existing databases lacking blocked_user_id
  const blockedCols = db.prepare('PRAGMA table_info(blocked_users)').all();
  if (!blockedCols.some((col) => col.name === 'blocked_user_id')) {
    db.exec("ALTER TABLE blocked_users ADD COLUMN blocked_user_id TEXT NOT NULL DEFAULT ''");
  }
  db.exec(`
    UPDATE blocked_users
    SET blocked_user_id = COALESCE((SELECT id FROM users WHERE name = blocked_users.blocked_name LIMIT 1), '')
    WHERE blocked_user_id = ''
  `);

  seedInitialData(db);
  return db;
}

function ensureUserWellness(db, userId) {
  const now = Date.now();
  const existingPillars = db.prepare('SELECT user_id FROM health_pillars WHERE user_id = ?').get(userId);
  if (!existingPillars) {
    db.prepare(`
      INSERT INTO health_pillars (
        user_id, nothingness, pureness, gratitude, balance_energy, kindness, physical_activity, chart_period, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      userId,
      DEFAULT_PILLARS.nothingness,
      DEFAULT_PILLARS.pureness,
      DEFAULT_PILLARS.gratitude,
      DEFAULT_PILLARS.balanceEnergy,
      DEFAULT_PILLARS.kindness,
      DEFAULT_PILLARS.physicalActivity,
      DEFAULT_PILLARS.chartPeriod,
      now
    );
  }

  const existingHistory = db.prepare('SELECT id FROM health_history WHERE user_id = ? LIMIT 1').get(userId);
  if (!existingHistory) {
    const insertHist = db.prepare(`
      INSERT INTO health_history (user_id, period, label, score, sort_order, updated_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (const [period, items] of Object.entries(DEFAULT_HISTORY)) {
      items.forEach((item, idx) => {
        insertHist.run(userId, period, item.label, item.score, idx, now);
      });
    }
  }

  const existingActivity = db.prepare('SELECT id FROM activity_logs WHERE user_id = ? LIMIT 1').get(userId);
  if (!existingActivity) {
    const insertAct = db.prepare('INSERT INTO activity_logs (user_id, type, text, created_at) VALUES (?, ?, ?, ?)');
    insertAct.run(userId, 'join', 'Joined Sahwell Local Circle (10 km radius)', now - 3600 * 1000);
    insertAct.run(userId, 'health', 'Completed Daily Wellness Check-in', now - 1800 * 1000);
  }
}

function seedInitialData(db) {
  const postCount = db.prepare('SELECT COUNT(*) AS cnt FROM feed_posts').get().cnt;
  if (postCount > 0) return;

  const now = Date.now();
  const seedUsers = [
    { id: 'u_aarav', email: 'aarav.sahwell@gmail.com', name: 'Aarav Sharma', color: 'bg-emerald-600' },
    { id: 'u_gurpreet', email: 'gurpreet.kaur@gmail.com', name: 'Gurpreet Kaur', color: 'bg-rose-600' },
    { id: 'u_simranjit', email: 'simranjit.gill@gmail.com', name: 'Simranjit Gill', color: 'bg-sky-600' },
    { id: 'u_rohan', email: 'rohan.verma@gmail.com', name: 'Rohan Verma', color: 'bg-amber-600' },
    { id: 'u_manpreet', email: 'manpreet.brar@gmail.com', name: 'Manpreet Brar', color: 'bg-indigo-600' },
    { id: 'u_navdeep', email: 'navdeep.kaur@gmail.com', name: 'Navdeep Kaur', color: 'bg-emerald-600' },
    { id: 'u_sukhdev', email: 'sukhdev.singh@gmail.com', name: 'Sukhdev Singh', color: 'bg-sky-600' },
    { id: 'u_harman', email: 'harman.singh@gmail.com', name: 'Harman Singh', color: 'bg-teal-600' },
    { id: 'u_meera', email: 'dr.meera@gmail.com', name: 'Dr. Meera', color: 'bg-purple-600' }
  ];

  const insertUser = db.prepare(`
    INSERT OR IGNORE INTO users (id, email, name, avatar_color, created_at)
    VALUES (?, ?, ?, ?, ?)
  `);
  for (const u of seedUsers) {
    insertUser.run(u.id, u.email, u.name, u.color, now - 86400000);
    ensureUserWellness(db, u.id);
  }

  const DAY_MS = 24 * 3600 * 1000;
  const seedFeed = [
    {
      id: 'p1',
      userId: 'u_gurpreet',
      type: 'NEED',
      category: 'Food',
      title: 'Fresh Dinner Packets for 3 Elderly Neighbors',
      reason: 'Power outage in Block C since afternoon; looking for 3 warm vegetarian meals before 8 PM.',
      author: 'Gurpreet Kaur',
      distance: 1.4,
      x: 34,
      y: 36,
      image: 'https://placehold.co/600x320/FFF1F2/BE123C?text=Warm+Meals+Needed+Nearby',
      createdAt: now - 2 * 3600 * 1000
    },
    {
      id: 'p2',
      userId: 'u_simranjit',
      type: 'GIVE HELP',
      category: 'Water',
      title: 'Clean RO Drinking Water Cans Available',
      reason: 'Our community filter has 40L extra chilled clean water today for anyone nearby.',
      author: 'Simranjit Gill',
      distance: 2.8,
      x: 68,
      y: 28,
      image: '',
      createdAt: now - 5 * 3600 * 1000
    },
    {
      id: 'p3',
      userId: 'u_rohan',
      type: 'NEED',
      category: 'Health',
      title: 'Need Digital BP Monitor for 2 Hours',
      reason: 'My father feels dizzy and our monitor battery died. Will return safely by evening.',
      author: 'Rohan Verma',
      distance: 4.1,
      x: 72,
      y: 66,
      image: '',
      createdAt: now - 8 * 3600 * 1000
    },
    {
      id: 'p4',
      userId: 'u_manpreet',
      type: 'GIVE HELP',
      category: 'Ride',
      title: 'Morning Carpool to Railway Station (7:30 AM)',
      reason: '2 empty seats available via Bus Stand road. Happy to drop students or seniors.',
      author: 'Manpreet Brar',
      distance: 6.5,
      x: 28,
      y: 70,
      image: '',
      createdAt: now - 11 * 3600 * 1000
    }
  ];

  const insertFeed = db.prepare(`
    INSERT INTO feed_posts (
      id, user_id, type, category, title, reason, author_name, distance_km, map_x, map_y, image_url, created_at, expires_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const p of seedFeed) {
    insertFeed.run(
      p.id,
      p.userId,
      p.type,
      p.category,
      p.title,
      p.reason,
      p.author,
      p.distance,
      p.x,
      p.y,
      p.image,
      p.createdAt,
      p.createdAt + DAY_MS
    );
  }

  const insertReply = db.prepare(`
    INSERT INTO feed_replies (id, post_id, user_id, author_name, text, is_voice, audio_url, duration_sec, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  insertReply.run('r1', 'p1', 'u_harman', 'Harman Singh', 'I have 3 extra rotis & dal packed, dropping in 15 mins!', 0, '', 0, now - 25 * 60 * 1000);
  insertReply.run('r2', 'p3', 'u_meera', 'Dr. Meera', 'Voice note (0:14) — Sent address near Civil Lines.', 1, '', 14, now - 60 * 60 * 1000);

  const insertComm = db.prepare(`
    INSERT INTO community_posts (id, user_id, author_name, avatar_color, category, title, text, image_url, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  insertComm.run(
    'c1',
    'u_navdeep',
    'Navdeep Kaur',
    'bg-emerald-600',
    'Tips & Tricks (Grow Plants)',
    'Grow Fenugreek (Methi) in 7 Days on Your Balcony',
    'Soak seeds overnight, spread on damp cocopeat in a shallow tray, and mist twice daily. Zero chemical fertilizer needed!',
    'https://placehold.co/600x320/ECFDF5/047857?text=Balcony+Methi+Microgreens',
    now - 2 * 3600 * 1000
  );
  insertComm.run(
    'c2',
    'u_sukhdev',
    'Sukhdev Singh',
    'bg-sky-600',
    'Knowledge & Experience',
    'How Our Street Organized Rainwater Recharge Pits',
    'Five families pooled resources to build a simple gravel-sand filter pit. Zero waterlogging this monsoon.',
    '',
    now - 5 * 3600 * 1000
  );

  // Seed initial thanks & reposts & comments
  const insertThanks = db.prepare('INSERT OR IGNORE INTO community_thanks (post_id, user_id, created_at) VALUES (?, ?, ?)');
  ['u_gurpreet', 'u_simranjit', 'u_rohan', 'u_manpreet'].forEach((uid) => insertThanks.run('c1', uid, now - 3600000));
  ['u_aarav', 'u_gurpreet', 'u_simranjit', 'u_rohan', 'u_manpreet', 'u_navdeep'].forEach((uid) => insertThanks.run('c2', uid, now - 3600000));

  const insertRepost = db.prepare('INSERT OR IGNORE INTO community_reposts (post_id, user_id, created_at) VALUES (?, ?, ?)');
  ['u_gurpreet', 'u_simranjit'].forEach((uid) => insertRepost.run('c1', uid, now - 3600000));
  ['u_rohan', 'u_manpreet', 'u_navdeep'].forEach((uid) => insertRepost.run('c2', uid, now - 3600000));

  db.prepare(`
    INSERT INTO community_comments (id, post_id, user_id, author_name, text, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run('cc1', 'c1', 'u_harman', 'Karan', 'Tried this last week, already sprouting!', now - 3600 * 1000);
}

module.exports = {
  initDatabase,
  ensureUserWellness
};
