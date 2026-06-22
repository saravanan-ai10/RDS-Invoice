import fs from 'fs';

const supabaseUrl = 'https://ymlitzvcocflhrgmcikf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltbGl0enZjb2NmbGhyZ21jaWtmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxNDAwNjQsImV4cCI6MjA5NzcxNjA2NH0.LOz1YVxZoFMWr-Ao0NMtVcF3AcHLwO_ALChWfwBi2FQ';

async function main() {
  const res = await fetch(`${supabaseUrl}/rest/v1/?apikey=${supabaseKey}`);
  const data = await res.json();
  fs.writeFileSync('schema.json', JSON.stringify(data, null, 2));
  console.log("Schema saved to schema.json");
}

main();
