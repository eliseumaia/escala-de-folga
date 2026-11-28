const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://esxhmgpsulcbgzlykdwy.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzeGhtZ3BzdWxjYmd6bHlrZHd5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyMTY1NDAsImV4cCI6MjA4OTc5MjU0MH0.4mzwQaHD_E1dvsfMeps520W892N0_0njZv2zQOfziIY';
const supabase = createClient(supabaseUrl, supabaseKey);

async function fixCorruptedEmployees() {
  console.log('--- Iniciando limpeza de dados corrompidos ---');
  
  // 1. Buscar todos os funcionários
  const { data: employees, error: fetchError } = await supabase
    .from('funcionarios')
    .select('id, nome, setor');

  if (fetchError) {
    console.error('Erro ao buscar funcionários:', fetchError);
    return;
  }

  console.log(`Total de funcionários encontrados: ${employees.length}`);

  let count = 0;
  for (const emp of employees) {
    // Verificar se o campo 'setor' parece um JSON
    if (emp.setor && emp.setor.trim().startsWith('{')) {
      try {
        const sectorObj = JSON.parse(emp.setor);
        const sectorName = sectorObj.NOME || sectorObj.nome;

        if (sectorName) {
          console.log(`Corrigindo ${emp.nome}: "${emp.setor}" -> "${sectorName}"`);
          
          const { error: updateError } = await supabase
            .from('funcionarios')
            .update({ setor: sectorName })
            .eq('id', emp.id);

          if (updateError) {
            console.error(`Erro ao atualizar ${emp.nome}:`, updateError);
          } else {
            count++;
          }
        }
      } catch (e) {
        console.error(`Erro ao processar JSON de ${emp.nome}:`, e.message);
      }
    }
  }

  console.log(`--- Limpeza concluída! ${count} registros corrigidos. ---`);
}

fixCorruptedEmployees();
