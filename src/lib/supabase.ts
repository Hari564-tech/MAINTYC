import { createClient } from '@supabase/supabase-js';

// Direct connection to Supabase to avoid proxy issues
const supabaseUrl = 'https://ylwrkjbwigvmrlnhtltu.supabase.co';
const supabaseAnonKey = 'sb_publishable_Q4V7D89op2D0yZpmGv3ywQ_FaTeK92v';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
