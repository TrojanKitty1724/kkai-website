"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2 } from "lucide-react"
import { getContent, updateContent } from "@/lib/database-operations"

export function AboutUsManager() {
  const [aboutContent, setAboutContent] = useState({
    story: "",
    mission: "",
  })
  const [isEditing, setIsEditing] = useState(false)
  const [tempContent, setTempContent] = useState(aboutContent)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  useEffect(() => {
    loadContent()
  }, [])

  const loadContent = async () => {
    try {
      setIsLoading(true)
      const data = await getContent("about-us")
      if (data?.content) {
        setAboutContent(data.content)
        setTempContent(data.content)
      } else {
        // Set default content if none exists
        const defaultContent = {
          story: `Kyokushin Karate Academy India (KKAI) was founded with a mission to preserve and teach the authentic spirit of Kyokushin Karate. Our academy stands as a beacon of traditional martial arts training, combining time-honored techniques with modern teaching methodologies.

Since our establishment, we have been dedicated to developing not just skilled martial artists, but individuals of strong character, discipline, and integrity. Our approach emphasizes the complete development of mind, body, and spirit through rigorous training and philosophical study.

At KKAI, we believe that Kyokushin Karate is more than just a fighting system - it's a way of life that teaches respect, perseverance, and the continuous pursuit of self-improvement. Our students learn to push beyond their perceived limitations and discover their true potential.`,
          mission: `To provide authentic Kyokushin Karate training that develops strong, confident, and disciplined individuals who contribute positively to their communities. We are committed to preserving the traditional values of Kyokushin while adapting our teaching methods to serve students of all ages and backgrounds in the modern world.`,
        }
        setAboutContent(defaultContent)
        setTempContent(defaultContent)
      }
      setError(null)
    } catch (err) {
      setError("Failed to load content")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      setIsSaving(true)
      await updateContent("about-us", tempContent)
      setAboutContent(tempContent)
      setIsEditing(false)
      setSuccess("Content updated successfully!")
      setError(null)
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError("Failed to save content")
      console.error(err)
    } finally {
      setIsSaving(false)
    }
  }

  const handleCancel = () => {
    setTempContent(aboutContent)
    setIsEditing(false)
  }

  const handleEdit = () => {
    setTempContent(aboutContent)
    setIsEditing(true)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading content...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manage About Us Content</h2>
        {!isEditing && <Button onClick={handleEdit}>Edit Content</Button>}
      </div>

      {error && (
        <Alert className="border-red-500">
          <AlertDescription className="text-red-700">{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="border-green-500">
          <AlertDescription className="text-green-700">{success}</AlertDescription>
        </Alert>
      )}

      {isEditing ? (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Our Story</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={tempContent.story || ""}
                onChange={(e) => setTempContent({ ...tempContent, story: e.target.value })}
                rows={10}
                className="w-full"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={tempContent.mission || ""}
                onChange={(e) => setTempContent({ ...tempContent, mission: e.target.value })}
                rows={5}
                className="w-full"
              />
            </CardContent>
          </Card>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={handleCancel} disabled={isSaving}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={isSaving}>
              {isSaving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Our Story</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="whitespace-pre-wrap text-gray-700">{aboutContent.story}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="whitespace-pre-wrap text-gray-700">{aboutContent.mission}</div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
