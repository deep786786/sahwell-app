const fs = require('node:fs');
const path = require('node:path');
const { createApp } = require('./app');

// Load .env if present (without external dotenv dependency)
const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  try {
    if (typeof process.loadEnvFile === 'function') {
      process.loadEnvFile(envPath);
    } else {
      const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eq = trimmed.indexOf('=');
        if (eq > 0) {
          const key = trimmed.slice(0, eq).trim();
          const val = trimmed.slice(eq + 1).trim();
          if (!(key in process.env)) process.env[key] = val;
        }
      }
    }
  } catch {
    // Ignore malformed .env
  }
}

const PORT = Number(process.env.PORT || 3000);
const PRUNE_INTERVAL_MS = 15 * 60 * 1000;
const { app, db, pruneExpired } = createApp();

try {
  pruneExpired();
} catch (err) {
  console.error('[Prune] Initial expired data cleanup failed:', err);
}

const pruneTimer = setInterval(() => {
  try {
    pruneExpired();
  } catch (err) {
    console.error('[Prune] Periodic expired data cleanup failed:', err);
  }
}, PRUNE_INTERVAL_MS);
pruneTimer.unref();

const server = app.listen(PORT, () => {
  console.log(`Sahwell full-stack server running at http://localhost:${PORT}`);
});

let shuttingDown = false;
function gracefulShutdown(signal, exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  clearInterval(pruneTimer);
  console.log(`Received ${signal}, closing HTTP server and SQLite WAL...`);
  server.close(() => {
    try {
      db.exec('PRAGMA wal_checkpoint(TRUNCATE);');
      db.close();
    } catch (err) {
      console.error('Error closing database:', err);
    }
    process.exit(exitCode);
  });
  if (typeof server.closeIdleConnections === 'function') {
    server.closeIdleConnections();
  }
  setTimeout(() => {
    if (typeof server.closeAllConnections === 'function') {
      server.closeAllConnections();
    }
    try {
      db.exec('PRAGMA wal_checkpoint(TRUNCATE);');
      db.close();
    } catch (err) {
      console.error('Error closing database during forced shutdown:', err);
    }
    process.exit(1);
  }, 5000).unref();
}

process.on('unhandledRejection', (reason) => {
  console.error('[UnhandledRejection]', reason);
});

process.on('uncaughtException', (err) => {
  console.error('[UncaughtException]', err);
  gracefulShutdown('uncaughtException', 1);
});

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
