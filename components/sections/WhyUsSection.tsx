"use client"

import { useEffect, useRef } from "react"
import useScrollActive from "@/hooks/useScrollActive"
import { whyUsContent } from "@/public/assets/content/why"
import WhyUsImage from "@/public/assets/images/whyus/why.jpg"
import { useSectionStore } from "@/store/section"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"
import Image from "next/image"

export default function WhyUsSection() {
  gsap.registerPlugin(ScrollTrigger)
  const sectionRef = useRef(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const q = gsap.utils.selector(sectionRef)

    // Animate list items independently
    const items = q(".fade-in-item") as HTMLElement[]
    items.forEach((el, index) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: el,
            start: "top center+=300",
            end: "top 20%",
            toggleActions: "play none none reverse",
          },
          delay: index * 0.1,
        }
      )
    })

    // Animate the image reveal
    if (!imageRef.current) return
    const imageEl = imageRef.current
    // const foldEl = imageEl.querySelector(".fold-corner") as HTMLElement

    // Image reveal animation
    gsap.fromTo(
      imageEl,
      { opacity: 0, x: 100, y: 50 },
      {
        opacity: 1,
        x: 0,
        y: 0,
        scrollTrigger: {
          trigger: imageEl,
          start: "top center+=300",
          end: "top 50%",
          toggleActions: "play none none reverse",
        },
        duration: 1,
        ease: "power2.out",
      }
    )

    // Hover animations for fold corner
    // imageEl.addEventListener("mouseenter", () => {
    //   gsap.to(foldEl, {
    //     rotate: -45,
    //     duration: 0.5,
    //     ease: "power1.out",
    //   })
    // })

    // imageEl.addEventListener("mouseleave", () => {
    //   gsap.to(foldEl, {
    //     rotate: 0,
    //     duration: 0.5,
    //     ease: "power1.out",
    //   })
    // })
  }, [])

  // Set Active Session
  const aboutSectionOnView = useScrollActive(sectionRef)
  const { setSection } = useSectionStore()

  useEffect(() => {
    aboutSectionOnView && setSection("#blog")
  }, [aboutSectionOnView, setSection])

  return (
    <section
      ref={sectionRef}
      id="blog"
      className="min-h-[100vh] h-full bg-baseBackground py-14 px-10 lg:px-[5%]"
    >
      <div className="w-full max-w-[1100px] h-full m-auto flex flex-col items-center gap-14">
        <div className="w-[80%] md:w-full flex flex-col gap-3 items-center">
          <div className="text-xl md:text-4xl tracking-tight font-medium w-fit dark:text-rose-600 mb-0">
            Key benefits you get only with PeppyPixel
          </div>
          <h3 className="text-md md:text-lg tracking-tight font-light w-fit dark:text-white text-center mt-0">
            We&apos;re an agency that develops search strategies for large
            brands to small and medium sized enterprises.
          </h3>
        </div>

        <div className="md:w-full pt-4 pb-10 flex items-start gap-6">
          <div className="w-full md:w-1/2">
            <ul className="list-disc list-inside space-y-6 text-gray-700 dark:text-gray-300">
              {whyUsContent.map((item) => (
                <li key={item.title} className="fade-in-item flex gap-3">
                  {typeof item.icon === "function"
                    ? item.icon({
                        className: "w-8 h-8 stroke-white fill-white mb-[1rem]",
                      })
                    : null}
                  <div>
                    <h6 className="font-bold text-lg text-sky-500 -mt-1">
                      {item.title}
                    </h6>
                    <p className="font-light">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div
            ref={imageRef}
            className="relative overflow-hidden [perspective:1000px] group w-full md:w-1/2 rounded-lg shadow-lg"
          >
            <Image
              src={WhyUsImage}
              alt="Why Us"
              className="w-full object-cover transition-all duration-500"
            />

            {/* Foldable corner */}
            {/* <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-white to-gray-200 shadow-lg pointer-events-none transform origin-top-right fold-corner"></div> */}
          </div>

          {/* <div className="w-full md:w-1/2">
            <Image
              src={WhyUsImage}
              alt="Why Us"
              className="w-full object-cover transition-all duration-500"
            />
          </div> */}
        </div>
      </div>
    </section>
  )
}
