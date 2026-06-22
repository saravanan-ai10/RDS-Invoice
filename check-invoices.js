import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ymlitzvcocflhrgmcikf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltbGl0enZjb2NmbGhyZ21jaWtmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxNDAwNjQsImV4cCI6MjA5NzcxNjA2NH0.LOz1YVxZoFMWr-Ao0NMtVcF3AcHLwO_ALChWfwBi2FQ';
const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
  const cols = ['services', 'items', 'invoice_items', 'line_items'];
  for (const c of cols) {
    const { error } = await supabase.from('invoices').select(c).limit(1);
    if (!error) {
      console.log(`Column ${c} EXISTS!`);
    } else {
      console.log(`Column ${c} error:`, error.message);
    }
  }
}

main();
