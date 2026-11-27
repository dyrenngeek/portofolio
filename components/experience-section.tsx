
"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Calendar,
  MapPin,
  Building,
  ChevronDown,
  Briefcase,
} from "lucide-react"
import Image from "next/image"

const experiences = [
  {
    id: 1,
    title: "Digital Marketing",
    company: "ESQ Mental Health Center.",
    location: "Bandung",
    period: "2024 - Present",
    image: "/esq.png",
    description: [
      "Designing daily content to meet the company's needs",
      "Creating video documentation of the company's assets",
      "Producing videos and content that follow current trends",
      "Serving as Front Office staff to welcome guests and record client medical data",
    ],
    technologies: [
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe Premiere",
      "Camera",
    ],
  },
  {
    id: 2,
    title: "Digital Marketing",
    company: "Klinik Inggit Garnasih",
    location: "Bandung",
    period: "Mei 2023 - April 2024",
    image: "/klinik.png",
    description: [
      "Creating company profiles, proposals, PowerPoint templates, banners, merchandise, and Instagram feed designs",
      "Documenting specific events organized or attended by the company",
      "Producing visual assets for the company, including photos and videos",
      "Covering and contributing to the documentation of social service (CSR) activities",
    ],
    technologies: [
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe Premiere",
      "Camera",
    ],
  },
  {
    id: 3,
    title: "Graphic Designer, Videography and Photography",
    company: "Lintas Warna EO",
    location: "Bandung",
    period: "10 November 2023 - Juni 2024",
    image: "/lintaswarna.jpg",
    description: [
      "Designing promotional and informational materials to market the company's products",
      "Creating marketing media and exhibition materials such as banners, billboards, business cards, and other advertising tools",
      "Designing all visual needs required by the company",
      "Creating T-shirt designs and other business-related visual materials",
    ],
    technologies: [
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe Premiere",
      "Camera",
      "Adobe After Effect",
    ],
  },
  {
    id: 4,
    title: "Social Media Officer",
    company: "LU'MIERE.",
    location: "Bandung",
    period: "10 Juli 2022 - 25 Agustus 2023",
    image: "/lumiere.png",
    description: [
      "Designing visual materials to promote and inform about the company's products",
      "Creating 2D motion animations",
      "Preparing monthly project reports (rundown)",
      "Documenting company assets through photography and videography",
      "Producing videos and content that follow current trends",
      "Building partnerships with KOL (Key Opinion Leaders/influencers) for product marketing",
    ],
    technologies: [
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe Premiere",
      "Camera",
      "Adobe After Effect",
    ],
  },
]

export function ExperienceSection() {
  const [openId, setOpenId] = useState<number | null>(1)

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">

          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold tracking-widest uppercase text-gray-500 dark:text-gray-400">
              Career Journey
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4 text-gray-900 dark:text-white">
              Work Experience
            </h2>

            <p className="text-lg text-gray-600 dark:text-gray-400">
              My professional journey and career highlights
            </p>
          </motion.div>

          {/* Accordion */}
          <div className="space-y-4">
            {experiences.map((experience, index) => {
              const isOpen = openId === experience.id

              return (
                <motion.div
                  key={experience.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-white dark:bg-gray-900 rounded-xl border transition-all duration-300 ${
                    isOpen
                      ? "border-gray-400 dark:border-gray-600 shadow-md"
                      : "border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600"
                  }`}
                >
                  {/* Accordion Header */}
                  <button
                    type="button"
                    onClick={() =>
                      setOpenId(isOpen ? null : experience.id)
                    }
                    aria-expanded={isOpen}
                    className="w-full p-5 md:p-6 flex items-center justify-between text-left gap-4"
                  >
                    <div className="flex items-start gap-4 min-w-0">

                     
                      <div className="relative w-11 h-11 shrink-0 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                        <Image
                          src={experience.image}
                          alt={experience.company}
                          fill
                          sizes="44px"
                          className="object-cover transition-transform duration-300"
                        />
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-2">
                          {experience.title}
                        </h3>

                        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
                          <span className="flex items-center gap-1.5">
                            <Building size={14} />
                            {experience.company}
                          </span>

                          <span className="flex items-center gap-1.5">
                            <MapPin size={14} />
                            {experience.location}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 mt-2">
                          <Calendar size={14} />
                          {experience.period}
                        </div>
                      </div>
                    </div>

                    {/* Chevron */}
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800"
                    >
                      <ChevronDown
                        size={18}
                        className="text-gray-700 dark:text-gray-300"
                      />
                    </motion.div>
                  </button>

                  {/* Accordion Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.35,
                          ease: "easeInOut",
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-6 md:px-6">

                          <div className="border-t border-gray-200 dark:border-gray-800 pt-5">

                            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                              <Briefcase size={16} />
                              Responsibilities
                            </h4>

                            <ul className="space-y-3 mb-6">
                              {experience.description.map(
                                (item, itemIndex) => (
                                  <li
                                    key={itemIndex}
                                    className="flex items-start gap-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5 shrink-0" />
                                    {item}
                                  </li>
                                )
                              )}
                            </ul>

                            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-3">
                              Tools & Technologies
                            </h4>

                            <div className="flex flex-wrap gap-2">
                              {experience.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-3 py-1.5 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}
