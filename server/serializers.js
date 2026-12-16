const COORD_GRID_STEP = 0.0025; // ~0.28 km grid to prevent exact GPS pinpointing/trilateration
const FEED_POSTS_QUERY_LIMIT = 150;
const FEED_POSTS_RESULT_LIMIT = 100;
const COMMUNITY_POSTS_QUERY_LIMIT = 100;
const PER_POST_CHILD_LIMIT = 100;
const MAX_SCAN_BATCHES = 20;

function formatRelativeTime(timestampMs) {
  const diffSec = Math.max(0, Math.floor((Date.now() - Number(timestampMs)) / 1000));
  if (diffSec < 45) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return `${Math.floor(diffSec / 86400)}d ago`;
}

function parseValidCoord(val, min, max) {
  if (typeof val !== 'number' && typeof val !== 'string') return null;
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

function snapCoordToGrid(val, min, max) {
  const snapped = Number((Math.round(val / COORD_GRID_STEP) * COORD_GRID_STEP).toFixed(6));
  return Math.max(min, Math.min(max, snapped));
}

function snapCoordsToGrid(coords) {
  if (!coords) return null;
  return {
    lat: snapCoordToGrid(coords.lat, -90, 90),
    lng: snapCoordToGrid(coords.lng, -180, 180)
  };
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
    .prepare('SELECT blocked_name FROM blocked_users WHERE user_id = ? GROUP BY blocked_name ORDER BY MAX(created_at) DESC')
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
    if (row.blocked_user_id) {
      blockedUserIds.add(row.blocked_user_id);
    } else if (row.blocked_name) {
      blockedNames.add(row.blocked_name);
    }
  }
  return { viewerUserId: userId, blockedNames, blockedUserIds };
}

function isBlockedAuthor(blockMatchers, targetUserId, authorName) {
  const normalizedTargetId = typeof targetUserId === 'string' ? targetUserId.trim() : '';
  if (normalizedTargetId) {
    if (blockMatchers.viewerUserId && normalizedTargetId === blockMatchers.viewerUserId) {
      return false;
    }
    return blockMatchers.blockedUserIds.has(normalizedTargetId);
  }
  return Boolean(authorName && blockMatchers.blockedNames.has(authorName));
}

function getFeedPostsForUser(db, userId, radiusKm, viewerCoords = null) {
  const now = Date.now();
  const blockMatchers = getBlockMatchers(db, userId);
  const parsedRadius = Number(radiusKm);
  const maxDist = Number.isFinite(parsedRadius) && parsedRadius > 0 ? Math.min(10, Math.max(1, parsedRadius)) : 10;
  const rawViewer = viewerCoords ? normalizeCoords(viewerCoords.lat, viewerCoords.lng) : null;
  const validViewer = rawViewer ? snapCoordsToGrid(rawViewer) : null;

  let bboxClause = '';
  const bboxParams = [];
  if (validViewer && Math.abs(validViewer.lat) < 85) {
    const latDelta = (maxDist + 2) / 110.574;
    const lngDelta = (maxDist + 2) / (111.32 * Math.cos((validViewer.lat * Math.PI) / 180));
    if (validViewer.lng - lngDelta >= -180 && validViewer.lng + lngDelta <= 180) {
      bboxClause = ' AND (lat IS NULL OR lng IS NULL OR (lat BETWEEN ? AND ? AND lng BETWEEN ? AND ?))';
      bboxParams.push(
        validViewer.lat - latDelta,
        validViewer.lat + latDelta,
        validViewer.lng - lngDelta,
        validViewer.lng + lngDelta
      );
    }
  }

  const visiblePosts = [];
  let cursorCreatedAt = null;
  let cursorId = null;

  for (let batchIdx = 0; batchIdx < MAX_SCAN_BATCHES; batchIdx += 1) {
    const cursorClause =
      cursorCreatedAt === null ? '' : ' AND (created_at < ? OR (created_at = ? AND id < ?))';
    const cursorParams = cursorCreatedAt === null ? [] : [cursorCreatedAt, cursorCreatedAt, cursorId];
    const batch = db
      .prepare(
        `SELECT * FROM feed_posts
         WHERE expires_at > ?${cursorClause}${bboxClause}
         ORDER BY created_at DESC, id DESC
         LIMIT ?`
      )
      .all(now, ...cursorParams, ...bboxParams, FEED_POSTS_QUERY_LIMIT);

    if (batch.length === 0) break;

    for (const p of batch) {
      if (isBlockedAuthor(blockMatchers, p.user_id, p.author_name)) continue;

      const rawPostCoords = normalizeCoords(p.lat, p.lng);
      const postCoords = rawPostCoords ? snapCoordsToGrid(rawPostCoords) : null;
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

      visiblePosts.push({ p, distance, x, y });
      if (visiblePosts.length >= FEED_POSTS_RESULT_LIMIT) break;
    }

    if (visiblePosts.length >= FEED_POSTS_RESULT_LIMIT || batch.length < FEED_POSTS_QUERY_LIMIT) {
      break;
    }
    const lastRow = batch[batch.length - 1];
    cursorCreatedAt = lastRow.created_at;
    cursorId = lastRow.id;
  }

  const repliesByPost = new Map();
  if (visiblePosts.length > 0) {
    const postIds = visiblePosts.map((entry) => entry.p.id);
    const placeholders = postIds.map(() => '?').join(', ');
    const blockedIdList =
      blockMatchers.blockedUserIds.size > 0 && blockMatchers.blockedUserIds.size <= 200
        ? Array.from(blockMatchers.blockedUserIds)
        : [];
    const blockedIdFilter =
      blockedIdList.length > 0 ? ` AND user_id NOT IN (${blockedIdList.map(() => '?').join(', ')})` : '';
    const replyRows = db
      .prepare(
        `SELECT * FROM (
           SELECT *, ROW_NUMBER() OVER (PARTITION BY post_id ORDER BY created_at ASC, id ASC) AS rn
           FROM feed_replies
           WHERE post_id IN (${placeholders})${blockedIdFilter}
         )
         WHERE rn <= ?
         ORDER BY created_at ASC, id ASC`
      )
      .all(...postIds, ...blockedIdList, PER_POST_CHILD_LIMIT);

    for (const r of replyRows) {
      if (isBlockedAuthor(blockMatchers, r.user_id, r.author_name)) continue;
      let list = repliesByPost.get(r.post_id);
      if (!list) {
        list = [];
        repliesByPost.set(r.post_id, list);
      }
      list.push({
        id: r.id,
        isOwner: r.user_id === userId,
        author: r.author_name,
        text: r.text,
        time: formatRelativeTime(r.created_at),
        isVoice: Boolean(r.is_voice),
        audioUrl: r.audio_url || '',
        durationSec: Number(r.duration_sec || 0)
      });
    }
  }

  return visiblePosts.map(({ p, distance, x, y }) => ({
    id: p.id,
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
    replies: repliesByPost.get(p.id) || []
  }));
}

function getCommunityPostsForUser(db, userId) {
  const blockMatchers = getBlockMatchers(db, userId);
  const posts = [];
  let cursorCreatedAt = null;
  let cursorId = null;

  for (let batchIdx = 0; batchIdx < MAX_SCAN_BATCHES; batchIdx += 1) {
    const cursorClause =
      cursorCreatedAt === null ? '' : ' WHERE (created_at < ? OR (created_at = ? AND id < ?))';
    const cursorParams = cursorCreatedAt === null ? [] : [cursorCreatedAt, cursorCreatedAt, cursorId];
    const batch = db
      .prepare(
        `SELECT * FROM community_posts${cursorClause}
         ORDER BY created_at DESC, id DESC
         LIMIT ?`
      )
      .all(...cursorParams, COMMUNITY_POSTS_QUERY_LIMIT);

    if (batch.length === 0) break;

    for (const p of batch) {
      if (isBlockedAuthor(blockMatchers, p.user_id, p.author_name)) continue;
      posts.push(p);
      if (posts.length >= COMMUNITY_POSTS_QUERY_LIMIT) break;
    }

    if (posts.length >= COMMUNITY_POSTS_QUERY_LIMIT || batch.length < COMMUNITY_POSTS_QUERY_LIMIT) {
      break;
    }
    const lastRow = batch[batch.length - 1];
    cursorCreatedAt = lastRow.created_at;
    cursorId = lastRow.id;
  }

  if (posts.length === 0) return [];

  const postIds = posts.map((p) => p.id);
  const placeholders = postIds.map(() => '?').join(', ');

  const thanksRows = db
    .prepare(
      `SELECT post_id, COUNT(*) AS cnt, MAX(CASE WHEN user_id = ? THEN 1 ELSE 0 END) AS thanked
       FROM community_thanks
       WHERE post_id IN (${placeholders})
       GROUP BY post_id`
    )
    .all(userId, ...postIds);
  const thanksMap = new Map(thanksRows.map((r) => [r.post_id, r]));

  const repostRows = db
    .prepare(
      `SELECT post_id, COUNT(*) AS cnt, MAX(CASE WHEN user_id = ? THEN 1 ELSE 0 END) AS reposted
       FROM community_reposts
       WHERE post_id IN (${placeholders})
       GROUP BY post_id`
    )
    .all(userId, ...postIds);
  const repostMap = new Map(repostRows.map((r) => [r.post_id, r]));

  const blockedIdList =
    blockMatchers.blockedUserIds.size > 0 && blockMatchers.blockedUserIds.size <= 200
      ? Array.from(blockMatchers.blockedUserIds)
      : [];
  const blockedIdFilter =
    blockedIdList.length > 0 ? ` AND user_id NOT IN (${blockedIdList.map(() => '?').join(', ')})` : '';
  const commentRows = db
    .prepare(
      `SELECT * FROM (
         SELECT *, ROW_NUMBER() OVER (PARTITION BY post_id ORDER BY created_at ASC, id ASC) AS rn
         FROM community_comments
         WHERE post_id IN (${placeholders})${blockedIdFilter}
       )
       WHERE rn <= ?
       ORDER BY created_at ASC, id ASC`
    )
    .all(...postIds, ...blockedIdList, PER_POST_CHILD_LIMIT);

  const commentsByPost = new Map();
  for (const c of commentRows) {
    if (isBlockedAuthor(blockMatchers, c.user_id, c.author_name)) continue;
    let list = commentsByPost.get(c.post_id);
    if (!list) {
      list = [];
      commentsByPost.set(c.post_id, list);
    }
    list.push({
      id: c.id,
      isOwner: c.user_id === userId,
      author: c.author_name,
      text: c.text,
      time: formatRelativeTime(c.created_at)
    });
  }

  return posts.map((p) => {
    const tInfo = thanksMap.get(p.id);
    const rInfo = repostMap.get(p.id);
    return {
      id: p.id,
      isOwner: p.user_id === userId,
      author: p.author_name,
      avatarColor: p.avatar_color,
      timeAgo: formatRelativeTime(p.created_at),
      createdAt: Number(p.created_at),
      category: p.category,
      title: p.title,
      text: p.text,
      image: p.image_url,
      thanks: tInfo ? Number(tInfo.cnt) : 0,
      thanked: tInfo ? Boolean(tInfo.thanked) : false,
      reposts: rInfo ? Number(rInfo.cnt) : 0,
      reposted: rInfo ? Boolean(rInfo.reposted) : false,
      comments: commentsByPost.get(p.id) || []
    };
  });
}

function getWellnessForUser(db, userId) {
  const p = db.prepare('SELECT * FROM health_pillars WHERE user_id = ?').get(userId);
  const historyStmt = db.prepare(
    'SELECT label, score FROM health_history WHERE user_id = ? AND period = ? ORDER BY sort_order DESC LIMIT ?'
  );
  const history = {
    Weekly: historyStmt.all(userId, 'Weekly', 7).reverse().map((r) => ({ label: r.label, val: Number(r.score) })),
    Monthly: historyStmt.all(userId, 'Monthly', 12).reverse().map((r) => ({ label: r.label, val: Number(r.score) })),
    Yearly: historyStmt.all(userId, 'Yearly', 8).reverse().map((r) => ({ label: r.label, val: Number(r.score) }))
  };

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
  COORD_GRID_STEP,
  formatRelativeTime,
  normalizeCoords,
  snapCoordToGrid,
  snapCoordsToGrid,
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
