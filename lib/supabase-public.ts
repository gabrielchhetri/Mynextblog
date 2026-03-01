import { createClient } from '@supabase/supabase-js'

// Client for public/static access (no cookies/auth)
export const supabasePublic = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
