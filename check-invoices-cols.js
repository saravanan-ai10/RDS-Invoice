import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ymlitzvcocflhrgmcikf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltbGl0enZjb2NmbGhyZ21jaWtmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxNDAwNjQsImV4cCI6MjA5NzcxNjA2NH0.LOz1YVxZoFMWr-Ao0NMtVcF3AcHLwO_ALChWfwBi2FQ';
const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
  const { data, error } = await supabase.from('invoices').select('*').limit(1);
  if (data && data.length > 0) {
    console.log("Columns:", Object.keys(data[0]));
  } else if (error) {
    console.log("Error:", error);
  } else {
    // If empty, insert a dummy and get error
    const { error: insertError } = await supabase.from('invoices').insert({ asdf: 1 });
    console.log("Insert error to see cols:", insertError);
  }
}

main();
