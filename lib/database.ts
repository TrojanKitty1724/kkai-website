import { supabase } from "./supabase"
import type { Instructor, Photo, Achievement, Content } from "./supabase"

// Instructors
export async function getInstructors() {
  const { data, error } = await supabase.from("instructors").select("*").order("created_at", { ascending: true })

  if (error) throw error
  return data as Instructor[]
}

export async function createInstructor(instructor: Omit<Instructor, "id" | "created_at" | "updated_at">) {
  const { data, error } = await supabase.from("instructors").insert([instructor]).select()

  if (error) throw error
  return data[0] as Instructor
}

export async function updateInstructor(id: number, instructor: Partial<Instructor>) {
  const { data, error } = await supabase
    .from("instructors")
    .update({ ...instructor, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()

  if (error) throw error
  return data[0] as Instructor
}

export async function deleteInstructor(id: number) {
  const { error } = await supabase.from("instructors").delete().eq("id", id)

  if (error) throw error
}

// Photos
export async function getPhotos() {
  const { data, error } = await supabase.from("photos").select("*").order("created_at", { ascending: true })

  if (error) throw error
  return data as Photo[]
}

export async function createPhoto(photo: Omit<Photo, "id" | "created_at" | "updated_at">) {
  const { data, error } = await supabase.from("photos").insert([photo]).select()

  if (error) throw error
  return data[0] as Photo
}

export async function updatePhoto(id: number, photo: Partial<Photo>) {
  const { data, error } = await supabase
    .from("photos")
    .update({ ...photo, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()

  if (error) throw error
  return data[0] as Photo
}

export async function deletePhoto(id: number) {
  const { error } = await supabase.from("photos").delete().eq("id", id)

  if (error) throw error
}

// Achievements
export async function getAchievements() {
  const { data, error } = await supabase.from("achievements").select("*").order("created_at", { ascending: true })

  if (error) throw error
  return data as Achievement[]
}

export async function createAchievement(achievement: Omit<Achievement, "id" | "created_at" | "updated_at">) {
  const { data, error } = await supabase.from("achievements").insert([achievement]).select()

  if (error) throw error
  return data[0] as Achievement
}

export async function updateAchievement(id: number, achievement: Partial<Achievement>) {
  const { data, error } = await supabase
    .from("achievements")
    .update({ ...achievement, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()

  if (error) throw error
  return data[0] as Achievement
}

export async function deleteAchievement(id: number) {
  const { error } = await supabase.from("achievements").delete().eq("id", id)

  if (error) throw error
}

// Content
export async function getContent(page: string) {
  const { data, error } = await supabase.from("content").select("*").eq("page", page).single()

  if (error) throw error
  return data as Content
}

export async function updateContent(page: string, content: any) {
  const { data, error } = await supabase
    .from("content")
    .update({ content, updated_at: new Date().toISOString() })
    .eq("page", page)
    .select()

  if (error) throw error
  return data[0] as Content
}
