import { Client } from 'pg';

const client = new Client({
  connectionString: 'postgresql://postgres:Akki%401711pink@db.ymlitzvcocflhrgmcikf.supabase.co:5432/postgres'
});

async function run() {
  await client.connect();
  const res = await client.query(`
    SELECT column_name, data_type 
    FROM information_schema.columns 
    WHERE table_name = 'profile';
  `);
  console.log(res.rows);
  await client.end();
}
run();
