"use client"

import { motion } from "framer-motion"
import { ProjectCard } from "./project-card"

const projects = [
  {
    id: 1,
    title: "Digital Imaging",  
    description:
      "Digital imaging improves brand visuals, boosts marketing impact, and supports professional communication",
    image: "/placeholder.svg?height=300&width=400",
    technologies: ["Adobe Illustator", "Adobe Photoshop",],
    liveUrl: "https://drive.google.com/drive/folders/1v0GYutdzeUYuAsWM9IHUIs8DA3XNHvgq?usp=drive_link", 
  
  },
  {
    id: 2,
    title: "Montion Graphic",
    description:
      "Motion graphics are powerful marketing tools that combine animation, text, and sound to effectively communicate messages.They help brands explain complex ideas in a simple and engaging way, increase audience attention, and boost brand awareness.",
    image: "/placeholder.svg?height=300&width=400",
    technologies: ["Adobe Illustator", "Adobe Photoshop","Adobe Premiere","After affec"],
    liveUrl: "https://drive.google.com/drive/folders/1vho8J0GGYI6wxommM2Hae3r__a2uU8yj?usp=drive_link",
    
  },
  {
    id: 3,
    title: "videography",
    description:
      "Through engaging visual content, product videos enable businesses to effectively highlight features and benefits, increasing customer understanding and interest",
    image: "/placeholder.svg?height=300&width=400",
    technologies: ["Camera", "Adobe Premiere ", "Adobe Photoshop", "Capcut"],
    liveUrl: "https://drive.google.com/drive/folders/1iaeX3LfMwdrV3iUVrz0D-hsc8g2S-zeM",
   
  },
  {
    id: 4,
    title: "Campaign",
    description:
      "Posters are a powerful marketing tool to capture attention, deliver key messages, and promote brand identity effectively.",
    image: "/placeholder.svg?height=300&width=400",
    technologies: ["Adobe Illustator", "Adobe Photoshop"],
    liveUrl: "https://drive.google.com/drive/folders/1iaeX3LfMwdrV3iUVrz0D-hsc8g2S-zeM?usp=drive_link",
    
  },
  {
    id: 5,
    title: "Sign System",
    description:
      "An educational platform with course management, video streaming, progress tracking, and interactive quizzes.",
    image: "/placeholder.svg?height=300&width=400",
    technologies: ["Next.js", "Supabase", "Stripe", "Mux", "Tailwind CSS"],
    liveUrl: "https://lms-demo.vercel.app",
    
  },
  {
    id: 6,
    title: "short vidio",
    description: "A modern, responsive portfolio website with dark mode, animations, and optimized performance.",
    image: "/placeholder.svg?height=300&width=400",
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript"],     
    liveUrl: "https://portfolio-demo.vercel.app",
    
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
