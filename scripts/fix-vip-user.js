
const { createClient } = require('@supabase/supabase-js');

// Config from .env.local
const SUPABASE_URL = 'https://lkjyssnbixkmrhzalfmm.supabase.co';
const SUPABASE_SERVICE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxranlzc25iaXhrbXJoemFsZm1tIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NzgxMDkyNywiZXhwIjoyMDgzMzg2OTI3fQ._EtoZvVdnLHaRbDIGQwr5b2tgoiA_dGAS9Z-nuXmcVw';

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

async function fixUser() {
    const USER_ID = '56122e67-ed2c-43ef-8977-f5d514137563';
    console.log(`Fixing user ${USER_ID}...`);

    // 1. Update Profile (ONLY TIER, no credits columns yet)
    const { error: profileError } = await supabase
        .from('profiles')
        .update({
            subscription_tier: 'enterprise',
            subscription_status: 'active'
        })
        .eq('id', USER_ID);

    if (profileError) console.error('Profile Update Error:', profileError);
    else console.log('Profile updated to Enterprise.');

    // 2. Update Usage Limits (Legacy Columns only)
    const { data: latestUsage } = await supabase
        .from('usage_limits')
        .select('*')
        .eq('user_id', USER_ID)
        .order('period_start', { ascending: false })
        .limit(1)
        .single();

    if (latestUsage) {
        console.log('Found existing usage row, updating legacy limits...', latestUsage.id);
        const { error: updateError } = await supabase
            .from('usage_limits')
            .update({
                posts_limit: 5000,
                images_limit: 5000,
                posts_generated: 0
            })
            .eq('id', latestUsage.id);
        if (updateError) console.error('Usage Update Error:', updateError);
        else console.log('Legacy Usage limits updated (posts_limit=5000).');
    } else {
        console.log('No usage row found, creating new one...');
        const { error: insertError } = await supabase
            .from('usage_limits')
            .insert({
                user_id: USER_ID,
                posts_limit: 5000,
                images_limit: 5000,
                posts_generated: 0,
                period_start: new Date().toISOString(),
                period_end: new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString()
            });
        if (insertError) console.error('Usage Insert Error:', insertError);
        else console.log('New usage row created (posts_limit=5000).');
    }
}

fixUser();
