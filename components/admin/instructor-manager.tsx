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
import { Plus, Edit, Trash2, Loader2, AlertTriangle } from "lucide-react"
import Image from "next/image"
import {
  getInstructors,
  createInstructor,
  updateInstructor,
  deleteInstructor,
  uploadFile,
} from "@/lib/database-operations"
import { isSupabaseConfigured } from "@/lib/supabase-client"
import type { Instructor } from "@/lib/supabase-client"

export function InstructorManager() {
  const [instructors, setInstructors] = useState<Instructor[]>([])
  const [editingInstructor, setEditingInstructor] = useState<Instructor | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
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

  const handleSave = async (instructorData: Omit<Instructor, "id" | "created_at" | "updated_at">) => {
    if (!isSupabaseConfigured()) {
      setError("Database not configured. Changes cannot be saved.")
      return
    }

    try {
      if (editingInstructor) {
        const updated = await updateInstructor(editingInstructor.id, instructorData)
        setInstructors((prev) => prev.map((i) => (i.id === editingInstructor.id ? updated : i)))
      } else {
        const created = await createInstructor(instructorData)
        setInstructors((prev) => [...prev, created])
      }
      setEditingInstructor(null)
      setIsDialogOpen(false)
      setError(null)
    } catch (err) {
      setError("Failed to save instructor")
      console.error(err)
    }
  }

  const handleDelete = async (id: number) => {
    if (!isSupabaseConfigured()) {
      setError("Database not configured. Changes cannot be saved.")
      return
    }

    if (!confirm("Are you sure you want to delete this instructor?")) return

    try {
      await deleteInstructor(id)
      setInstructors((prev) => prev.filter((i) => i.id !== id))
      setError(null)
    } catch (err) {
      setError("Failed to delete instructor")
      console.error(err)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading instructors...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manage Instructors</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingInstructor(null)} disabled={!isSupabaseConfigured()}>
              <Plus className="h-4 w-4 mr-2" />
              Add Instructor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editingInstructor ? "Edit Instructor" : "Add New Instructor"}</DialogTitle>
            </DialogHeader>
            <InstructorForm
              instructor={editingInstructor}
              onSave={handleSave}
              onCancel={() => setIsDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      {!isSupabaseConfigured() && (
        <Alert className="border-yellow-500">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="text-yellow-700">
            Database not configured. Showing demo data. Set up Supabase to manage instructors.
          </AlertDescription>
        </Alert>
      )}

      {error && (
        <Alert className="border-red-500">
          <AlertDescription className="text-red-700">{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {instructors.map((instructor) => (
          <Card key={instructor.id}>
            <CardContent className="p-6">
              <div className="text-center">
                <Image
                  src={instructor.photo || "/placeholder.svg"}
                  alt={instructor.name}
                  width={150}
                  height={150}
                  className="rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-lg font-semibold mb-2">{instructor.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{instructor.description}</p>
                <div className="flex justify-center space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setEditingInstructor(instructor)
                      setIsDialogOpen(true)
                    }}
                    disabled={!isSupabaseConfigured()}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(instructor.id)}
                    disabled={!isSupabaseConfigured()}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function InstructorForm({
  instructor,
  onSave,
  onCancel,
}: {
  instructor: Instructor | null
  onSave: (instructor: Omit<Instructor, "id" | "created_at" | "updated_at">) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState({
    name: instructor?.name || "",
    photo: instructor?.photo || "",
    description: instructor?.description || "",
  })
  const [uploadMethod, setUploadMethod] = useState<"url" | "file">("url")
  const [isUploading, setIsUploading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleFileUpload = async (file: File) => {
    if (!isSupabaseConfigured()) {
      alert("File upload requires database configuration")
      return
    }

    setIsUploading(true)
    try {
      const fileName = `instructors/${Date.now()}-${file.name}`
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
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
              disabled={!isSupabaseConfigured()}
            />
            Upload File {!isSupabaseConfigured() && "(Requires database)"}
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
            disabled={isUploading || !isSupabaseConfigured()}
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
            className="w-20 h-20 object-cover rounded-full mt-2"
            onError={(e) => {
              e.currentTarget.src = "/placeholder.svg?height=80&width=80"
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
              {instructor ? "Updating..." : "Adding..."}
            </>
          ) : (
            <>{instructor ? "Update" : "Add"} Instructor</>
          )}
        </Button>
      </div>
    </form>
  )
}
