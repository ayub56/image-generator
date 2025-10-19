import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wovsfitmzgycasfklwrl.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndvdnNmaXRtemd5Y2FzZmtsd3JsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3OTA3MjMsImV4cCI6MjA3NjM2NjcyM30.iBr0AYWgC93gQXhA798xU-yOqv2TNgpQHxF8_kb0Ifw';

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Supabase URL and Anon Key must be provided.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);