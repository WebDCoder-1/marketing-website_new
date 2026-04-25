import { useEffect, useRef } from "react"
import gsap from "gsap"

interface AnimatedCardProps {
  children: React.ReactNode
  lines?: number // number of lines (default: 8)
  className?: string
}

export default function AnimatedCard({
  children,
  lines = 4,
  className = "",
}: AnimatedCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!cardRef.current) return

    const linesEl = cardRef.current.querySelectorAll<HTMLElement>(".card-line")

    // Set initial state (all filled)
    gsap.set(linesEl, { height: "100%" })

    // Timeline for both directions
    const tl = gsap.timeline({ paused: true }).to(linesEl, {
      height: 0,
      duration: 0.2,
      stagger: { amount: 0.2, from: "start" },
      ease: "power4.Out",
    })

    const onEnter = () => tl.play() // forward
    const onLeave = () => tl.reverse() // reverse

    cardRef.current.addEventListener("mouseenter", onEnter)
    cardRef.current.addEventListener("mouseleave", onLeave)

    return () => {
      cardRef.current?.removeEventListener("mouseenter", onEnter)
      cardRef.current?.removeEventListener("mouseleave", onLeave)
    }
  }, [lines])

  return (
    <div
      ref={cardRef}
      className={`relative rounded-lg p-6 shadow-md bg-emerald-500 border border-gray-200 overflow-hidden ${className}`}
    >
      {/* Animated Overlay */}
      <div className="absolute inset-0 flex">
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className="card-line w-full h-full bg-white" />
        ))}
      </div>

      {/* Card Content */}
      <div className="z-10">{children}</div>
    </div>
  )
}
