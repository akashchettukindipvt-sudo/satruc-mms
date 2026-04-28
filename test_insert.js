import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qtzjdfaaaxmimwwdydxc.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0empkZmFhYXhtaW13d2R5ZHhjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY4MDgyNjUsImV4cCI6MjA5MjM4NDI2NX0.7ba6BE3f0OI_hjCR7C_t3LX41EVgESL3o93qYnyqxEw';

const supabase = createClient(supabaseUrl, supabaseKey);

const materials = [
  {
    id: 'P.8001',
    name: 'Enclosure - Top',
    category: 'TOP ENCLOSURE ASSEMBLY',
    stock: 5460,
    unit: "No's",
    min_stock: 0
  }
];

async function test() {
  console.log('Testing single insert...');
  const { data, error } = await supabase.from('inventory').insert(materials);
  if (error) {
    console.error('Insert error:', error);
  } else {
    console.log('Insert success:', data);
  }
}

test();
