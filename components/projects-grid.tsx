"use client"

import { motion } from "framer-motion"
import { ProjectCard } from "./project-card"

const projects = [
  {
    id: 1,
    title: "Digital Imaging",
    description:
      "A full-stack e-commerce solution built with Next.js, featuring user authentication, payment integration, and admin dashboard.",
    image: "/placeholder.svg?height=300&width=400",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
    liveUrl: "https://ecommerce-demo.vercel.app",
    githubUrl: "https://github.com/johndoe/ecommerce-platform",
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
    image: "/placeholder.svg?height=300&width=400",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Express"],
    liveUrl: "https://taskmanager-demo.vercel.app",
    githubUrl: "https://github.com/johndoe/task-manager",
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description:
      "A beautiful weather dashboard with location-based forecasts, interactive maps, and detailed weather analytics.",
    image: "/placeholder.svg?height=300&width=400",
    technologies: ["Vue.js", "Chart.js", "OpenWeather API", "Vuetify"],
    liveUrl: "https://weather-dashboard-demo.vercel.app",
    githubUrl: "https://github.com/johndoe/weather-dashboard",
  },
  {
    id: 4,
    title: "Social Media Analytics",
    description:
      "A comprehensive analytics platform for social media management with data visualization and automated reporting.",
    image: "/placeholder.svg?height=300&width=400",
    technologies: ["React", "D3.js", "Python", "FastAPI", "Redis"],
    liveUrl: "https://analytics-demo.vercel.app",
    githubUrl: "https://github.com/johndoe/social-analytics",
  },
  {
    id: 5,
    title: "Learning Management System",
    description:
      "An educational platform with course management, video streaming, progress tracking, and interactive quizzes.",
    image: "/placeholder.svg?height=300&width=400",
    technologies: ["Next.js", "Supabase", "Stripe", "Mux", "Tailwind CSS"],
    liveUrl: "https://lms-demo.vercel.app",
    githubUrl: "https://github.com/johndoe/lms-platform",
  },
  {
    id: 6,
    title: "Portfolio Website",
    description: "A modern, responsive portfolio website with dark mode, animations, and optimized performance.",
    image: "/placeholder.svg?height=300&width=400",
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://portfolio-demo.vercel.app",
    githubUrl: "https://github.com/johndoe/portfolio",
  },
]

export function ProjectsGrid() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
    >
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </motion.div>
  )
}
