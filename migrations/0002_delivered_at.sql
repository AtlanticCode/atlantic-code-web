-- Set by hand when the report is sent: the data is deleted one year later.
ALTER TABLE audit_requests ADD COLUMN delivered_at TEXT;
