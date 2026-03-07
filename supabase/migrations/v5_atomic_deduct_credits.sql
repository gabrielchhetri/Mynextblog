-- ============================================================
-- v5_atomic_deduct_credits.sql
-- Fix: S3 — Make deduct_credits truly atomic to prevent race
-- conditions where concurrent requests both pass the credit
-- check before either deducts.
-- ============================================================

-- Replace the two-step SELECT+UPDATE with a single atomic UPDATE
-- that includes the balance check in the WHERE clause.
CREATE OR REPLACE FUNCTION deduct_credits(p_user_id UUID, p_amount INTEGER)
RETURNS BOOLEAN AS $$
BEGIN
  UPDATE profiles
  SET credits_remaining = credits_remaining - p_amount,
      updated_at = NOW()
  WHERE id = p_user_id
    AND credits_remaining >= p_amount;

  -- FOUND is TRUE only if the UPDATE matched a row (i.e., sufficient credits)
  RETURN FOUND;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
