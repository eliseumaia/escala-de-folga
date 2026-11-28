import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://esxhmgpsulcbgzlykdwy.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzeGhtZ3BzdWxjYmd6bHlrZHd5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyMTY1NDAsImV4cCI6MjA4OTc5MjU0MH0.4mzwQaHD_E1dvsfMeps520W892N0_0njZv2zQOfziIY'
const supabase = createClient(supabaseUrl, supabaseKey)

async function testLogin() {
  console.log('Testing login...')
  const { data, error } = await supabase
    .from('usuarios_gestao')
    .select('*')
  
  if (error) {
    console.error('Error fetching users:', error)
  } else {
    console.log('Users found:', data.length)
    if (data.length > 0) {
      console.log('First user username:', data[0].username)
    }
  }
}

testLogin()
