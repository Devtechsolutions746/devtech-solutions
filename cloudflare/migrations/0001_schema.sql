CREATE TABLE IF NOT EXISTS submissions (
  id TEXT PRIMARY KEY NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('enquiry', 'application', 'estimate')),
  email TEXT NOT NULL,
  payload TEXT NOT NULL,
  created_at TEXT NOT NULL
) STRICT;

CREATE INDEX IF NOT EXISTS submissions_kind_created_at
  ON submissions (kind, created_at DESC);

CREATE TABLE IF NOT EXISTS subscribers (
  email TEXT PRIMARY KEY NOT NULL COLLATE NOCASE,
  created_at TEXT NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS api_rate_limits (
  client_hash TEXT PRIMARY KEY NOT NULL,
  window_start INTEGER NOT NULL,
  request_count INTEGER NOT NULL
) STRICT;
