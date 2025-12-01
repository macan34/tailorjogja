import { createClient } from '@supabase/supabase-js';

// Ambil dari environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validasi - pastikan env variables sudah diset
if (!supabaseUrl || !supabaseKey) {
  console.error('❌ ERROR: Supabase credentials tidak ditemukan!');
  console.error('Pastikan file .env sudah dibuat dengan format:');
  console.error('VITE_SUPABASE_URL=your-url');
  console.error('VITE_SUPABASE_ANON_KEY=your-key');
  throw new Error('Missing Supabase credentials');
}

console.log('✅ Supabase configured:', supabaseUrl);

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  }
});