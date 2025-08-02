"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { LoadingSpinner } from "@/components/loading-spinner"
import { getContent } from "@/lib/database-operations"

export default function ContactsPage() {
  const [contactInfo, setContactInfo] = useState({
    email: "",
    phone: "",
    address: "",
    hours: "",
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadContent()
  }, [])

  const loadContent = async () => {
    try {
      setIsLoading(true)
      const data = await getContent("contacts")
      if (data?.content) {
        setContactInfo(data.content)
      } else {
        // Set default content if none exists
        setContactInfo({
          email: "info@kkai.com",
          phone: "(555) 123-4567",
          address: "123 Dojo Street\nMartial Arts City, MA 12345\nUnited States",
          hours: "Monday - Friday: 6:00 PM - 9:00 PM\nSaturday: 9:00 AM - 12:00 PM\nSunday: 10:00 AM - 1:00 PM",
        })
      }
      setError(null)
    } catch (err) {
      setError("Failed to load contact information")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading contact information..." />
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Contact Us</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to start your martial arts journey? Here's how you can reach us to learn more about our classes or ask
            any questions you may have.
          </p>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-8">
              <div className="flex items-start space-x-4">
                <MapPin className="h-8 w-8 text-blue-900 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Visit Our Dojo</h3>
                  <div className="text-gray-600 whitespace-pre-wrap leading-relaxed">{contactInfo.address}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-8">
              <div className="flex items-start space-x-4">
                <Phone className="h-8 w-8 text-blue-900 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Call Us</h3>
                  <a
                    href={`tel:${contactInfo.phone}`}
                    className="text-lg text-blue-600 hover:text-blue-800 font-medium"
                  >
                    {contactInfo.phone}
                  </a>
                  <p className="text-gray-600 mt-2">Call us during training hours for immediate assistance</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-8">
              <div className="flex items-start space-x-4">
                <Mail className="h-8 w-8 text-blue-900 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Email Us</h3>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="text-lg text-blue-600 hover:text-blue-800 font-medium"
                  >
                    {contactInfo.email}
                  </a>
                  <p className="text-gray-600 mt-2">Send us an email and we'll respond within 24 hours</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-8">
              <div className="flex items-start space-x-4">
                <Clock className="h-8 w-8 text-blue-900 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Training Hours</h3>
                  <div className="text-gray-600 whitespace-pre-wrap leading-relaxed">{contactInfo.hours}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
