"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import { getPhotos } from "@/lib/database-operations"
import type { Photo } from "@/lib/supabase-client"

export default function PhotosPage() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadPhotos()
  }, [])

  const loadPhotos = async () => {
    try {
      setIsLoading(true)
      const data = await getPhotos()
      setPhotos(data)
      setError(null)
    } catch (err) {
      setError("Failed to load photos")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center">
          <Loader2 className="h-8 w-8 animate-spin mr-2" />
          <span>Loading photos...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button onClick={loadPhotos} className="text-blue-600 hover:underline">
            Try again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Photo Gallery</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore moments from our dojo life, training sessions, competitions, and special events that showcase the
            spirit of KKAI.
          </p>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {photos.map((photo) => (
            <Card key={photo.id} className="hover:shadow-lg transition-shadow overflow-hidden">
              <CardContent className="p-0">
                <div className="relative">
                  <Image
                    src={photo.src || "/placeholder.svg"}
                    alt={photo.caption}
                    width={600}
                    height={400}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-gray-600 text-sm leading-relaxed">{photo.caption}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {photos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No photos found. Please check back later.</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center bg-blue-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Be Part of Our Story</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join our dojo and create your own memorable moments. Every photo tells a story of growth, achievement, and
            the bonds formed through martial arts training.
          </p>
        </div>
      </div>
    </div>
  )
}
