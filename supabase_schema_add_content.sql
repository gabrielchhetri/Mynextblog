-- Add content column to drafts table to store Tiptap JSON state
ALTER TABLE drafts 
ADD COLUMN IF NOT EXISTS content JSONB DEFAULT '{}';

-- Optional: Add plain text body if needed for search, but JSONB is good for Tiptap
-- ADD COLUMN IF NOT EXISTS body TEXT;
