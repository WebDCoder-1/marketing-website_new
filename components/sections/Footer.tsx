"use client"

import { useEffect, useRef } from "react"
import logoDark from "@/public/assets/images/logos/logo-dark.png"
import { gsap } from "gsap"
import { Libre_Baskerville } from "next/font/google"
import Image from "next/image"

const libre = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
})

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".footer-item", {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom",
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo & Description */}
        <div className="footer-item">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Image
              src={logoDark}
              alt="PeppyPixels Logo"
              width={180}
              height={50}
            />
            {/* PeppyPixels<span className="text-rose-400">.</span> */}
          </h2>
          <p className="mt-4 text-gray-400">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Possimus
            eum cupiditate aliquid, quos blanditiis voluptates placeat saepe
            eligendi? Cum fugit eaque autem rerum numquam tempora illum quas ad
            eligendi natus!
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-item">
          <h3 className="text-lg font-semibold mb-4">Quick Link</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white">
              <a href="/">Home</a>
            </li>
            <li className="hover:text-white">
              <a href="/about">About us</a>
            </li>
            <li className="hover:text-white">
              <a href="/offering">Offerings</a>
            </li>
            <li className="hover:text-white">
              <a href="/projects">Projects</a>
            </li>
            <li className="hover:text-white">
              <a href="/blog">Blogs</a>
            </li>
          </ul>
        </div>

        {/* Useful Links */}
        <div className="footer-item">
          <h3 className="text-lg font-semibold mb-4">Useful Link</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white">
              <a href="#">Team</a>
            </li>
            <li className="hover:text-white">
              <a href="#">FAQ</a>
            </li>
            <li className="hover:text-white">
              <a href="#">Testimonial</a>
            </li>
            <li className="hover:text-white">
              <a href="/contact">Contact</a>
            </li>
            <li className="hover:text-white">
              <a href="#">
                Career{" "}
                <span
                  className={`${libre.className} text-rose-600 hover:text-emerald-600 font-normal italic`}
                >
                  {" "}
                  (We&apos;re hiring!)
                </span>
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-item">
          <h3 className="text-lg font-semibold mb-4">Reach us</h3>
          <p className="text-gray-400">
            210, Willyand, Virginia, United States
          </p>
          <p className="mt-2 text-gray-400">hello@peppypixels.com</p>
          <p className="mt-2 text-gray-400">+91 707 797 0462</p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500">
        {new Date().getFullYear()} © All rights reserved by{" "}
        <span className="text-emerald-600">PeppyPixels.</span>
      </div>
    </footer>
  )
}

export default Footer
