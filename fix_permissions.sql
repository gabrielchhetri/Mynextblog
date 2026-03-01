-- The usage_limits table has RLS (Row Level Security) enabled.
-- However, it is missing a policy to allow users to READ their own data.
-- This is why the app receives "null" (0 credits) even though the data exists.

-- Run this command in your Supabase Dashboard -> SQL Editor:

CREATE POLICY "Users can view own usage limits" 
ON usage_limits 
FOR SELECT 
USING (auth.uid() = user_id);
