-- ============================================================
-- v6_upgrade_stacks_credits.sql
-- Fix: set_ltd_tier now ADDS new tier credits on top of existing
-- balance instead of replacing them. This ensures upgrades
-- preserve the user's remaining credits.
--
-- Example: Starter user with 50 credits upgrades to Pro →
--          50 + 500 = 550 credits (not 500)
-- ============================================================

-- Replace the old set_ltd_tier function that overwrote credits
CREATE OR REPLACE FUNCTION set_ltd_tier(p_user_id UUID, p_tier TEXT)
RETURNS VOID AS $$
DECLARE
    v_new_credits INTEGER;
BEGIN
    -- Determine how many credits the new tier grants
    v_new_credits := CASE p_tier
        WHEN 'starter_ltd' THEN 150
        WHEN 'pro_ltd' THEN 500
        WHEN 'agency_ltd' THEN 1500
        WHEN 'trial' THEN 17
        ELSE 10
    END;

    -- Update tier and monthly limit
    UPDATE profiles
    SET
        subscription_tier = p_tier,
        credits_monthly_limit = v_new_credits,
        -- ADD credits on top of existing balance (not replace)
        credits_remaining = credits_remaining + v_new_credits,
        subscription_status = 'active',
        updated_at = NOW()
    WHERE id = p_user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
