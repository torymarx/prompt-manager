const { createClient } = require('@supabase/supabase-js');
const client = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_ROLE_KEY || ''
);

async function check() {
  const { data: cols, error } = await client.from('prompts').select('*').limit(1);
  if (error) {
    console.log('ERROR:', error.message);
  } else if (cols && cols.length > 0) {
    console.log('COLUMNS:', Object.keys(cols[0]));
    console.log('IMAGE_URL TYPE:', typeof cols[0].image_url);
  } else {
    // If no data, try to get columns from another way
    const { data: info } = await client.rpc('get_table_schema', { table_name: 'prompts' }).catch(() => ({ data: null }));
    console.log('INFO:', info || 'No data in table');
  }
}
check();
