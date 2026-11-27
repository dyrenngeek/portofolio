
import type { Metadata } from "next"

import { Hero } from "@/components/hero"
import { AboutSection } from "@/components/about-section"
import { ExperienceSection } from "@/components/experience-section"

export const metadata: Metadata = {
  metadataBase: new URL("https://yourdomain.com"),

  title: {
    default: "Rafi Hamdan Waluya | Creative Designer & Digital Marketing",
    template: "%s | Rafi Hamdan Waluya",
  },

  description:
    "Rafi Hamdan Waluya is a creative professional specializing in digital marketing, graphic design, videography, photography, and social media management. Explore my portfolio, experience, and creative works.",

  applicationName: "Rafi Hamdan Waluya Portfolio",

  authors: [{ name: "Rafi Hamdan Waluya" }],
  creator: "Rafi Hamdan Waluya",
  publisher: "Rafi Hamdan Waluya",

  keywords: [
    "Rafi Hamdan Waluya",
    "Rafi Hamdan",
    "Rafi Waluya",
    "Rafi Hamdan Portfolio",
    "Digital Marketing",
    "Graphic Designer",
    "Videographer",
    "Photographer",
    "Social Media Officer",
    "Creative Designer",
    "Content Creator",
    "Portfolio Indonesia",
  ],

  openGraph: {
    title: "Rafi Hamdan Waluya | Personal Portfolio",
    description:
      "Explore the portfolio, professional experience, and creative projects of Rafi Hamdan Waluya in digital marketing, graphic design, photography, and videography.",
    url: "https://yourdomain.com",
    siteName: "Rafi Hamdan Waluya Portfolio",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Rafi Hamdan Waluya | Personal Portfolio",
    description:
      "Discover the creative portfolio and professional journey of Rafi Hamdan Waluya.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function Home() {
  return (
    <div>
      <Hero />
      <AboutSection />
      <ExperienceSection />
    </div>
  )
}
