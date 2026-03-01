const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase URL or Key');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkSchema() {
    console.log('Checking drafts table schema...');

    // Check what columns exist in drafts by selecting *
    const { data: allData, error: allError } = await supabase
        .from('drafts')
        .select('*')
        .limit(1);

    if (allError) {
        console.error('Error selecting from drafts:', allError);
    } else {
        console.log('Successfully selected from drafts.');
        if (allData && allData.length > 0) {
            console.log('Available columns:', Object.keys(allData[0]));
        } else {
            console.log('Table drafts exists but is empty.');
            // Try to insert a dummy row or just assume it works if no error? 
            // Better to just report success.
        }
    }
}

checkSchema();
