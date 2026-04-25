"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"
import SocialLinks from "../SocialLinks"
import HeroContent from "./HeroContent"

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current,
        { backgroundSize: "100%" },
        {
          backgroundSize: "500%",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top", // when hero hits top of viewport
            end: "bottom top", // until hero bottom is at center of viewport
            scrub: true, // smooth scrubbing
          },
        }
      )
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="w-full flex relative z-[50] min-h-screen bg-baseBackground pt-[4.5rem] bg-[url('/assets/hero/banner1.webp')] bg-cover bg-center"
    >
      <HeroContent />
      <SocialLinks />
    </section>
  )
}
