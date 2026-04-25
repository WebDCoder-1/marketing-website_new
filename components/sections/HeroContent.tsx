import { useEffect, useRef } from "react"
import HeroMan from "@/public/assets/hero/hero-man.png"
import { ArrowRightIcon } from "@radix-ui/react-icons"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"
import { Libre_Baskerville } from "next/font/google"
import Image from "next/image"
import Link from "next/link"

const libre = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["italic"],
})

export default function HeroContent() {
  const sectionRef = useRef(null)
  const q = gsap.utils.selector(sectionRef)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const textAnimationTimeline = gsap.timeline({
      defaults: { stagger: 0.2, duration: 0.2 },
    })

    textAnimationTimeline.fromTo(
      q(".text-animation"),
      {
        y: 100,
      },
      {
        y: 0,
      }
    )
    textAnimationTimeline.fromTo(
      ".bio-animation ",
      {
        scale: 0,
      },
      {
        scale: 1,
        ease: "back",
        duration: 0.1,
      }
    )
    textAnimationTimeline.fromTo(
      ".contact_me_btn ",
      {
        y: 100,
        alpha: 0,
      },
      {
        y: 0,
        alpha: 1,
        ease: "back",
        duration: 0.2,
      }
    )
  }, [q])

  return (
    <div
      ref={sectionRef}
      className="max-w-xl sm:max-w-2xl md:max-w-3xl lg:max-w-7xl text-left m-auto w-full flex justify-between items-center"
    >
      <div className="flex flex-col justify-center items-start">
        <div className="overflow-hidden">
          <div className="text-animation dark:bg-[linear-gradient(#fff,rgba(255,255,255,.6))] inline-block text-black dark:text-transparent bg-clip-text leading-none text-[1.5rem] md:text-[3rem] font-semibold text-left">
            <span className="text-rose-600">Marketing</span> &{" "}
            <span className="text-emerald-400">Development</span>
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="text-animation mt-3 text-xl md:text-[2rem] pr-3 font-regular text-left dark:bg-[linear-gradient(#fff,rgba(255,255,255,.6))] dark:text-transparent bg-clip-text">
            <span className={`inline-block leading-[1.2]`}>
              beyond the <i className={libre.className}>ordinary</i>
            </span>{" "}
          </div>
        </div>
        <div className="overflow-hidden">
          <div className="text-animation mt-5 z-30 text-left text-sm dark:bg-[linear-gradient(#fff,rgba(255,255,255,.6))] inline-block text-black dark:text-transparent bg-clip-text leading-1">
            We partner with brands and B2B companies to design websites that
            don’t just look great but also drive conversions.
          </div>
        </div>

        {/* <div className="bio-animation dark:bg-[linear-gradient(#fff,rgba(255,255,255,.6))] inline-block text-black dark:text-transparent bg-clip-text text-md md:text-lg">
          Where creativity meets functionality.
        </div> */}

        <Link
          href="#contact"
          aria-label="Contact Me"
          className="contact_me_btn bg-rose-500 hover:bg-rose-600 rounded-md px-4 py-3 shadow-md mt-[2rem] md:mt-[2rem] group flex items-center gap-2"
        >
          <div className="dark:text-white text-white relative z-[3] text-md">
            Let&#39;s Talk
          </div>
          <div className="sr-only">Let&#39;s Talk</div>
          <div className="contact_me_btn_overlay group-hover:opacity-100" />
          <div className="relative group overflow-hidden w-4 z-[3]">
            <div className="flex group-hover:animate-animate-frame-contact-me-btn-icon translate-x-[-100%]">
              <ArrowRightIcon className="text-white flex-none relative z-[3]" />
              <ArrowRightIcon className="text-white flex-none relative z-[3]" />
            </div>
          </div>
        </Link>
      </div>
      <div className="hero-main-image">
        <Image
          className="select-none pointer-events-none max-w-[35rem]"
          alt="hero-background"
          src={HeroMan}
          priority
          aria-label="Hero Background Illustration"
        />
      </div>
    </div>
  )
}
