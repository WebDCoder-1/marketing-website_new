"use client"

import { useParams } from "next/navigation"
import { blogs } from "@/components/sections/BlogSection"
import Image from "next/image"

export default function BlogDetails() {

  const params = useParams()
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug

  const details = blogs.find((blog) => blog.slug === slug)

  if (!details) return <div>Blog not found</div>

  return (

    <div className="min-h-screen py-16">

      <article className="max-w-3xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-4">
          {details.title}
        </h1>
        <p className="text-gray-500 mb-8">
          {details.publishAt}
        </p>
        <Image
          src={details.image}
          alt={details.title}
          className="rounded-xl mb-10"
        />
        <div className="space-y-6 text-lg leading-relaxed">
          {details.content.map((block, i) => {
            if (block.type === "paragraph") {
              return <p key={i}>{block.text}</p>
            }
            if (block.type === "heading") {
              return (
                <h2 key={i} className="text-2xl font-semibold mt-8">
                  {block.text}
                </h2>
              )
            }
            if (block.type === "image") {
              return (
                <Image
                  key={i}
                  src={block.src}
                  alt=""
                  className="rounded-lg my-8"
                />
              )
            }
          })}
        </div>
      </article>
    </div>
  )
}