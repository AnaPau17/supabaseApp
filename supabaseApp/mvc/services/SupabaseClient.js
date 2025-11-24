import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = "https://arhiynrmenjelsbiqoja.supabase.co";
export const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFyaGl5bnJtZW5qZWxzYmlxb2phIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4NzU0NzEsImV4cCI6MjA3OTQ1MTQ3MX0.pRsJtTy4UEUlpE9eruPDt_uKHDwAZHvIYrcdbDVqTqc";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default supabase;
