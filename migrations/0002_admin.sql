-- The private admin page at /admin (worker/admin.ts)
CREATE TABLE IF NOT EXISTS clients (
  id TEXT PRIMARY KEY,
  version INTEGER NOT NULL DEFAULT 1,
  data TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS inquiries (
  id TEXT PRIMARY KEY,
  received_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  data TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS settings (
  name TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- Emailed sign-in links ('link') and signed-in browsers ('session'). Only a hash of each key is kept.
CREATE TABLE IF NOT EXISTS signins (
  hash TEXT PRIMARY KEY,
  kind TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
