"use client"

import { motion } from "framer-motion"
import { Calendar, MapPin, Building } from "lucide-react"

const experiences = [
  {
    id: 1,
    title: "Digital Marketing",
    company: "ESQ Mental Health Center.",
    location: "Bandung",
    period: "2024 - Present",
    description: [
      "Designing daily content to meet the company's needs",
      "Creating video documentation of the company’s assets",
      "Producing videos and content that follow current trends",
      "erving as Front Office staff to welcome guests and record client medical data",
    ],
    technologies: ["Adobe illustrator", "Adobe Photoshop", "Adobe Premiere", "Camera",],
  },
  {
    id: 2,
    title: "Digital Marketing",
    company: "Klinik Inggit Garnasih",
    location: "Bandung",
    period: " Mei 2023 - April 2024 ",
    description: [
      "Creating company profiles, proposals, PowerPoint templates, banners, merchandise, and Instagram feed designs",
      "Documenting specific events organized or attended by the company",
      "Producing visual assets for the company, including photos and videos",
      "Covering and contributing to the documentation of social service (CSR) activities",
    ],
    technologies: ["Adobe illustrator", "Adobe Photoshop", "Adobe Premiere", "Camera", ],
  },
  {
    id: 3,
    title: "Graphic Designer,Videography and Photography",
    company: "Lintas Warna EO",
    location: "Bandung",
    period: "10 November 2023 - Juni 2024",
    description: [
      "Designing promotional and informational materials to market the company’s products",
      "Creating marketing media and exhibition materials such as banners, billboards, business cards, and other advertising tools",
      "Designing all visual needs required by the company",
      "reating T-shirt designs and other business-related visual materials",
    ],
    technologies: ["Adobe illustrator", "Adobe Photoshop", "Adobe Premiere", "Camera","Adobe After Effect"],
  },
  {
    id: 4,
    title: "Sosial Media Officer",
    company: "LU'MIERE.",
    location: "Bandung",
    period: " 10 Juli 2022 - 25 Agustus 2023",
    description: [
      "Designing visual materials to promote and inform about the company’s products",
      "Creating 2D motion animations",
      "Preparing monthly project reports (rundown)",
      "Documenting company assets through photography and videography",
      "Producing videos and content that follow current trends",
      "Building partnerships with KOL(Key Opinion Leaders/influencers) for product marketing"
    ],
    technologies: ["Adobe illustrator", "Adobe Photoshop", "Adobe Premiere", "Camera","Adobe After Effect"],
  },
]

export function ExperienceSection() {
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

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Work Experience</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">My professional journey and career highlights</p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700 hidden md:block" />

            <div className="space-y-12">
              {experiences.map((experience, index) => (
                <motion.div key={experience.id} variants={itemVariants} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-black dark:bg-white rounded-full border-4 border-white dark:border-black hidden md:block" />

                  <div className="md:ml-20 bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow duration-300">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{experience.title}</h3>
                        <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-400">
                          <div className="flex items-center space-x-1">
                            <Building className="w-4 h-4" />
                            <span className="text-sm">{experience.company}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span className="text-sm">{experience.location}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-500 mt-2 md:mt-0">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm font-medium">{experience.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {experience.description.map((item, itemIndex) => (
                        <li key={itemIndex} className="text-gray-700 dark:text-gray-300 text-sm flex items-start">
                          <span className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
