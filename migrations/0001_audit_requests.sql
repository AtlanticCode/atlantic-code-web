-- Free website audits: one row per accepted request.
CREATE TABLE audit_requests (
  host TEXT PRIMARY KEY,
  month TEXT NOT NULL,
  slot INTEGER NOT NULL,
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  email TEXT NOT NULL,
  locale TEXT NOT NULL,
  marketing INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  UNIQUE (month, slot)
);
