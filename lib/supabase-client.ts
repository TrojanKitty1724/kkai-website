import { createClient } from "@supabase/supabase-js"

// Check if Supabase environment variables are available
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Only create client if environment variables are available
export const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null

// Database types
export interface Instructor {
  id: number
  name: string
  photo: string
  description: string
  created_at: string
  updated_at: string
}

export interface Photo {
  id: number
  src: string
  caption: string
  created_at: string
  updated_at: string
}

export interface Achievement {
  id: number
  title: string
  photo: string
  description: string
  created_at: string
  updated_at: string
}

export interface Content {
  id: number
  page: string
  content: any
  updated_at: string
}

export interface AdminUser {
  id: string
  email: string
  created_at: string
}

// Check if Supabase is configured
export const isSupabaseConfigured = () => {
  return !!(supabaseUrl && supabaseAnonKey)
}
