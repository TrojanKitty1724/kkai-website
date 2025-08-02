import type { MetadataRoute } from "next"
import { getInstructors, getPhotos, getAchievements } from "@/lib/database-operations"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kkai.com"

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/instructors`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/photos`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/achievements`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contacts`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
  ]

  try {
    // Dynamic pages based on database content
    const [instructors, photos, achievements] = await Promise.all([getInstructors(), getPhotos(), getAchievements()])

    const dynamicPages = [
      ...instructors.map((instructor) => ({
        url: `${baseUrl}/instructors/${instructor.id}`,
        lastModified: new Date(instructor.updated_at),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
      ...photos.map((photo) => ({
        url: `${baseUrl}/photos/${photo.id}`,
        lastModified: new Date(photo.updated_at),
        changeFrequency: "monthly" as const,
        priority: 0.5,
      })),
      ...achievements.map((achievement) => ({
        url: `${baseUrl}/achievements/${achievement.id}`,
        lastModified: new Date(achievement.updated_at),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ]

    return [...staticPages, ...dynamicPages]
  } catch (error) {
    console.error("Error generating sitemap:", error)
    return staticPages
  }
}
