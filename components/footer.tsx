"use client"
import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { getContent } from "@/lib/database-operations"

export function Footer() {
  const [logoSrc, setLogoSrc] = useState("/images/kkai-logo-clear.jpg")
  const [contactInfo, setContactInfo] = useState({
    email: "info@kkai.com",
    phone: "(555) 123-4567",
    address: "123 Dojo Street\nMartial Arts City, MA 12345",
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const savedLogo = localStorage.getItem("website_logo")
    if (savedLogo) {
      setLogoSrc(savedLogo)
    }
    loadContactInfo()
  }, [])

  const loadContactInfo = async () => {
    try {
      setIsLoading(true)
      const data = await getContent("contacts")
      if (data?.content) {
        setContactInfo({
          email: data.content.email || "info@kkai.com",
          phone: data.content.phone || "(555) 123-4567",
          address: data.content.address || "123 Dojo Street\nMartial Arts City, MA 12345",
        })
      }
    } catch (error) {
      console.error("Failed to load contact info for footer:", error)
      // Keep default values on error
    } finally {
      setIsLoading(false)
    }
  }

  // Parse address for display (split by newlines)
  const addressLines = contactInfo.address.split("\n").filter((line) => line.trim())

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Image
                src={logoSrc || "/placeholder.svg"}
                alt="KKAI Logo"
                width={50}
                height={50}
                className="rounded-full"
              />
              <span className="text-xl font-bold">KKAI</span>
            </div>
            <p className="text-gray-300 mb-4">
              Kyokushin Karate Academy India - Traditional martial arts training with modern teaching methods. Building
              character, discipline, and strength.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about-us" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/instructors" className="text-gray-300 hover:text-white transition-colors">
                  Instructors
                </Link>
              </li>
              <li>
                <Link href="/achievements" className="text-gray-300 hover:text-white transition-colors">
                  Achievements
                </Link>
              </li>
              <li>
                <Link href="/contacts" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="text-gray-300 space-y-2">
              {isLoading ? (
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-600 rounded mb-2"></div>
                  <div className="h-4 bg-gray-600 rounded mb-2"></div>
                  <div className="h-4 bg-gray-600 rounded"></div>
                </div>
              ) : (
                <>
                  <p>
                    <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition-colors">
                      Email: {contactInfo.email}
                    </a>
                  </p>
                  <p>
                    <a href={`tel:${contactInfo.phone}`} className="hover:text-white transition-colors">
                      Phone: {contactInfo.phone}
                    </a>
                  </p>
                  <div>
                    <p className="mb-1">Address:</p>
                    <div className="text-sm">
                      {addressLines.map((line, index) => (
                        <p key={index}>{line}</p>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; {new Date().getFullYear()} KKAI - Kyokushin Karate Academy International. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
