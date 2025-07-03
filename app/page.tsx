import type { Metadata } from "next"
import { Hero } from "@/components/hero"
import { AboutSection } from "@/components/about-section"
import { ExperienceSection } from "@/components/experience-section"

export const metadata: Metadata = {
  title: "Home",
  description:
    "Welcome to John Doe's portfolio. Full Stack Developer & UI/UX Designer passionate about creating beautiful and functional web applications.",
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
