"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import { getContent } from "@/lib/database-operations"

export default function AboutUsPage() {
  const [content, setContent] = useState({
    story: "",
    mission: "",
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadContent()
  }, [])

  const loadContent = async () => {
    try {
      setIsLoading(true)
      const data = await getContent("about-us")
      if (data?.content) {
        setContent(data.content)
      } else {
        // Set default content if none exists
        setContent({
          story: `Kyokushin Karate Academy International (KKAI) was founded with a mission to preserve and teach the authentic spirit of Kyokushin Karate. Our academy stands as a beacon of traditional martial arts training, combining time-honored techniques with modern teaching methodologies.

Since our establishment, we have been dedicated to developing not just skilled martial artists, but individuals of strong character, discipline, and integrity. Our approach emphasizes the complete development of mind, body, and spirit through rigorous training and philosophical study.

At KKAI, we believe that Kyokushin Karate is more than just a fighting system - it's a way of life that teaches respect, perseverance, and the continuous pursuit of self-improvement. Our students learn to push beyond their perceived limitations and discover their true potential.`,
          mission: `To provide authentic Kyokushin Karate training that develops strong, confident, and disciplined individuals who contribute positively to their communities. We are committed to preserving the traditional values of Kyokushin while adapting our teaching methods to serve students of all ages and backgrounds in the modern world.`,
        })
      }
      setError(null)
    } catch (err) {
      setError("Failed to load content")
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
          <span>Loading content...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button onClick={loadContent} className="text-blue-600 hover:underline">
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
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About KKAI</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our history, philosophy, and commitment to authentic Kyokushin Karate training.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <Image
              src="/images/kkai-logo-clear.jpg"
              alt="KKAI Logo"
              width={500}
              height={500}
              className="rounded-lg shadow-lg mx-auto"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600">
              <div className="whitespace-pre-wrap">{content.story}</div>
            </div>
          </div>
        </div>

        {/* Philosophy Section */}
        <Card className="mb-16">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Philosophy</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <h3 className="text-xl font-semibold text-blue-900 mb-3">Discipline</h3>
                <p className="text-gray-600">
                  We instill self-discipline through consistent practice and adherence to traditional values.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold text-blue-900 mb-3">Respect</h3>
                <p className="text-gray-600">
                  Mutual respect for instructors, fellow students, and the art itself forms our foundation.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold text-blue-900 mb-3">Excellence</h3>
                <p className="text-gray-600">
                  We strive for continuous improvement and excellence in all aspects of training and life.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mission Statement */}
        <div className="bg-blue-50 rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <div className="text-lg text-gray-700 max-w-4xl mx-auto whitespace-pre-wrap">{content.mission}</div>
        </div>
      </div>
    </div>
  )
}
