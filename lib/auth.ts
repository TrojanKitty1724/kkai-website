import { supabase, isSupabaseConfigured } from "./supabase-client"

export async function signIn(email: string, password: string) {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Authentication not configured")
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    throw error
  }

  return data
}

export async function signOut() {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Authentication not configured")
  }

  const { error } = await supabase.auth.signOut()

  if (error) {
    throw error
  }
}

export async function getCurrentUser() {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Authentication not configured")
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error) {
    throw error
  }

  return user
}

export async function createAdminUser(email: string, password: string) {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Authentication not configured")
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })

  if (error) {
    throw error
  }

  return data
}

export async function updatePassword(newPassword: string) {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Authentication not configured")
  }

  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  })

  if (error) {
    throw error
  }

  return data
}
