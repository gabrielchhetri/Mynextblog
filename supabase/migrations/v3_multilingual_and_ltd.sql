-- V3 Update: Multilingual Support & LTD Credit System Alignemnt

-- 1. Multilingual Support
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS preferred_language TEXT DEFAULT 'en' 
CHECK (preferred_language IN ('en', 'es', 'fr', 'de', 'pt-br', 'hi'));

-- 2. Update Subscription Tiers for LTD V3
-- Note: 'free' will be used for users before $1 trial or after trial expiry if not upgraded.
ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_subscription_tier_check;
ALTER TABLE profiles ADD CONSTRAINT profiles_subscription_tier_check 
CHECK (subscription_tier IN ('free', 'trial', 'starter_ltd', 'pro_ltd', 'agency_ltd', 'pro_monthly', 'agency_monthly'));

-- 3. Transition to Dodo Payments (LTD Primary MoR)
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS dodo_customer_id TEXT,
ADD COLUMN IF NOT EXISTS dodo_subscription_id TEXT;

-- 4. Credit System Defaults for V3
-- Update existing users or set defaults for new users
-- (This logic will be handled in the signup trigger and subscription webhook)

-- 5. Helper Function to set LTD limits
CREATE OR REPLACE FUNCTION set_ltd_tier(p_user_id UUID, p_tier TEXT)
RETURNS VOID AS $$
BEGIN
  UPDATE profiles 
  SET 
    subscription_tier = p_tier,
    credits_monthly_limit = CASE p_tier
      WHEN 'starter_ltd' THEN 150
      WHEN 'pro_ltd' THEN 500
      WHEN 'agency_ltd' THEN 1500
      WHEN 'trial' THEN 17
      ELSE 10
    END,
    -- Also refresh remaining credits if it's an upgrade
    credits_remaining = CASE p_tier
      WHEN 'starter_ltd' THEN 150
      WHEN 'pro_ltd' THEN 500
      WHEN 'agency_ltd' THEN 1500
      WHEN 'trial' THEN 17
      ELSE 10
    END
  WHERE id = p_user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
