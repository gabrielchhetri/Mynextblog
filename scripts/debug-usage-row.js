
const { createClient } = require('@supabase/supabase-js');

// Config from .env.local
const SUPABASE_URL = 'https://lkjyssnbixkmrhzalfmm.supabase.co';
const SUPABASE_SERVICE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxranlzc25iaXhrbXJoemFsZm1tIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NzgxMDkyNywiZXhwIjoyMDgzMzg2OTI3fQ._EtoZvVdnLHaRbDIGQwr5b2tgoiA_dGAS9Z-nuXmcVw';

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

async function inspectUsage() {
    const USER_ID = '56122e67-ed2c-43ef-8977-f5d514137563';
    console.log(`Inspecting usage for user ${USER_ID}...`);

    const { data: usage, error } = await supabase
        .from('usage_limits')
        .select('*')
        .eq('user_id', USER_ID);

    if (error) {
        console.error('Error:', error);
    } else {
        console.log('Found rows:', usage.length);
        console.log(JSON.stringify(usage, null, 2));
    }
}

inspectUsage();
