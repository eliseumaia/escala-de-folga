const { createClient } = require('@supabase/supabase-js');

async function run() {
  const supabaseUrl = 'https://esxhmgpsulcbgzlykdwy.supabase.co';
  const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzeGhtZ3BzdWxjYmd6bHlrZHd5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyMTY1NDAsImV4cCI6MjA4OTc5MjU0MH0.4mzwQaHD_E1dvsfMeps520W892N0_0njZv2zQOfziIY';
  
  const supabase = createClient(supabaseUrl, supabaseKey);
  
  const idsToDelete = [
    'abf369ea-c625-40c9-bf5e-c05bd009112b',
    'c7ea5c3a-1750-4525-8711-e7978215dbc2',
    'eb1f9671-7046-453d-bcbc-569ee770caa1',
    '144a2508-becd-4102-935c-0f97cb0be253',
    '9b63930c-7d0c-4f9c-a0bc-66a439903e60',
    '482a35b1-d363-4c3b-a4f4-4b1c4368c0f4'
  ];

  const { data, error } = await supabase.from('mensagens').delete().in('id', idsToDelete);
  if (error) {
    console.error(error);
  } else {
    console.log("Deleted test messages successfully.");
  }
}

run();
