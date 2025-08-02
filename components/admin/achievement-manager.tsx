"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus, Edit, Trash2, Loader2 } from "lucide-react"
import Image from "next/image"
import {
  getAchievements,
  createAchievement,
  updateAchievement,
  deleteAchievement,
  uploadFile,
} from "@/lib/database-operations"
import type { Achievement } from "@/lib/supabase-client"

export function AchievementManager() {
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [editingAchievement, setEditingAchievement] = useState<Achievement | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadAchievements()
  }, [])

  const loadAchievements = async () => {
    try {
      setIsLoading(true)
      const data = await getAchievements()
      setAchievements(data)
      setError(null)
    } catch (err) {
      setError("Failed to load achievements")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async (achievementData: Omit<Achievement, "id" | "created_at" | "updated_at">) => {
    try {
      if (editingAchievement) {
        const updated = await updateAchievement(editingAchievement.id, achievementData)
        setAchievements((prev) => prev.map((a) => (a.id === editingAchievement.id ? updated : a)))
      } else {
        const created = await createAchievement(achievementData)
        setAchievements((prev) => [...prev, created])
      }
      setEditingAchievement(null)
      setIsDialogOpen(false)
      setError(null)
    } catch (err) {
      setError("Failed to save achievement")
      console.error(err)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this achievement?")) return

    try {
      await deleteAchievement(id)
      setAchievements((prev) => prev.filter((a) => a.id !== id))
      setError(null)
    } catch (err) {
      setError("Failed to delete achievement")
      console.error(err)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading achievements...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manage Achievements</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingAchievement(null)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Achievement
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editingAchievement ? "Edit Achievement" : "Add New Achievement"}</DialogTitle>
            </DialogHeader>
            <AchievementForm
              achievement={editingAchievement}
              onSave={handleSave}
              onCancel={() => setIsDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      {error && (
        <Alert className="border-red-500">
          <AlertDescription className="text-red-700">{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {achievements.map((achievement) => (
          <Card key={achievement.id}>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="md:w-1/3">
                  <Image
                    src={achievement.photo || "/placeholder.svg"}
                    alt={achievement.title}
                    width={200}
                    height={150}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                </div>
                <div className="md:w-2/3">
                  <h3 className="text-lg font-semibold mb-2">{achievement.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{achievement.description}</p>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingAchievement(achievement)
                        setIsDialogOpen(true)
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(achievement.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function AchievementForm({
  achievement,
  onSave,
  onCancel,
}: {
  achievement: Achievement | null
  onSave: (achievement: Omit<Achievement, "id" | "created_at" | "updated_at">) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState({
    title: achievement?.title || "",
    photo: achievement?.photo || "",
    description: achievement?.description || "",
  })
  const [uploadMethod, setUploadMethod] = useState<"url" | "file">("url")
  const [isUploading, setIsUploading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleFileUpload = async (file: File) => {
    setIsUploading(true)
    try {
      const fileName = `achievements/${Date.now()}-${file.name}`
      const publicUrl = await uploadFile(file, "images", fileName)
      setFormData({ ...formData, photo: publicUrl })
    } catch (error) {
      console.error("Upload failed:", error)
      alert("Failed to upload file. Please try again.")
    } finally {
      setIsUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await onSave(formData)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
      </div>

      <div>
        <Label>Photo Upload Method</Label>
        <div className="flex gap-4 mt-2">
          <label className="flex items-center">
            <input
              type="radio"
              value="url"
              checked={uploadMethod === "url"}
              onChange={(e) => setUploadMethod(e.target.value as "url")}
              className="mr-2"
            />
            URL
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="file"
              checked={uploadMethod === "file"}
              onChange={(e) => setUploadMethod(e.target.value as "file")}
              className="mr-2"
            />
            Upload File
          </label>
        </div>
      </div>

      {uploadMethod === "url" ? (
        <div>
          <Label htmlFor="photo">Photo URL</Label>
          <Input
            id="photo"
            value={formData.photo}
            onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
            placeholder="https://example.com/image.jpg"
            required
          />
        </div>
      ) : (
        <div>
          <Label htmlFor="photoFile">Upload Photo</Label>
          <Input
            id="photoFile"
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleFileUpload(file)
            }}
            disabled={isUploading}
          />
          {isUploading && (
            <div className="flex items-center mt-2">
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              <span className="text-sm text-blue-600">Uploading...</span>
            </div>
          )}
        </div>
      )}

      {formData.photo && (
        <div>
          <Label>Preview</Label>
          <img
            src={formData.photo || "/placeholder.svg"}
            alt="Preview"
            className="w-32 h-24 object-cover rounded mt-2"
            onError={(e) => {
              e.currentTarget.src = "/placeholder.svg?height=100&width=150"
            }}
          />
        </div>
      )}

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
          required
        />
      </div>

      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" disabled={isUploading || isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              {achievement ? "Updating..." : "Adding..."}
            </>
          ) : (
            <>{achievement ? "Update" : "Add"} Achievement</>
          )}
        </Button>
      </div>
    </form>
  )
}
