"use client"

import { useEffect, useRef } from "react"
import { ProjectCardProps } from "@/public/assets/content/projects"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"

gsap.registerPlugin(ScrollTrigger)

export default function ProjectCard({
  title,
  desc,
  image,
  tag,
  link,
  className = "",
  delay = 0,
  triggerOnce = true,
}: ProjectCardProps) {

  const cardRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!cardRef.current) return

    const ctx = gsap.context(() => {

      gsap.fromTo(
        cardRef.current,
        { y: 100, opacity: 0, skewY: 6 },
        {
          y: 0,
          opacity: 1,
          skewY: 0,
          duration: 0.8,
          ease: "power3.out",
          delay,
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 85%",
            once: triggerOnce,
          },
        }
      )

    }, cardRef)

    return () => ctx.revert()

  }, [delay, triggerOnce])

  return (

    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
    >

      <div
        ref={cardRef}
        className={`bg-white shadow-md rounded-xl overflow-hidden flex flex-col cursor-pointer hover:-translate-y-1 hover:shadow-xl transition ${className}`}
      >

        {/* Image */}
        <div className="relative w-full aspect-square">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col gap-2">

          <div className="flex items-center justify-between">

            <h3 className="text-lg font-semibold text-rose-500">
              {title}
            </h3>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>

          </div>

          <p className="text-sm text-gray-700 line-clamp-3">
            {desc}
          </p>

          <span className="text-xs font-medium px-2 py-1 rounded bg-gray-100 border self-start">
            {tag}
          </span>

        </div>

      </div>

    </a>
  )
}
