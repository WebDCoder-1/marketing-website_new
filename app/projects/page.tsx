"use client"

import { useEffect, useRef, useState } from "react"
import { projects, tags } from "@/public/assets/content/projects"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import PageHeader from "@/components/layouts/PageHeader"

gsap.registerPlugin(ScrollTrigger)

export default function ProjectsPage() {
  const cardsRef = useRef<HTMLDivElement[]>([])
  const [selectedTag, setSelectedTag] = useState("All")
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    if (bgRef.current) {
      gsap.fromTo(
        bgRef.current,
        { backgroundSize: "100%" },
        {
          backgroundSize: "500%",
          ease: "power1.in",
          duration: 20,
          scrollTrigger: {
            trigger: bgRef.current,
            start: "top top", 
            end: "bottom top", 
            scrub: true,
          },
        }
      )
    }
  }, [])

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      if (!card) return
      gsap.fromTo(
        card,
        { y: 100, opacity: 0, skewY: 6 },
        {
          y: 0,
          opacity: 1,
          skewY: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
          delay: i * 0.1,
        }
      )
    })
  }, [selectedTag])

  const filteredProjects =
    selectedTag === "All"
      ? projects
      : projects.filter((p) => p.tag === selectedTag)

  cardsRef.current = []
  return (
    <>
      <div
        ref={bgRef}
        id=""
        className="relative min-h-screen bg-[#040930] pt-[6rem] pb-10 px-6 lg:px-[5%] bg-[url('/assets/hero/banner1.webp')] bg-cover bg-center bg-fixed"
      >
        <div className="w-full container mx-auto flex flex-col gap-12">
          {/* Header and Breadcrumbs */}
          <PageHeader
            title="Our"
            highlight="Projects"
            description="Explore our diverse range of projects showcasing our expertise in SEO, SMM, SEM, Development, and Design."
            breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
          />

          {/* Left Side - Tags */}
          <aside className="lg:w-full flex items-center gap-4">
            <h2 className="text-xl md:text-lg font-semibold text-white">
              Categories
            </h2>
            <div className="flex flex-row flex-1 gap-2">
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3 py-2 min-w-[120px] text-sm font-medium border rounded-lg shadow-sm transition ${
                    selectedTag === tag
                      ? "bg-rose-500 text-white border-rose-500"
                      : "bg-white text-gray-800 hover:bg-rose-500 hover:border-0 hover:text-white"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </aside>

          {/* Right Side - Project Cards */}
          <div className="lg:w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProjects.map((project) => (
              <a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div
                  ref={(el) => {
                    if (el) cardsRef.current.push(el)
                  }}
                  className="bg-white hover:bg-[#24B97A] shadow-md rounded-xl overflow-hidden flex flex-col cursor-pointer hover:-translate-y-1 hover:shadow-xl transition-colors duration-300"
                >
                  <div className="relative w-full aspect-square">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="p-4 flex flex-col gap-2">
                    <h3 className="text-lg font-semibold text-rose-500">
                      {project.title}
                    </h3>

                    <p className="text-sm text-gray-700 line-clamp-3">
                      {project.desc}
                    </p>

                    <span className="text-xs font-medium px-2 py-1 rounded bg-gray-100 border self-start">
                      {project.tag}
                    </span>
                  </div>
                </div>
              </a>
            ))}
            {filteredProjects.length === 0 && (
              <p className="col-span-full text-gray-400 text-center">
                No projects found for {selectedTag}.
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
