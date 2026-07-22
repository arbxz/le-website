import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !anonKey) {
  throw new Error(
    'Missing Supabase env vars. Copy .env.example to .env and fill in VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
  )
}

export const supabase = createClient(url, anonKey)

// Shape of the data we store — one question, two either/or choices.
export type Poll = {
  id: string
  question: string
  option_a: string
  option_b: string
  created_at: string
}

export type Vote = {
  id: string
  poll_id: string
  choice: 'a' | 'b'
  created_at: string
}
