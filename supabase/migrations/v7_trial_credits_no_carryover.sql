-- ============================================================
-- v7_trial_credits_no_carryover.sql
-- Fix: set_ltd_tier now only stacks credits when upgrading
-- between PAID tiers. Trial credits are wiped on first
-- real purchase (trial is a separate plan, not a subscription).
-- There is no free tier — users must purchase a plan.
--
-- Example: Trial user with 10 credits buys Starter →
--          gets exactly 150 credits (not 160)
-- Example: Starter user with 50 credits upgrades to Pro →
--          50 + 500 = 550 credits (stacked)
-- ============================================================

CREATE OR REPLACE FUNCTION set_ltd_tier(p_user_id UUID, p_tier TEXT)
RETURNS VOID AS $$
DECLARE
    v_new_credits INTEGER;
    v_current_tier TEXT;
BEGIN
    -- Determine how many credits the new tier grants
    v_new_credits := CASE p_tier
        WHEN 'starter_ltd' THEN 150
        WHEN 'pro_ltd' THEN 500
        WHEN 'agency_ltd' THEN 1500
        WHEN 'trial' THEN 17
        ELSE 0
    END;

    -- Look up the user's current tier
    SELECT subscription_tier INTO v_current_tier
    FROM profiles
    WHERE id = p_user_id;

    -- Only stack credits when upgrading between paid LTD tiers
    -- Trial and no-plan users get a clean start (their credits don't carry over)
    IF v_current_tier IN ('starter', 'starter_ltd', 'pro', 'pro_ltd', 'agency', 'agency_ltd') THEN
        -- Upgrading between paid tiers: ADD credits on top
        UPDATE profiles
        SET
            subscription_tier = p_tier,
            credits_monthly_limit = v_new_credits,
            credits_remaining = credits_remaining + v_new_credits,
            subscription_status = 'active',
            updated_at = NOW()
        WHERE id = p_user_id;
    ELSE
        -- First real purchase (from trial or no plan): SET credits
        UPDATE profiles
        SET
            subscription_tier = p_tier,
            credits_monthly_limit = v_new_credits,
            credits_remaining = v_new_credits,
            subscription_status = 'active',
            subscription_end = NULL,  -- Clear trial expiry
            updated_at = NOW()
        WHERE id = p_user_id;
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
