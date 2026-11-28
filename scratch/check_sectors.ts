import { createClient } from '@supabase/supabase-client'
import dotenv from 'dotenv'

dotenv.config()

const supabaseUrl = process.env.VITE_SUPABASE_URL || ''
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || ''
const supabase = createClient(supabaseUrl, supabaseKey)

async function checkSectors() {
  const { data, error } = await supabase
    .from('setores')
    .select('*')
  
  if (error) {
    console.error('Error fetching sectors:', error)
  } else {
    console.log('Sectors:', JSON.stringify(data, null, 2))
  }
}

checkSectors()
