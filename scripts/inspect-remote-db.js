
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://lkjyssnbixkmrhzalfmm.supabase.co';
const SUPABASE_SERVICE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxranlzc25iaXhrbXJoemFsZm1tIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NzgxMDkyNywiZXhwIjoyMDgzMzg2OTI3fQ._EtoZvVdnLHaRbDIGQwr5b2tgoiA_dGAS9Z-nuXmcVw';

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

async function inspect() {
    console.log('Inspecting Remote DB...');

    // Check one row of profiles
    const { data: profile, error: pErr } = await supabase
        .from('profiles')
        .select('*')
        .limit(1);

    if (pErr) console.error('Profile Select Error:', pErr);
    else if (profile.length > 0) console.log('Profile keys:', Object.keys(profile[0]));
    else console.log('Profile table empty or no access');

    // Check one row of usage_limits
    const { data: usage, error: uErr } = await supabase
        .from('usage_limits')
        .select('*')
        .limit(1);

    if (uErr) console.error('Usage Select Error:', uErr);
    else if (usage.length > 0) console.log('Usage keys:', Object.keys(usage[0]));
    else console.log('Usage table empty or no access');
}

inspect();
