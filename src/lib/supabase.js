import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Supabase's anon key is intended for browser use. Never put a service-role key here.
export const supabase = url && anonKey ? createClient(url, anonKey) : null;
export const isSupabaseConfigured = Boolean(supabase);

export async function signInWithEmail(email, password) {
  if (!supabase) throw new Error('Add the Supabase URL and anon key to your environment first.');
  return supabase.auth.signInWithPassword({ email, password });
}

export async function signUpWithEmail(email, password, profile = {}) {
  if (!supabase) throw new Error('Add the Supabase URL and anon key to your environment first.');
  return supabase.auth.signUp({ email, password, options: { data: profile } });
}

export async function signOut() {
  if (!supabase) return;
  return supabase.auth.signOut();
}
