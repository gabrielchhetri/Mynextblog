-- v8: Add featured_image column to drafts table
-- Stores the URL of the AI-generated featured image for blog posts

ALTER TABLE drafts ADD COLUMN IF NOT EXISTS featured_image TEXT;

-- Add content column if it doesn't exist (some older schemas used content_blocks instead)
-- This is a TEXT column that stores markdown/HTML content directly
ALTER TABLE drafts ADD COLUMN IF NOT EXISTS content TEXT;

-- Add workspace_id column if it doesn't exist (for multi-workspace support)
ALTER TABLE drafts ADD COLUMN IF NOT EXISTS workspace_id UUID;
