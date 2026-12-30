import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseKey = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
  import.meta.env.VITE_SUPABASE_ANON_KEY
)?.trim();

const hasPlaceholder =
  !supabaseUrl ||
  !supabaseKey ||
  supabaseUrl.includes('YOUR_PROJECT_REF') ||
  supabaseKey.includes('YOUR_SUPABASE_ANON') ||
  supabaseKey.includes('YOUR_SUPABASE_PUBLISHABLE');

export const isSupabaseConfigured = Boolean(!hasPlaceholder);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export function requireSupabase(): SupabaseClient {
  if (!supabase) {
    throw new Error(
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY (or VITE_SUPABASE_ANON_KEY) in frontend/.env.local or Vercel Environment Variables.'
    );
  }
  return supabase;
}
