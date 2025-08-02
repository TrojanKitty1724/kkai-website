"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2 } from "lucide-react"
import { getContent, updateContent } from "@/lib/database-operations"

export function ContactManager() {
  const [contactInfo, setContactInfo] = useState({
    email: "",
    phone: "",
    address: "",
    hours: "",
  })
  const [isEditing, setIsEditing] = useState(false)
  const [tempInfo, setTempInfo] = useState(contactInfo)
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
      const data = await getContent("contacts")
      if (data?.content) {
        setContactInfo(data.content)
        setTempInfo(data.content)
      } else {
        // Set default content if none exists
        const defaultContent = {
          email: "info@kkai.com",
          phone: "(555) 123-4567",
          address: "123 Dojo Street\nMartial Arts City, MA 12345\nUnited States",
          hours: "Monday - Friday: 6:00 PM - 9:00 PM\nSaturday: 9:00 AM - 12:00 PM\nSunday: 10:00 AM - 1:00 PM",
        }
        setContactInfo(defaultContent)
        setTempInfo(defaultContent)
      }
      setError(null)
    } catch (err) {
      setError("Failed to load contact information")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      setIsSaving(true)
      await updateContent("contacts", tempInfo)
      setContactInfo(tempInfo)
      setIsEditing(false)
      setSuccess("Contact information updated successfully!")
      setError(null)
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError("Failed to save contact information")
      console.error(err)
    } finally {
      setIsSaving(false)
    }
  }

  const handleCancel = () => {
    setTempInfo(contactInfo)
    setIsEditing(false)
  }

  const handleEdit = () => {
    setTempInfo(contactInfo)
    setIsEditing(true)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading contact information...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manage Contact Information</h2>
        {!isEditing && <Button onClick={handleEdit}>Edit Contact Info</Button>}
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
        <Card>
          <CardHeader>
            <CardTitle>Edit Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={tempInfo.email || ""}
                onChange={(e) => setTempInfo({ ...tempInfo, email: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={tempInfo.phone || ""}
                onChange={(e) => setTempInfo({ ...tempInfo, phone: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                value={tempInfo.address || ""}
                onChange={(e) => setTempInfo({ ...tempInfo, address: e.target.value })}
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="hours">Training Hours</Label>
              <Textarea
                id="hours"
                value={tempInfo.hours || ""}
                onChange={(e) => setTempInfo({ ...tempInfo, hours: e.target.value })}
                rows={3}
              />
            </div>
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
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Email</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{contactInfo.email}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Phone</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{contactInfo.phone}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Address</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="whitespace-pre-wrap text-gray-700">{contactInfo.address}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Training Hours</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="whitespace-pre-wrap text-gray-700">{contactInfo.hours}</div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
