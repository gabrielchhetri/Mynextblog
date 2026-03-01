const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkColumns() {
    console.log('Checking columns for drafts table...');

    // Checking via an insert/error method or just assuming based on previous knowledge?
    // Best way with unknown schema permissions is often just trying to select the column.

    const { data, error } = await supabase
        .from('drafts')
        .select('scheduled_at')
        .limit(1);

    if (error) {
        console.log('Error selecting scheduled_at:', error.code, error.message);
        console.log('Column likely missing.');
    } else {
        console.log('Column scheduled_at exists.');
    }
}

checkColumns();
