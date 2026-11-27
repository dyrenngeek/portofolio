"use client"

import { motion } from "framer-motion"
import { User, MapPin, Calendar, GraduationCap } from "lucide-react"
import { useState, useEffect } from "react"

export function AboutSection() {
  const [age, setAge] = useState(0)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  useEffect(() => {
    const calculateAge = () => {
      const birthDate = new Date(2004, 5, 17)
      const today = new Date()

      let years = today.getFullYear() - birthDate.getFullYear()

      const hasBirthdayPassed =
        today.getMonth() > birthDate.getMonth() ||
        (today.getMonth() === birthDate.getMonth() &&
          today.getDate() >= birthDate.getDate())

      if (!hasBirthdayPassed) years--

      setAge(years)
    }

    calculateAge()
    const interval = setInterval(calculateAge, 86400000)

    return () => clearInterval(interval)
  }, [])

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">Learn more about my background and journey</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Personal Info */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-6">Personal Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">Rafi Hamdan Waluya</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300"> Jl.Padang Golf No.10</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">{age} years old</span>
                </div>
                <div className="flex items-center space-x-3">
                  <GraduationCap className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">SMKN 2 Bandung Multimedia</span>
                </div>
              </div>
            </motion.div>

            {/* About Description */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-6">Story Me</h3>
              <div className="space-y-4 text-gray-700 dark:text-gray-300">
                <p>
                  I am someone who is deeply engaged in the field of graphic design and visual arts, known for being resourceful and creative.
                  I have expertise in creating innovative and captivating designs that carry strong value and consistency across all social media platforms.
                  The digital world has become a space where I continuously develop and refine my skills.
                  </p>
                <p>
                  Every project has a unique story that I translate visually. 
                  I am continuously learning and results-oriented, connecting brands with their audiences through social media. 
                  I value online consistency and am always open to innovation. 
                  I am passionate about this community and ready to make a positive impact in the industry.
                </p>
                <p>
                  Joining a dynamic environment that values design and storytelling is something I truly look forward to. 
                  I believe my skills in design and videography can contribute meaningfully to the team.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
