"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus, Edit, Trash2, Loader2 } from "lucide-react"
import Image from "next/image"
import { getPhotos, createPhoto, updatePhoto, deletePhoto, uploadFile } from "@/lib/database-operations"
import type { Photo } from "@/lib/supabase-client"

export function PhotoManager() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [editingPhoto, setEditingPhoto] = useState<Photo | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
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

  const handleSave = async (photoData: Omit<Photo, "id" | "created_at" | "updated_at">) => {
    try {
      if (editingPhoto) {
        const updated = await updatePhoto(editingPhoto.id, photoData)
        setPhotos((prev) => prev.map((p) => (p.id === editingPhoto.id ? updated : p)))
      } else {
        const created = await createPhoto(photoData)
        setPhotos((prev) => [...prev, created])
      }
      setEditingPhoto(null)
      setIsDialogOpen(false)
      setError(null)
    } catch (err) {
      setError("Failed to save photo")
      console.error(err)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this photo?")) return

    try {
      await deletePhoto(id)
      setPhotos((prev) => prev.filter((p) => p.id !== id))
      setError(null)
    } catch (err) {
      setError("Failed to delete photo")
      console.error(err)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading photos...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manage Photos</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingPhoto(null)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Photo
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editingPhoto ? "Edit Photo" : "Add New Photo"}</DialogTitle>
            </DialogHeader>
            <PhotoForm photo={editingPhoto} onSave={handleSave} onCancel={() => setIsDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {error && (
        <Alert className="border-red-500">
          <AlertDescription className="text-red-700">{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {photos.map((photo) => (
          <Card key={photo.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative">
                <Image
                  src={photo.src || "/placeholder.svg"}
                  alt={photo.caption}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-2 right-2 flex space-x-1">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setEditingPhoto(photo)
                      setIsDialogOpen(true)
                    }}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(photo.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-600">{photo.caption}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function PhotoForm({
  photo,
  onSave,
  onCancel,
}: {
  photo: Photo | null
  onSave: (photo: Omit<Photo, "id" | "created_at" | "updated_at">) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState({
    src: photo?.src || "",
    caption: photo?.caption || "",
  })
  const [uploadMethod, setUploadMethod] = useState<"url" | "file">("url")
  const [isUploading, setIsUploading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleFileUpload = async (file: File) => {
    setIsUploading(true)
    try {
      const fileName = `photos/${Date.now()}-${file.name}`
      const publicUrl = await uploadFile(file, "images", fileName)
      setFormData({ ...formData, src: publicUrl })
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
          <Label htmlFor="src">Image URL</Label>
          <Input
            id="src"
            value={formData.src}
            onChange={(e) => setFormData({ ...formData, src: e.target.value })}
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

      {formData.src && (
        <div>
          <Label>Preview</Label>
          <img
            src={formData.src || "/placeholder.svg"}
            alt="Preview"
            className="w-32 h-24 object-cover rounded mt-2"
            onError={(e) => {
              e.currentTarget.src = "/placeholder.svg?height=100&width=150"
            }}
          />
        </div>
      )}

      <div>
        <Label htmlFor="caption">Caption</Label>
        <Input
          id="caption"
          value={formData.caption}
          onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
          placeholder="Enter photo caption"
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
              {photo ? "Updating..." : "Adding..."}
            </>
          ) : (
            <>{photo ? "Update" : "Add"} Photo</>
          )}
        </Button>
      </div>
    </form>
  )
}
