"use client"

import Link from "next/link"

type Breadcrumb = {
  label: string
  href?: string
}

interface PageHeaderProps {
  title: string
  highlight?: string
  description?: string
  breadcrumbs: Breadcrumb[]
}

export default function PageHeader({
  title,
  highlight,
  description,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 mt-12">
      {/* Title + Description */}
      <div className="relative tracking-tight font-light w-fit text-white leading-none">
        <h3 className="text-[1.5rem] md:text-[3rem] z-[1]">
          {title}{" "}
          {highlight && <span className="text-accentColor">{highlight}</span>}
        </h3>
        {description && (
          <p className="text-sm md:text-base text-gray-300">{description}</p>
        )}
      </div>

      {/* Breadcrumbs */}
      <nav className="breadcrumbs text-sm text-gray-400 flex items-center gap-2">
        {breadcrumbs.map((bc, idx) => {
          const isLast = idx === breadcrumbs.length - 1
          return (
            <span key={idx} className="flex items-center gap-2">
              {bc.href && !isLast ? (
                <Link
                  href={bc.href}
                  className="hover:text-accentColor transition-colors"
                >
                  {bc.label}
                </Link>
              ) : (
                <span className="text-gray-500">{bc.label}</span>
              )}
              {!isLast && <span>&gt;</span>}
            </span>
          )
        })}
      </nav>
    </div>
  )
}
