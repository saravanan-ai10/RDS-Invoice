import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ymlitzvcocflhrgmcikf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltbGl0enZjb2NmbGhyZ21jaWtmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxNDAwNjQsImV4cCI6MjA5NzcxNjA2NH0.LOz1YVxZoFMWr-Ao0NMtVcF3AcHLwO_ALChWfwBi2FQ';
const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email: 'sparksflycleaning@gmail.com',
    password: 'Anbu@123'
  });
  
  if (authError) {
    console.log("Login failed:", authError.message);
    return;
  }
  
  const payload = {
    company_name: 'Sparksfly O&G Pte Ltd',
    email: 'sparksflycleaning@gmail.com',
  };
  
  const { data, error } = await supabase.from('profile').insert([payload]);
  console.log("Insert result:", error ? error.message : "Success!");
}

main();
