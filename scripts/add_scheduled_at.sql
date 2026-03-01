ALTER TABLE drafts 
ADD COLUMN IF NOT EXISTS scheduled_at TIMESTAMPTZ NULL;

-- Optional: Add an index for faster filtering by date
CREATE INDEX IF NOT EXISTS drafts_scheduled_at_idx ON drafts (scheduled_at);
