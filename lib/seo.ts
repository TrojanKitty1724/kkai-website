import type { Metadata } from "next"

interface SEOProps {
  title?: string
  description?: string
  keywords?: string[]
  image?: string
  url?: string
  type?: "website" | "article"
}

export function generateSEO({
  title = "KKAI - Kyokushin Karate Academy India",
  description = "Traditional Kyokushin Karate training with experienced instructors. Learn authentic martial arts, build character, and develop discipline at KKAI.",
  keywords = [
    "kyokushin karate",
    "martial arts",
    "karate classes",
    "self defense",
    "traditional karate",
    "black belt training",
  ],
  image = "/images/kkai-logo-clear.jpg",
  url = "https://kkai.com",
  type = "website",
}: SEOProps = {}): Metadata {
  const fullTitle = title.includes("KKAI") ? title : `${title} | KKAI`

  return {
    title: fullTitle,
    description,
    keywords: keywords.join(", "),
    authors: [{ name: "KKAI" }],
    creator: "KKAI",
    publisher: "KKAI",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type,
      locale: "en_US",
      url,
      title: fullTitle,
      description,
      siteName: "KKAI - Kyokushin Karate Academy India",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
      creator: "@kkai",
    },
    alternates: {
      canonical: url,
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
    },
  }
}

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "KKAI - Kyokushin Karate Academy India",
  description: "Traditional Kyokushin Karate training with experienced instructors",
  url: "https://kkai.com",
  logo: "https://kkai.com/images/kkai-logo-clear.jpg",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-555-123-4567",
    contactType: "customer service",
    email: "info@kkai.com",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Dojo Street",
    addressLocality: "Martial Arts City",
    addressRegion: "MA",
    postalCode: "12345",
    addressCountry: "US",
  },
  sameAs: ["https://facebook.com/kkai", "https://instagram.com/kkai", "https://twitter.com/kkai"],
}
