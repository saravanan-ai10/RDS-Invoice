import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ymlitzvcocflhrgmcikf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltbGl0enZjb2NmbGhyZ21jaWtmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxNDAwNjQsImV4cCI6MjA5NzcxNjA2NH0.LOz1YVxZoFMWr-Ao0NMtVcF3AcHLwO_ALChWfwBi2FQ';
const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email: 'sparksflycleaning@gmail.com',
    password: 'Anbu@123'
  });
  
  const payload = {
    name: 'Test Client',
    contact_person: 'John Doe',
    address: '123 Test St'
  };
  
  const { error } = await supabase.from('customers').insert([payload]);
  console.log("Customer insert error:", error);
}

main();
