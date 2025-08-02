import { supabase, isSupabaseConfigured } from "./supabase-client"
import type { Instructor, Photo, Achievement, Content } from "./supabase-client"

// Mock data for when Supabase is not configured
const mockInstructors: Instructor[] = [
  {
    id: 1,
    name: "Sensei John Smith",
    photo: "/placeholder.svg?height=300&width=300",
    description:
      "5th Dan Black Belt with over 20 years of experience in Kyokushin Karate. Specializes in kata and kumite training.",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 2,
    name: "Sensei Maria Rodriguez",
    photo: "/placeholder.svg?height=300&width=300",
    description: "4th Dan Black Belt and former national champion. Expert in self-defense and youth training programs.",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 3,
    name: "Sensei David Chen",
    photo: "/placeholder.svg?height=300&width=300",
    description: "3rd Dan Black Belt with expertise in traditional weapons training and meditation techniques.",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 4,
    name: "Sensei Lisa Johnson",
    photo: "/placeholder.svg?height=300&width=300",
    description: "2nd Dan Black Belt specializing in beginner classes and flexibility training for all ages.",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
]

const mockPhotos: Photo[] = [
  {
    id: 1,
    src: "/placeholder.svg?height=400&width=600",
    caption: "Students practicing kata during evening training session",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 2,
    src: "/placeholder.svg?height=400&width=600",
    caption: "Belt promotion ceremony - celebrating achievements",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 3,
    src: "/placeholder.svg?height=400&width=600",
    caption: "Sparring practice with protective gear",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 4,
    src: "/placeholder.svg?height=400&width=600",
    caption: "Group photo after successful tournament",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
]

const mockAchievements: Achievement[] = [
  {
    id: 1,
    title: "National Championship 2023",
    photo: "/placeholder.svg?height=300&width=400",
    description:
      "Our team won first place at the National Kyokushin Championship with 5 gold medals and 3 silver medals.",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 2,
    title: "International Seminar Success",
    photo: "/placeholder.svg?height=300&width=400",
    description: "Successfully hosted an international seminar with renowned Kyokushin masters from Japan.",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 3,
    title: "Youth Program Excellence Award",
    photo: "/placeholder.svg?height=300&width=400",
    description: "Recognized for outstanding youth development programs and community engagement initiatives.",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
]

// Instructors
export async function getInstructors(): Promise<Instructor[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return mockInstructors
  }

  try {
    const { data, error } = await supabase.from("instructors").select("*").order("created_at", { ascending: true })

    if (error) {
      console.error("Error fetching instructors:", error)
      return mockInstructors
    }
    return data || mockInstructors
  } catch (error) {
    console.error("Error fetching instructors:", error)
    return mockInstructors
  }
}

export async function createInstructor(
  instructor: Omit<Instructor, "id" | "created_at" | "updated_at">,
): Promise<Instructor> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase.from("instructors").insert([instructor]).select().single()

  if (error) {
    console.error("Error creating instructor:", error)
    throw error
  }
  return data
}

export async function updateInstructor(id: number, instructor: Partial<Instructor>): Promise<Instructor> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase
    .from("instructors")
    .update({ ...instructor, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single()

  if (error) {
    console.error("Error updating instructor:", error)
    throw error
  }
  return data
}

export async function deleteInstructor(id: number): Promise<void> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { error } = await supabase.from("instructors").delete().eq("id", id)

  if (error) {
    console.error("Error deleting instructor:", error)
    throw error
  }
}

// Photos
export async function getPhotos(): Promise<Photo[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return mockPhotos
  }

  try {
    const { data, error } = await supabase.from("photos").select("*").order("created_at", { ascending: true })

    if (error) {
      console.error("Error fetching photos:", error)
      return mockPhotos
    }
    return data || mockPhotos
  } catch (error) {
    console.error("Error fetching photos:", error)
    return mockPhotos
  }
}

export async function createPhoto(photo: Omit<Photo, "id" | "created_at" | "updated_at">): Promise<Photo> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase.from("photos").insert([photo]).select().single()

  if (error) {
    console.error("Error creating photo:", error)
    throw error
  }
  return data
}

export async function updatePhoto(id: number, photo: Partial<Photo>): Promise<Photo> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase
    .from("photos")
    .update({ ...photo, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single()

  if (error) {
    console.error("Error updating photo:", error)
    throw error
  }
  return data
}

export async function deletePhoto(id: number): Promise<void> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { error } = await supabase.from("photos").delete().eq("id", id)

  if (error) {
    console.error("Error deleting photo:", error)
    throw error
  }
}

// Achievements
export async function getAchievements(): Promise<Achievement[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return mockAchievements
  }

  try {
    const { data, error } = await supabase.from("achievements").select("*").order("created_at", { ascending: true })

    if (error) {
      console.error("Error fetching achievements:", error)
      return mockAchievements
    }
    return data || mockAchievements
  } catch (error) {
    console.error("Error fetching achievements:", error)
    return mockAchievements
  }
}

export async function createAchievement(
  achievement: Omit<Achievement, "id" | "created_at" | "updated_at">,
): Promise<Achievement> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase.from("achievements").insert([achievement]).select().single()

  if (error) {
    console.error("Error creating achievement:", error)
    throw error
  }
  return data
}

export async function updateAchievement(id: number, achievement: Partial<Achievement>): Promise<Achievement> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase
    .from("achievements")
    .update({ ...achievement, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single()

  if (error) {
    console.error("Error updating achievement:", error)
    throw error
  }
  return data
}

export async function deleteAchievement(id: number): Promise<void> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { error } = await supabase.from("achievements").delete().eq("id", id)

  if (error) {
    console.error("Error deleting achievement:", error)
    throw error
  }
}

// Content
export async function getContent(page: string): Promise<Content | null> {
  if (!isSupabaseConfigured() || !supabase) {
    // Return mock content based on page
    const mockContent = {
      "about-us": {
        story: `Kyokushin Karate Academy India (KKAI) was founded with a mission to preserve and teach the authentic spirit of Kyokushin Karate. Our academy stands as a beacon of traditional martial arts training, combining time-honored techniques with modern teaching methodologies.

Since our establishment, we have been dedicated to developing not just skilled martial artists, but individuals of strong character, discipline, and integrity. Our approach emphasizes the complete development of mind, body, and spirit through rigorous training and philosophical study.

At KKAI, we believe that Kyokushin Karate is more than just a fighting system - it's a way of life that teaches respect, perseverance, and the continuous pursuit of self-improvement. Our students learn to push beyond their perceived limitations and discover their true potential.`,
        mission: `To provide authentic Kyokushin Karate training that develops strong, confident, and disciplined individuals who contribute positively to their communities. We are committed to preserving the traditional values of Kyokushin while adapting our teaching methods to serve students of all ages and backgrounds in the modern world.`,
      },
      contacts: {
        email: "info@kkai.com",
        phone: "(555) 123-4567",
        address: "123 Dojo Street\nMartial Arts City, MA 12345\nUnited States",
        hours: "Monday - Friday: 6:00 PM - 9:00 PM\nSaturday: 9:00 AM - 12:00 PM\nSunday: 10:00 AM - 1:00 PM",
      },
    }

    const content = mockContent[page as keyof typeof mockContent]
    if (content) {
      return {
        id: 1,
        page,
        content,
        updated_at: "2024-01-01T00:00:00Z",
      }
    }
    return null
  }

  try {
    const { data, error } = await supabase.from("content").select("*").eq("page", page).single()

    if (error) {
      if (error.code === "PGRST116") {
        // No rows returned, return null
        return null
      }
      console.error("Error fetching content:", error)
      throw error
    }
    return data
  } catch (error) {
    console.error("Error fetching content:", error)
    return null
  }
}

export async function updateContent(page: string, content: any): Promise<Content> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase
    .from("content")
    .upsert({
      page,
      content,
      updated_at: new Date().toISOString(),
    })
    .select()
    .single()

  if (error) {
    console.error("Error updating content:", error)
    throw error
  }
  return data
}

// File upload to Supabase Storage
export async function uploadFile(file: File, bucket: string, path: string): Promise<string> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: "3600",
    upsert: true,
  })

  if (error) {
    console.error("Error uploading file:", error)
    throw error
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(bucket).getPublicUrl(data.path)

  return publicUrl
}

// Delete file from Supabase Storage
export async function deleteFile(bucket: string, path: string): Promise<void> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { error } = await supabase.storage.from(bucket).remove([path])

  if (error) {
    console.error("Error deleting file:", error)
    throw error
  }
}
