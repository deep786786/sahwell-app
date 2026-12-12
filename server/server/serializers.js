function formatRelativeTime(timestampMs) {
  const diffSec = Math.max(0, Math.floor((Date.now() - Number(timestampMs)) / 1000));
  if (diffSec < 45) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return `${Math.floor(diffSec / 86400)}d ago`;
}

function parseValidCoord(val, min, max) {
  if (val === null || val === undefined || typeof val === 'boolean') return null;
  if (typeof val === 'string' && val.trim() === '') return null;
  const num = Number(val);
  if (!Number.isFinite(num) || num < min || num > max) return null;
  return num;
}

function normalizeCoords(rawLat, rawLng) {
  const lat = parseValidCoord(rawLat, -90, 90);
  const lng = parseValidCoord(rawLng, -180, 180);
  if (lat === null || lng === null) return null;
  return { lat, lng };
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusKm * c;
}

function computePolarFromCoords(viewerLat, viewerLng, postLat, postLng, radiusKm = 10) {
  const distKm = haversineKm(viewerLat, viewerLng, postLat, postLng);
  const roundedDist = Math.round(distKm * 10) / 10;
  const maxR = Math.max(1, Number(radiusKm) || 10);

  if (distKm < 0.001) {
    return { distance: 0, x: 50, y: 50 };
  }

  const toRad = (deg) => (deg * Math.PI) / 180;
  const phi1 = toRad(viewerLat);
  const phi2 = toRad(postLat);
  const dLambda = toRad(postLng - viewerLng);

  const yBearing = Math.sin(dLambda) * Math.cos(phi2);
  const xBearing = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
  const bearing = Math.atan2(yBearing, xBearing);

  const rPct = Math.min(42, Math.max(8, (distKm / maxR) * 40));
  const x = Math.round((50 + rPct * Math.sin(bearing)) * 10) / 10;
  const y = Math.round((50 - rPct * Math.cos(bearing)) * 10) / 10;
  return { distance: roundedDist, x, y };
}

function resolveViewerCoords(viewerCoords, userRow) {
  if (viewerCoords) {
    const valid = normalizeCoords(viewerCoords.lat, viewerCoords.lng);
    if (valid) return valid;
  }
  if (userRow) {
    return normalizeCoords(userRow.lat, userRow.lng);
  }
  return null;
}

function serializeUser(row) {
  const coords = normalizeCoords(row.lat, row.lng);
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    location: row.location || '',
    bio: row.bio || '',
    lat: coords ? coords.lat : null,
    lng: coords ? coords.lng : null,
    avatarColor: row.avatar_color,
    preferences: {
      theme: row.theme,
      language: row.language,
      radiusKm: Number(row.radius_km),
      locationPrivacy: Boolean(row.location_privacy),
      notificationsEnabled: Boolean(row.notifications_enabled),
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

function getFeedPostsForUser(db, userId, radiusKm, viewerCoords = null) {
  const now = Date.now();
  const blockMatchers = getBlockMatchers(db, userId);
  const maxDist = Number(radiusKm || 10);
  const validViewer = viewerCoords ? normalizeCoords(viewerCoords.lat, viewerCoords.lng) : null;

  const posts = db
    .prepare(
      `SELECT * FROM feed_posts
       WHERE expires_at > ?
       ORDER BY created_at DESC`
    )
    .all(now)
    .filter((p) => !isBlockedAuthor(blockMatchers, p.user_id, p.author_name));

  const replyStmt = db.prepare(
    `SELECT * FROM feed_replies WHERE post_id = ? ORDER BY created_at ASC`
  );

  const results = [];
  for (const p of posts) {
    const postCoords = normalizeCoords(p.lat, p.lng);
    let distance = null;
    let x = null;
    let y = null;

    if (validViewer && postCoords) {
      const polar = computePolarFromCoords(validViewer.lat, validViewer.lng, postCoords.lat, postCoords.lng, maxDist);
      distance = polar.distance;
      x = polar.x;
      y = polar.y;
    }

    if (distance !== null && distance > maxDist) {
      continue;
    }

    results.push({
      id: p.id,
      userId: p.user_id,
      isOwner: p.user_id === userId,
      type: p.type,
      category: p.category,
      title: p.title,
      reason: p.reason,
      author: p.author_name,
      distance,
      createdAt: Number(p.created_at),
      expiresAt: Number(p.expires_at),
      image: p.image_url,
      x,
      y,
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
    });
  }

  return results;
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
      nothingness: p ? Number(p.nothingness) : 0,
      pureness: p ? Number(p.pureness) : 0,
      gratitude: p ? Number(p.gratitude) : 0,
      balanceEnergy: p ? Number(p.balance_energy) : 0,
      kindness: p ? Number(p.kindness) : 0,
      physicalActivity: p ? Number(p.physical_activity) : 0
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

function buildBootstrapPayload(db, userRow, viewerCoords = null) {
  const user = serializeUser(userRow);
  const effectiveCoords = resolveViewerCoords(viewerCoords, userRow);
  return {
    user,
    feedPosts: getFeedPostsForUser(db, userRow.id, user.preferences.radiusKm, effectiveCoords),
    communityPosts: getCommunityPostsForUser(db, userRow.id),
    health: getWellnessForUser(db, userRow.id),
    activityLog: getActivityLogForUser(db, userRow.id),
    blockedUsers: getBlockedNames(db, userRow.id)
  };
}

module.exports = {
  formatRelativeTime,
  normalizeCoords,
  haversineKm,
  computePolarFromCoords,
  resolveViewerCoords,
  serializeUser,
  getBlockedNames,
  getFeedPostsForUser,
  getCommunityPostsForUser,
  getWellnessForUser,
  getActivityLogForUser,
  buildBootstrapPayload
};
