"use client"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export default function HomePage() {
  const [logoSrc, setLogoSrc] = useState("/images/kkai-logo-clear.jpg")

  useEffect(() => {
    const savedLogo = localStorage.getItem("website_logo")
    if (savedLogo) {
      setLogoSrc(savedLogo)
    }
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Welcome to <span className="text-blue-900">KKAI</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Kyokushin Karate Academy India - Where tradition meets excellence. Train with experienced instructors in
                the authentic Kyokushin style.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/about-us">
                  <Button size="lg" className="bg-blue-900 hover:bg-blue-800">
                    Learn More
                  </Button>
                </Link>
                <Link href="/contacts">
                  <Button size="lg" variant="outline">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <Image
                src={logoSrc || "/placeholder.svg"}
                alt="KKAI Logo"
                width={400}
                height={400}
                className="rounded-full shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Begin Your Journey?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join our dojo and discover the power, discipline, and spirit of Kyokushin Karate. Classes available for all
            ages and skill levels.
          </p>
          <Link href="/contacts">
            <Button size="lg" variant="secondary">
              Start Training Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
