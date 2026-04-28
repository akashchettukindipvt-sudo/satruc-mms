import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qtzjdfaaaxmimwwdydxc.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0empkZmFhYXhtaW13d2R5ZHhjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY4MDgyNjUsImV4cCI6MjA5MjM4NDI2NX0.7ba6BE3f0OI_hjCR7C_t3LX41EVgESL3o93qYnyqxEw';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testRequestInsert() {
  console.log('Testing insert into requests...');
  const { data, error } = await supabase.from('requests').insert([{
    item_name: 'Test Item',
    qty: 1,
    requester_name: 'Antigravity Tester',
    department: 'Testing',
    status: 'Pending'
  }]);

  if (error) {
    console.error('Insert error:', error);
  } else {
    console.log('Insert success:', data);
  }
}

testRequestInsert();
