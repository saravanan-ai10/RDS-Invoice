import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ymlitzvcocflhrgmcikf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltbGl0enZjb2NmbGhyZ21jaWtmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxNDAwNjQsImV4cCI6MjA5NzcxNjA2NH0.LOz1YVxZoFMWr-Ao0NMtVcF3AcHLwO_ALChWfwBi2FQ';
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkCol(col) {
  const { error } = await supabase.from('profile').select(col).limit(1);
  if (error) {
    console.log(`Column ${col} error:`, error.message);
  } else {
    console.log(`Column ${col} EXISTS!`);
  }
}

async function main() {
  const cols = ['id', 'user_id', 'owner_id', 'uid', 'auth_id', 'profile_id', 'account_id', 'created_by'];
  for (const c of cols) {
    await checkCol(c);
  }
}

main();
