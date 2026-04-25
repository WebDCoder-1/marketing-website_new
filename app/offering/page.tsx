"use client"

import React from "react"
import { useEffect, useRef } from "react"
import useScrollActive from "@/hooks/useScrollActive"
import { TechStackData, offerings } from "@/public/assets/content/offerings"
import { useSectionStore } from "@/store/section"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"
import { Libre_Baskerville } from "next/font/google"
import Image from "next/image"
import SplitType from "split-type"
import AnimatedCard from "@/components/AnimatedCard"

const libre = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
})

export default function Offerings() {
  gsap.registerPlugin(ScrollTrigger)

  const sectionRef = useRef(null)

  useEffect(() => {
    const q = gsap.utils.selector(sectionRef)

    new SplitType(q(".title"), {
      types: "chars",
      tagName: "span",
    })

    gsap.fromTo(
      q(".title .char"),
      {
        y: -50,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power1.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: q(".title"),
          start: "top bottom",
          end: "bottom center",
          scrub: true,
        },
      }
    )
  }, [])

  // Set Active Session
  const OfferingsOnView = useScrollActive(sectionRef)
  const { setSection } = useSectionStore()

  useEffect(() => {
    OfferingsOnView ? setSection("#offerings") : setSection("#home")
  }, [OfferingsOnView, setSection])

  useEffect(() => {
    const q = gsap.utils.selector(sectionRef)
    const cards = q(".offering-card")

    // Set initial state
    gsap.set(cards, { y: 20 })

    ScrollTrigger.matchMedia({
      // Large screens (lg: 1024px and up): 4 columns
      "(min-width: 1024px)": function () {
        cards.forEach((card, index) => {
          const columnIndex = index % 4
          const yOffset = 20 + columnIndex * 30

          gsap.to(card, {
            y: yOffset,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top+=100",
              toggleActions: "play none none none",
            },
          })
        })
      },

      // Medium screens (md: 768px to 1023px): 3 columns
      "(min-width: 768px) and (max-width: 1023px)": function () {
        cards.forEach((card, index) => {
          const columnIndex = index % 3
          const yOffset = 20 + columnIndex * 50

          gsap.to(card, {
            y: yOffset,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top center",
              scrub: true,
              toggleActions: "play none none none",
            },
          })
        })
      },

      // Small screens (under 768px): Disable offset
      "(max-width: 767px)": function () {
        gsap.set(cards, { y: 0 })
      },
    })
  }, [])

  return (
    <section
      ref={sectionRef}
      id="offerings"
      className="relative h-full bg-gray-100 bg-[linear-gradient(#ffffff, #374a7a, #1e3224)] overflow-hidden py-[8rem] px-10 lg:px-[5%]"
    >
      <div className="w-full max-w-xl sm:max-w-2xl md:max-w-3xl lg:max-w-7xl h-full m-auto gap-24">
        <div className="relative tracking-tight mx-auto flex flex-col gap-1 items-center font-medium w-fit dark:text-black max-w-[80%] md:max-w-[70%] leading-none text-center">
          <h3 className="text-[1.5rem] md:text-[3rem] z-[1] title">
            Comprehensive Solutions Tailored to{" "}
            <i className={`${libre.className} text-emerald-500`}>Your Growth</i>
          </h3>
          <div className="relative">
            <p className="relative text-md md:text-lg italic font-light text-center inline-block px-4 py-2 border border-gray-200 rounded-full mt-4 bg-white z-[1]">
              Helping your business thrive with solutions built around your
              unique goals.
            </p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 657 359"
              fill="none"
              className="opacity-20 w-[80%] absolute bottom-[calc(50%-5px)] -left-[12rem] z-[0] hidden md:inline-block"
            >
              <path
                d="M0.972656 0V124.998C0.972656 133.835 8.1361 140.998 16.9727 140.998H78.9708C87.8073 140.998 94.9708 148.161 94.9708 156.998V341.994C94.9708 350.83 102.134 357.993 110.971 357.993H656.765"
                stroke="currentColor"
              ></path>
            </svg>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="231"
              height="294"
              viewBox="0 0 231 294"
              fill="none"
              className="opacity-20 w-[60%] absolute top-[calc(50%+5px)] -right-[12rem] z-[0] hidden md:inline-block"
            >
              <path
                d="M229.953 293.116V16.9941C229.953 8.15759 222.789 0.994141 213.953 0.994141H0.387207"
                stroke="currentColor"
              ></path>
            </svg>
          </div>
        </div>
        <div className="w-full my-[3rem] grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10 md:gap-1 lg:gap-5">
          {offerings.map((offering) => {
            return (
              <AnimatedCard
                key={offering.id}
                className="group relative pt-[1.5rem] flex-1 flex flex-col pb-[13rem] offering-card"
              >
                <span className="absolute text-[8rem] font-bold -top-[3.5rem] -left-[1.5rem] opacity-[0.04]">
                  {offering.id.toString().length < 2 ? "0" : ""}
                  {offering.id}
                </span>
                {offering.icon &&
                  (typeof offering.icon === "function"
                    ? offering.icon({ className: "mb-[1rem]" })
                    : null)}
                <h3 className="text-2xl font-bold text-black/80">
                  {offering.title} <br />
                  <i className={`${libre.className}`}>{offering.titleItalic}</i>
                </h3>
                <p className="text-black/80 mt-2 text-sm">
                  {offering.description}
                </p>
                <Image
                  src={offering.image}
                  alt={offering.title}
                  width={400}
                  height={400}
                  className="shadow-xl absolute transition-all duration-1000 ease-in-out group-hover:bottom-0 group-hover:right-0 group-hover:rounded-none -bottom-[1rem] -right-[4rem] rounded-[1.5rem] select-none pointer-events-none"
                />
              </AnimatedCard>
            )
          })}
        </div>

        <TechStack />
      </div>
    </section>
  )
}

const TechStack = () => {
  return (
    <div className="w-full inline-flex gap-20 flex-nowrap lg:overflow-hidden mt-[4.5rem]">
      <div className="flex items-center gap-[5.25rem] justify-center animate-infinite-scroll">
        {TechStackData.map((tech) => {
          const Icon = tech.icon
          return (
            <div className="flex items-center gap-2" key={tech.name}>
              <Icon className="w-[32px] h-[32px] stroke-black dark:stroke-gray-600 " />
              <div className="dark:text-gray-600 text-md font-medium whitespace-nowrap">
                {tech.name}
              </div>
            </div>
          )
        })}
      </div>

      <div
        className="flex items-center gap-[5.25rem] justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll"
        aria-hidden="true"
      >
        {TechStackData.map((tech) => {
          const Icon = tech.icon
          return (
            <div
              key={tech.name.replace(/ /g, "-")}
              className="flex items-center gap-2"
            >
              <Icon className="w-[32px] h-[32px] stroke-black dark:stroke-gray-600 " />
              <div className="dark:text-gray-600 text-md font-medium whitespace-nowrap">
                {tech.name}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
