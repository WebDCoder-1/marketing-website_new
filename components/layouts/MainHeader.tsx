"use client"

import { useEffect, useRef } from "react"
import navlinks from "@/lib/navConfig"
import { cn } from "@/lib/utils"
import logoDark from "@/public/assets/images/logos/logo-dark.png"
import logoLight from "@/public/assets/images/logos/logo-light.png"
import { useSectionStore } from "@/store/section"
import gsap from "gsap"
import { useTheme } from "next-themes"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
// import ResumeBtn from "../ResumeBtn"
// import ThemeSwitch from "../ThemeSwitch"
import MobileNav from "./MobileNav"

export default function Header() {
  const headerRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { top: -120 },
      { top: 0, duration: 0.7, delay: 2.2, ease: "Power0.easeNone" }
    )
  }, [])

  const { section } = useSectionStore()
  const { theme } = useTheme()
  const pathname = usePathname()

  return (
    <header
      ref={headerRef}
      className="fixed z-[100] top-0 left-0 right-0 bg-transparent"
    >
      <div className="w-full h-auto min-h-[4.5rem] flex items-center px-[5%]">
        <div
          className={`w-full md:w-[60%] mx-auto grid items-center grid-cols-8 md:grid-cols-6 pl-6 pr-2 rounded-full ${section === "#project" || section === "#offerings" ? "bg-[rgba(7,10,58,0.1)] dark:bg-[rgba(24,11,81,0.1)]" : "bg-[rgba(0,0,0,0.2)] dark:bg-[rgba(255,255,255,.2)]"} ${pathname !== "/" ? "dark:bg-[rgba(255,255,255,1)] shadow-lg" : ""} backdrop-blur-md`}
        >
          <div className="col-span-1">
            <Link href="/" className="text-xl">
              {pathname === "/" ? (
                // Homepage → your old logic
                theme === "dark" ? (
                  <Image
                    src={
                      section === "#project" || section === "#offerings"
                        ? logoLight
                        : logoDark
                    }
                    alt="logo"
                    width={120}
                    height={40}
                  />
                ) : (
                  <Image src={logoDark} alt="logo" width={120} height={40} />
                )
              ) : (
                // Not homepage → always show Light logo
                <Image src={logoLight} alt="logo" width={120} height={40} />
              )}
            </Link>
          </div>
          <div className=" col-span-4 hidden md:block m-auto">
            <div className="flex gap-[1.8rem] items-center">
              {navlinks.map((link) => (
                <Link
                  data-active={link.hash === section}
                  key={link.title}
                  href={link.href}
                  className={cn(
                    "navlink hover:text-accentColor dark:hover:text-accentColor text-white",
                    (section === "#project" || section === "#offerings") &&
                      "dark:text-black",
                    pathname !== "/" && "text-black dark:text-black"
                  )}
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </div>
          <div className="col-span-1 flex items-center justify-end gap-2 md:gap-10">
            {/* <ResumeBtn /> */}
            {/* <ThemeSwitch /> */}
            <button className="px-4 py-1.5 rounded-full bg-accentColor text-white font-medium hover:scale-105 transition-transform">
              Let&apos;s Talk
            </button>
            {/* <ThemeSwitch /> */}
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  )
}
