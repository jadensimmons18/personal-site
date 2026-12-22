import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

/** The connection to the database, or null until .env.local is filled in. */
export const supabase = url && key ? createClient(url, key, { auth: { flowType: 'pkce' } }) : null
