-- Daily totals only. Nothing here identifies a visitor.
CREATE TABLE IF NOT EXISTS counts (
  day TEXT NOT NULL,
  name TEXT NOT NULL,
  path TEXT NOT NULL,
  source TEXT NOT NULL,
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, name, path, source)
);
