import type { Metadata } from "next"
import { ProjectsGrid } from "@/components/projects-grid"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore my latest projects and work. From web applications to mobile apps, discover the solutions I've built.",
}

export default function Projects() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">My Projects</h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Here are some of the projects I've worked on. Each one represents a unique challenge and learning
            experience.
          </p>
        </div>
        <ProjectsGrid />
      </div>
    </div>
  )
}
