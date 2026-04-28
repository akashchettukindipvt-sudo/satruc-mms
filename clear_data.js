import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

const envPath = path.resolve(process.cwd(), '.env');
const envContent = fs.readFileSync(envPath, 'utf8');
const env = Object.fromEntries(
  envContent.split('\n').filter(line => line.includes('=')).map(line => line.split('='))
);

const supabase = createClient(
  env.VITE_SUPABASE_URL.trim(),
  env.VITE_SUPABASE_ANON_KEY.trim()
);

async function clearData() {
  console.log("Clearing requests table...");
  const { error } = await supabase.from('requests').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  
  if (error) {
    console.error("Error clearing requests:", error.message);
  } else {
    console.log("Successfully cleared all requests.");
  }

  console.log("Clearing notifications table...");
  const { error: notifError } = await supabase.from('notifications').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  
  if (notifError) {
    console.error("Error clearing notifications:", notifError.message);
  } else {
    console.log("Successfully cleared all notifications.");
  }
}

clearData();
