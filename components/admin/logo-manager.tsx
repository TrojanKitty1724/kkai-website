"use client"

import React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ImageIcon, Upload, RotateCcw } from "lucide-react"
import Image from "next/image"

export function LogoManager() {
  const [currentLogo, setCurrentLogo] = useState("/images/kkai-logo-clear.jpg")
  const [newLogoUrl, setNewLogoUrl] = useState("")
  const [uploadMethod, setUploadMethod] = useState<"url" | "file">("url")
  const [isUploading, setIsUploading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleFileUpload = async (file: File) => {
    setIsUploading(true)
    try {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setNewLogoUrl(result)
        setIsUploading(false)
      }
      reader.readAsDataURL(file)
    } catch (error) {
      console.error("Upload failed:", error)
      setIsUploading(false)
    }
  }

  const handleUpdateLogo = () => {
    if (!newLogoUrl.trim()) {
      setMessage({ type: "error", text: "Please provide a logo URL or upload a file" })
      return
    }

    // Update logo (in real app, this would save to database)
    setCurrentLogo(newLogoUrl)
    localStorage.setItem("website_logo", newLogoUrl)

    setMessage({ type: "success", text: "Logo updated successfully!" })
    setNewLogoUrl("")
  }

  const handleResetToDefault = () => {
    const defaultLogo = "/images/kkai-logo-clear.jpg"
    setCurrentLogo(defaultLogo)
    localStorage.removeItem("website_logo")
    setNewLogoUrl("")
    setMessage({ type: "success", text: "Logo reset to default!" })
  }

  // Load saved logo on component mount
  React.useEffect(() => {
    const savedLogo = localStorage.getItem("website_logo")
    if (savedLogo) {
      setCurrentLogo(savedLogo)
    }
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <ImageIcon className="h-6 w-6 text-blue-900" />
        <h2 className="text-2xl font-bold">Manage Website Logo</h2>
      </div>

      {/* Current Logo Display */}
      <Card>
        <CardHeader>
          <CardTitle>Current Logo</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <div className="inline-block p-4 bg-gray-50 rounded-lg">
            <Image
              src={currentLogo || "/placeholder.svg"}
              alt="Current KKAI Logo"
              width={200}
              height={200}
              className="rounded-full mx-auto"
              priority
            />
          </div>
          <p className="text-sm text-gray-600 mt-2">This logo appears in the navigation and throughout the website</p>
        </CardContent>
      </Card>

      {/* Logo Update Form */}
      <Card>
        <CardHeader>
          <CardTitle>Update Logo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Upload Method</Label>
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
              <Label htmlFor="logoUrl">Logo URL</Label>
              <Input
                id="logoUrl"
                value={newLogoUrl}
                onChange={(e) => setNewLogoUrl(e.target.value)}
                placeholder="https://example.com/logo.jpg or GitHub raw URL"
              />
              <p className="text-xs text-gray-500 mt-1">
                💡 Recommended: Square image (500x500px or larger) for best results
              </p>
            </div>
          ) : (
            <div>
              <Label htmlFor="logoFile">Upload Logo</Label>
              <Input
                id="logoFile"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) handleFileUpload(file)
                }}
                disabled={isUploading}
              />
              {isUploading && <p className="text-sm text-blue-600">Uploading...</p>}
            </div>
          )}

          {/* Preview */}
          {newLogoUrl && (
            <div>
              <Label>Preview</Label>
              <div className="mt-2 p-4 bg-gray-50 rounded-lg text-center">
                <img
                  src={newLogoUrl || "/placeholder.svg"}
                  alt="Logo Preview"
                  className="w-24 h-24 object-cover rounded-full mx-auto"
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.svg?height=96&width=96"
                  }}
                />
              </div>
            </div>
          )}

          <div className="flex gap-2">
            <Button onClick={handleUpdateLogo} disabled={isUploading || !newLogoUrl}>
              <Upload className="h-4 w-4 mr-2" />
              Update Logo
            </Button>
            <Button variant="outline" onClick={handleResetToDefault}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset to Default
            </Button>
          </div>

          {message && (
            <Alert className={`${message.type === "success" ? "border-green-500" : "border-red-500"}`}>
              <AlertDescription className={message.type === "success" ? "text-green-700" : "text-red-700"}>
                {message.text}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Logo Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle>Logo Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>
              • <strong>Recommended size:</strong> 500x500px or larger (square format)
            </li>
            <li>
              • <strong>File formats:</strong> JPG, PNG, WebP, SVG
            </li>
            <li>
              • <strong>Background:</strong> Transparent PNG works best for logos
            </li>
            <li>
              • <strong>Quality:</strong> High resolution for crisp display on all devices
            </li>
            <li>
              • <strong>Shape:</strong> Square or circular logos work best in navigation
            </li>
            <li>
              • <strong>File size:</strong> Keep under 1MB for fast loading
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
