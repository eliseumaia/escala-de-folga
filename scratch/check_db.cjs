const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

async function run() {
  const content = fs.readFileSync('c:/Users/torop/OneDrive/Área de Trabalho/Escala de Folga/src/lib/supabase.ts', 'utf-8');
  const urlMatch = content.match(/supabaseUrl\s*=\s*['"]([^'"]+)['"]/);
  const keyMatch = content.match(/supabaseKey\s*=\s*['"]([^'"]+)['"]/);
  
  if (!urlMatch || !keyMatch) {
    console.log("Could not find supabase credentials");
    return;
  }
  
  const supabase = createClient(urlMatch[1], keyMatch[1]);
  
  // Try to query a row from mensagens
  console.log('--- Mensagens Columns ---');
  let { data: msg_data, error: msg_err } = await supabase.from('mensagens').select().limit(1);
  if (msg_err) console.log(msg_err);
  else if (msg_data && msg_data.length > 0) {
    console.log(Object.keys(msg_data[0]));
  } else {
    console.log("No data in mensagens, let's insert a dummy to check if it accepts 'departamento'.");
    const { error: insert_err } = await supabase.from('mensagens').insert([{ texto: 'test', autor: 'test', loja: 'test', mes_ano: 'test', departamento: 'SALÃO' }]);
    if (insert_err) console.log("Insert with departamento failed:", insert_err.message);
    else console.log("Insert with departamento succeeded.");
  }
  
  // Try to query a row from funcionarios
  console.log('--- Funcionarios Columns ---');
  let { data: func_data, error: func_err } = await supabase.from('funcionarios').select().limit(1);
  if (func_err) console.log(func_err);
  else if (func_data && func_data.length > 0) {
    console.log(Object.keys(func_data[0]));
    const { error: upd_err } = await supabase.from('funcionarios').update({ ordem: 0 }).eq('id', func_data[0].id);
    if (upd_err) console.log("Update with ordem failed:", upd_err.message);
    else console.log("Update with ordem succeeded. 'ordem' exists or Supabase ignores it? (Supabase returns error if column doesn't exist)");
  } else {
    console.log("No data in funcionarios.");
  }

  // Also check if we can insert 'departamento' into mensagens if it already has rows
  if (msg_data && msg_data.length > 0) {
    const { error: upd_err } = await supabase.from('mensagens').update({ departamento: 'SALÃO' }).eq('id', msg_data[0].id);
    if (upd_err) console.log("Update with departamento failed:", upd_err.message);
    else console.log("Update with departamento succeeded. 'departamento' exists or Supabase ignores it.");
  }

}

run();
