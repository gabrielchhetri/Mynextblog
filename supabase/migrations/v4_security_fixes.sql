-- ============================================================
-- v4_security_fixes.sql
-- Fixes: C-3 (atomic credit RPC), H-3 (RLS policies),
--        M-5 (is_admin column + policy)
-- ============================================================

-- C-3: Atomic credit addition RPC (prevents race condition in webhook)
-- Use this instead of read→add→write pattern
CREATE OR REPLACE FUNCTION add_credits(p_user_id UUID, p_amount INTEGER)
RETURNS void AS $$
BEGIN
  UPDATE profiles
  SET credits_remaining = credits_remaining + p_amount,
      updated_at = NOW()
  WHERE id = p_user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- H-3: Ensure RLS is enabled and add policies for generated_images
ALTER TABLE generated_images ENABLE ROW LEVEL SECURITY;

-- Drop if exists to allow re-running
DROP POLICY IF EXISTS "Users can manage own images" ON generated_images;

CREATE POLICY "Users can manage own images" ON generated_images
  FOR ALL USING (auth.uid() = user_id);

-- H-3: Ensure RLS is enabled and add policies for publish_history
-- (publish_history has no user_id; access via draft ownership)
ALTER TABLE publish_history ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can manage own publish history" ON publish_history;

CREATE POLICY "Users can manage own publish history" ON publish_history
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM drafts
      WHERE drafts.id = publish_history.draft_id
        AND drafts.user_id = auth.uid()
    )
  );

-- M-5: Add is_admin column to replace hardcoded email in RLS policies
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS is_admin BOOLEAN DEFAULT false;

-- M-5: Update competitors table policy to use is_admin flag
DROP POLICY IF EXISTS "Competitors are viewable by everyone" ON competitors;
DROP POLICY IF EXISTS "Competitors are manageable by admin" ON competitors;

CREATE POLICY "Competitors are viewable by everyone" ON competitors
  FOR SELECT USING (true);

CREATE POLICY "Competitors are manageable by admin" ON competitors
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true)
  );

-- After running this migration, manually set the admin user:
-- UPDATE profiles SET is_admin = true WHERE email = 'admin@mynextblog.com';
