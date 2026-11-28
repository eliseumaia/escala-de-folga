const { createClient } = require('@supabase/supabase-js');

async function run() {
  const supabaseUrl = 'https://esxhmgpsulcbgzlykdwy.supabase.co';
  const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzeGhtZ3BzdWxjYmd6bHlrZHd5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyMTY1NDAsImV4cCI6MjA4OTc5MjU0MH0.4mzwQaHD_E1dvsfMeps520W892N0_0njZv2zQOfziIY';
  
  const supabase = createClient(supabaseUrl, supabaseKey);
  
  console.log('--- Mensagens Columns ---');
  let { data: msg_data, error: msg_err } = await supabase.from('mensagens').select().limit(1);
  if (msg_err) console.log(msg_err);
  else if (msg_data && msg_data.length > 0) {
    console.log(Object.keys(msg_data[0]));
    const { error: upd_err } = await supabase.from('mensagens').update({ departamento: 'SALÃO' }).eq('id', msg_data[0].id);
    if (upd_err) console.log("Update with departamento failed:", upd_err.message);
    else console.log("Update with departamento succeeded. 'departamento' column exists.");
  } else {
    console.log("No data in mensagens, inserting a dummy.");
    const { data, error: insert_err } = await supabase.from('mensagens').insert([{ texto: 'test', autor: 'test', loja: 'test', mes_ano: 'test', departamento: 'SALÃO' }]).select();
    if (insert_err) console.log("Insert with departamento failed:", insert_err.message);
    else {
      console.log("Insert with departamento succeeded.");
      if (data && data.length > 0) {
        await supabase.from('mensagens').delete().eq('id', data[0].id);
      }
    }
  }
  
  console.log('--- Funcionarios Columns ---');
  let { data: func_data, error: func_err } = await supabase.from('funcionarios').select().limit(1);
  if (func_err) console.log(func_err);
  else if (func_data && func_data.length > 0) {
    console.log(Object.keys(func_data[0]));
    const { error: upd_err } = await supabase.from('funcionarios').update({ ordem: 0 }).eq('id', func_data[0].id);
    if (upd_err) console.log("Update with ordem failed:", upd_err.message);
    else console.log("Update with ordem succeeded. 'ordem' column exists.");
  } else {
    console.log("No data in funcionarios.");
  }
}

run();
