"use client"

import { useEffect, useRef } from "react"
import useScrollActive from "@/hooks/useScrollActive"
import { useSectionStore } from "@/store/section"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"
import Link from "next/link"

export default function ContactSection() {
  gsap.registerPlugin(ScrollTrigger)
  const sectionRef = useRef(null) 

  useEffect(() => {
    const q = gsap.utils.selector(sectionRef)

    gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        scrub: true,
        onEnter: () => {
          gsap.fromTo(
            q(".title-animation"),
            {
              y: "200%",
            },
            {
              y: 0,
            }
          )

          gsap.fromTo(
            q(".end-title"),
            { scale: 0 },
            { scale: 1, ease: "back.inOut" }
          )
        },
      },
    })
  }, [])

  // Set Active Session

  const contactSectionOnView = useScrollActive(sectionRef)

  const { setSection } = useSectionStore()

  useEffect(() => {
    contactSectionOnView && setSection("#contact")
  }, [contactSectionOnView, setSection])

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="max-h-max bg-gray-100 dark:bg-[#161D1F] py-[140px] px-10 lg:px-[5%]"
    >
      <div className="w-full max-w-[1100px] h-full m-auto flex flex-col gap-40 items-center">
        <div className="flex flex-col items-center gap-2">
          <div className="overflow-hidden">
            <div className="title-animation dark:text-white text-lg">
              Want to collaborate?
            </div>
          </div>
          <div className="overflow-hidden">
            <div className="title-animation text-5xl navlink text-accentColor">
              Contact me!
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full items-start">
          <div className="bg-white dark:bg-[#1e2527] p-8 rounded-2xl shadow-lg flex flex-col gap-5">
    <h3 className="text-2xl font-semibold text-accentColor">
      Send a Message
    </h3>

    <input
      type="text"
      placeholder="Your Name"
      className="p-3 rounded-lg border outline-none dark:bg-[#161D1F] dark:text-white"
    />

    <input
      type="email"
      placeholder="Your Email"
      className="p-3 rounded-lg border outline-none dark:bg-[#161D1F] dark:text-white"
    />

    <input
      type="text"
      placeholder="Phone Number"
      className="p-3 rounded-lg border outline-none dark:bg-[#161D1F] dark:text-white"
    />

    <textarea
      rows={5}
      placeholder="Your Message"
      className="p-3 rounded-lg border outline-none resize-none dark:bg-[#161D1F] dark:text-white"
    />

    <button className="bg-accentColor text-white py-3 rounded-lg hover:scale-105 transition">
      Send Message
    </button>
  </div>


  {/* RIGHT SIDE */}
  <div className="flex flex-col gap-8">

    <div className="title-animation dark:text-gray-300 text-lg leading-relaxed">
      I’m always excited to connect with professionals and potential collaborators.
      Whether you have a project idea or just want to say hello — reach out anytime.
    </div>

    <div className="flex flex-wrap gap-4">

      <Link
        href=""
        target="_blank"
        className="px-5 py-3 border rounded-full hover:border-accentColor dark:text-white"
      >
        Linkedin
      </Link>

      <Link
        href=""
        target="_blank"
        className="px-5 py-3 border rounded-full hover:border-accentColor dark:text-white"
      >
        Twitter
      </Link>

      <Link
        href="https://github.com"
        target="_blank"
        className="px-5 py-3 border rounded-full hover:border-accentColor dark:text-white"
      >
        Github
      </Link>

    </div>

    <div className="end-title dark:text-white pt-6 text-sm">
      Made with ❤️ by WeBuild.dev
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}
