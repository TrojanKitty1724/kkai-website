"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { LoadingSpinner } from "@/components/loading-spinner"
import { getInstructors } from "@/lib/database-operations"
import type { Instructor } from "@/lib/supabase-client"

export default function InstructorsPage() {
  const [instructors, setInstructors] = useState<Instructor[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadInstructors()
  }, [])

  const loadInstructors = async () => {
    try {
      setIsLoading(true)
      const data = await getInstructors()
      setInstructors(data)
      setError(null)
    } catch (err) {
      setError("Failed to load instructors")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading instructors..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button onClick={loadInstructors} className="text-blue-600 hover:underline">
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
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Instructors</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet our dedicated team of certified black belt instructors who are committed to your martial arts journey
            and personal development.
          </p>
        </div>

        {/* Instructors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {instructors.map((instructor) => (
            <Card key={instructor.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-center">
                  <Image
                    src={instructor.photo || "/placeholder.svg"}
                    alt={instructor.name}
                    width={200}
                    height={200}
                    className="rounded-full mx-auto mb-4 object-cover"
                    priority={instructors.indexOf(instructor) < 4} // Prioritize first 4 images
                  />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{instructor.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{instructor.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {instructors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No instructors found. Please check back later.</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center bg-blue-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Train with the Best</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Our instructors bring decades of combined experience and are dedicated to helping you achieve your martial
            arts goals. Each instructor is certified and continues their own training to stay current with the latest
            techniques and teaching methods.
          </p>
        </div>
      </div>
    </div>
  )
}
