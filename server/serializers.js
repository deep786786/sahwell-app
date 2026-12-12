function formatRelativeTime(timestampMs) {
  const diffSec = Math.max(0, Math.floor((Date.now() - Number(timestampMs)) / 1000));
  if (diffSec < 45) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return `${Math.floor(diffSec / 86400)}d ago`;
}

function serializeUser(row) {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    location: row.location,
    bio: row.bio,
    avatarColor: row.avatar_color,
    preferences: {
      theme: row.theme,
      language: row.language,
      radiusKm: Number(row.radius_km),
      locationPrivacy: Boolean(row.location_privacy),
      notificationsEnabled: Boolean(row.notifications_enabled),
      otpLoginEnabled: Boolean(row.otp_login_enabled),
      fullWidthDesktop: Boolean(row.full_width_desktop)
    }
  };
}

function getBlockedNames(db, userId) {
  return db
    .prepare('SELECT blocked_name FROM blocked_users WHERE user_id = ? ORDER BY created_at DESC')
    .all(userId)
    .map((r) => r.blocked_name);
}

function getBlockMatchers(db, userId) {
  const rows = db
    .prepare('SELECT blocked_name, blocked_user_id FROM blocked_users WHERE user_id = ?')
    .all(userId);
  const blockedNames = new Set();
  const blockedUserIds = new Set();
  for (const row of rows) {
    if (row.blocked_name) blockedNames.add(row.blocked_name);
    if (row.blocked_user_id) blockedUserIds.add(row.blocked_user_id);
  }
  return { blockedNames, blockedUserIds };
}

function isBlockedAuthor(blockMatchers, targetUserId, authorName) {
  if (targetUserId && blockMatchers.blockedUserIds.has(targetUserId)) return true;
  if (authorName && blockMatchers.blockedNames.has(authorName)) return true;
  return false;
}

function getFeedPostsForUser(db, userId, radiusKm) {
  const now = Date.now();
  const blockMatchers = getBlockMatchers(db, userId);
  const maxDist = Number(radiusKm || 10);

  const posts = db
    .prepare(
      `SELECT * FROM feed_posts
       WHERE expires_at > ? AND distance_km <= ?
       ORDER BY created_at DESC`
    )
    .all(now, maxDist)
    .filter((p) => !isBlockedAuthor(blockMatchers, p.user_id, p.author_name));

  const replyStmt = db.prepare(
    `SELECT * FROM feed_replies WHERE post_id = ? ORDER BY created_at ASC`
  );

  return posts.map((p) => ({
    id: p.id,
    userId: p.user_id,
    isOwner: p.user_id === userId,
    type: p.type,
    category: p.category,
    title: p.title,
    reason: p.reason,
    author: p.author_name,
    distance: Number(p.distance_km),
    createdAt: Number(p.created_at),
    expiresAt: Number(p.expires_at),
    image: p.image_url,
    x: Number(p.map_x),
    y: Number(p.map_y),
    replies: replyStmt
      .all(p.id)
      .filter((r) => !isBlockedAuthor(blockMatchers, r.user_id, r.author_name))
      .map((r) => ({
        id: r.id,
        author: r.author_name,
        text: r.text,
        time: formatRelativeTime(r.created_at),
        isVoice: Boolean(r.is_voice),
        audioUrl: r.audio_url || '',
        durationSec: Number(r.duration_sec || 0)
      }))
  }));
}

function getCommunityPostsForUser(db, userId) {
  const blockMatchers = getBlockMatchers(db, userId);
  const posts = db
    .prepare('SELECT * FROM community_posts ORDER BY created_at DESC')
    .all()
    .filter((p) => !isBlockedAuthor(blockMatchers, p.user_id, p.author_name));

  const thanksCountStmt = db.prepare('SELECT COUNT(*) AS cnt FROM community_thanks WHERE post_id = ?');
  const thankedStmt = db.prepare('SELECT 1 FROM community_thanks WHERE post_id = ? AND user_id = ?');
  const repostCountStmt = db.prepare('SELECT COUNT(*) AS cnt FROM community_reposts WHERE post_id = ?');
  const repostedStmt = db.prepare('SELECT 1 FROM community_reposts WHERE post_id = ? AND user_id = ?');
  const commentsStmt = db.prepare('SELECT * FROM community_comments WHERE post_id = ? ORDER BY created_at ASC');

  return posts.map((p) => ({
    id: p.id,
    userId: p.user_id,
    isOwner: p.user_id === userId,
    author: p.author_name,
    avatarColor: p.avatar_color,
    timeAgo: formatRelativeTime(p.created_at),
    createdAt: Number(p.created_at),
    category: p.category,
    title: p.title,
    text: p.text,
    image: p.image_url,
    thanks: Number(thanksCountStmt.get(p.id).cnt),
    thanked: Boolean(thankedStmt.get(p.id, userId)),
    reposts: Number(repostCountStmt.get(p.id).cnt),
    reposted: Boolean(repostedStmt.get(p.id, userId)),
    comments: commentsStmt
      .all(p.id)
      .filter((c) => !isBlockedAuthor(blockMatchers, c.user_id, c.author_name))
      .map((c) => ({
        id: c.id,
        author: c.author_name,
        text: c.text,
        time: formatRelativeTime(c.created_at)
      }))
  }));
}

function getWellnessForUser(db, userId) {
  const p = db.prepare('SELECT * FROM health_pillars WHERE user_id = ?').get(userId);
  const histRows = db
    .prepare('SELECT period, label, score FROM health_history WHERE user_id = ? ORDER BY sort_order ASC')
    .all(userId);

  const history = { Weekly: [], Monthly: [], Yearly: [] };
  for (const row of histRows) {
    if (history[row.period]) {
      history[row.period].push({ label: row.label, val: Number(row.score) });
    }
  }

  return {
    chartPeriod: p ? p.chart_period : 'Weekly',
    pillars: {
      nothingness: p ? Number(p.nothingness) : 100,
      pureness: p ? Number(p.pureness) : 100,
      gratitude: p ? Number(p.gratitude) : 80,
      balanceEnergy: p ? Number(p.balance_energy) : 100,
      kindness: p ? Number(p.kindness) : 75,
      physicalActivity: p ? Number(p.physical_activity) : 50
    },
    history
  };
}

function getActivityLogForUser(db, userId) {
  return db
    .prepare('SELECT id, type, text, created_at FROM activity_logs WHERE user_id = ? ORDER BY created_at DESC LIMIT 25')
    .all(userId)
    .map((a) => ({
      id: a.id,
      type: a.type,
      text: a.text,
      time: formatRelativeTime(a.created_at)
    }));
}

function buildBootstrapPayload(db, userRow) {
  const user = serializeUser(userRow);
  return {
    user,
    feedPosts: getFeedPostsForUser(db, userRow.id, user.preferences.radiusKm),
    communityPosts: getCommunityPostsForUser(db, userRow.id),
    health: getWellnessForUser(db, userRow.id),
    activityLog: getActivityLogForUser(db, userRow.id),
    blockedUsers: getBlockedNames(db, userRow.id)
  };
}

module.exports = {
  formatRelativeTime,
  serializeUser,
  getBlockedNames,
  getFeedPostsForUser,
  getCommunityPostsForUser,
  getWellnessForUser,
  getActivityLogForUser,
  buildBootstrapPayload
};
