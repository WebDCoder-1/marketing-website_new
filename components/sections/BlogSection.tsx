"use client"

import { useEffect, useRef } from "react"
import useOnScreen from "@/hooks/useOnScreen"
import useScrollActive from "@/hooks/useScrollActive"
import ComingSoon1 from "@/public/assets/blog/coming-soon-1.jpg"
import ComingSoon2 from "@/public/assets/blog/coming-soon-2.jpg"
import SpaceCat from "@/public/assets/blog/space-cat.webp"
import HeadsUp from "@/public/assets/blog/headsup.jpg"
import { useSectionStore } from "@/store/section"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"
import { StaticImageData } from "next/image"
import { RoughNotation } from "react-rough-notation"
import BlogCard from "../BlogCard"

export default function BlogSection() {
  gsap.registerPlugin(ScrollTrigger)
  const sectionRef = useRef(null)

  const elementRef = useRef<HTMLDivElement>(null)
  const isOnScreen = useOnScreen(elementRef)

  useEffect(() => {
    const q = gsap.utils.selector(sectionRef)

    gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        scrub: true,
        onEnter: () => {
          gsap.fromTo(
            q(".qoutes-animation"),
            {
              y: "-200%",
            },
            {
              y: 0,
            }
          )
        },
      },
    })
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
      className="h-full bg-baseBackground py-14 px-10 lg:px-[5%]"
    >
      <div className="w-full max-w-[1100px] h-full m-auto flex flex-col items-center gap-14">
        <div className="w-[80%] md:w-full flex flex-col gap-8 items-center">
          <RoughNotation
            type="underline"
            strokeWidth={2}
            color="hsl(157, 87%, 41%)"
            order={1}
            show={isOnScreen}
          >
            <div className="text-xl md:text-4xl tracking-tight font-medium w-fit dark:text-accentColor">
              Blog
            </div>
          </RoughNotation>
          <div ref={elementRef} className="overflow-hidden flex flex-col gap-1">
            <div className="qoutes-animation mx-auto text-center text-sm dark:text-white flex flex-col items-center font-normal">
              I document my journey by writing blog posts about my projects and
              experiences.
            </div>
            <div className="qoutes-animation mx-auto text-center text-sm dark:text-white flex flex-col items-center font-normal">
              <div>Check out some of my latest entries below. 🚀</div>
            </div>
          </div>
        </div>

        <div className="md:w-full pt-4 pb-10 flex flex-col items-start gap-6">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} item={blog} />
          ))}
        </div>
      </div>
    </section>
  )
}

export interface BlogContent {
  type: "paragraph" | "heading" | "image"
  text?: string
  src?: any
}

export interface Blog {
  id: number
  title: string
  description: string
  image: StaticImageData
  publishAt: string
  link: string
  slug: string
  content: BlogContent[]
}

export const blogs: Blog[] = [
  {
    id: 1,
    title: "The Mystery of React Children Re-rendering",
    description:
      "Component rendering is important for the overall performance of the app. So, although it seems simple, I want to share the complex children render logic.",
    image: SpaceCat,
    publishAt: "2024, March 10",
    link: "",
    slug: "master",

    content: [
    {
      type: "paragraph",
      text: "React rendering can be confusing when dealing with children. Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae similique sequi ex quisquam ullam corrupti neque dolores ad provident magnam? Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt scelerisque lectus sollicitudin interdum. Maecenas ac varius magna. In at purus cursus, ultricies diam id, maximus diam. Vivamus sodales facilisis odio. Integer at turpis at leo pulvinar lacinia. Duis turpis leo, aliquet ac aliquet ut, accumsan quis diam. Etiam pulvinar quam quis ipsum ornare dignissim. Aliquam quis mattis diam. Sed molestie augue et mi interdum tristique. Nullam congue mi vel sapien ultrices, a auctor neque convallis. Nullam sit amet lacus nec massa pellentesque blandit ut eu massa. Duis tincidunt, ex nec posuere bibendum, eros leo laoreet augue, eu eleifend diam augue quis nulla. Vivamus finibus venenatis tempor. Pellentesque quis iaculis quam. Nam maximus felis vitae massa ullamcorper, at rhoncus arcu egestas. Praesent laoreet felis molestie nibh dapibus, a blandit nisl dictum. Cras vitae porta turpis, a varius tellus. Vivamus viverra tincidunt ipsum in vestibulum. Nulla elementum eros lacus, at fringilla. "
    },

    {
      type: "heading",
      text: "Why React Re-renders"
    },

    {
      type: "paragraph",
      text: "Whenever a parent component updates, React evaluates its children again. Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae similique sequi ex quisquam ullam corrupti neque dolores ad provident magnam? Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt scelerisque lectus sollicitudin interdum. Maecenas ac varius magna. In at purus cursus, ultricies diam id, maximus diam. Vivamus sodales facilisis odio. Integer at turpis at leo pulvinar lacinia. Duis turpis leo, aliquet ac aliquet ut, accumsan quis diam. Etiam pulvinar quam quis ipsum ornare dignissim. Aliquam quis mattis diam. Sed molestie augue et mi interdum tristique. Nullam congue mi vel sapien ultrices, a auctor neque convallis. Nullam sit amet lacus nec massa pellentesque blandit ut eu massa. Duis tincidunt, ex nec posuere bibendum, eros leo laoreet augue, eu eleifend diam augue quis nulla. Vivamus finibus venenatis tempor. Pellentesque quis iaculis quam. Nam maximus felis vitae massa ullamcorper, at rhoncus arcu egestas. Praesent laoreet felis molestie nibh dapibus, a blandit nisl dictum. Cras vitae porta turpis, a varius tellus. Vivamus viverra tincidunt ipsum in vestibulum. Nulla elementum eros lacus, at fringilla. "
    },

    {
      type: "image",
      src: SpaceCat
    },

    {
      type: "paragraph",
      text: "Understanding this behavior can significantly improve performance. Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae similique sequi ex quisquam ullam corrupti neque dolores ad provident magnam? Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt scelerisque lectus sollicitudin interdum. Maecenas ac varius magna. In at purus cursus, ultricies diam id, maximus diam. Vivamus sodales facilisis odio. Integer at turpis at leo pulvinar lacinia. Duis turpis leo, aliquet ac aliquet ut, accumsan quis diam. Etiam pulvinar quam quis ipsum ornare dignissim. Aliquam quis mattis diam. Sed molestie augue et mi interdum tristique. Nullam congue mi vel sapien ultrices, a auctor neque convallis. Nullam sit amet lacus nec massa pellentesque blandit ut eu massa. Duis tincidunt, ex nec posuere bibendum, eros leo laoreet augue, eu eleifend diam augue quis nulla. Vivamus finibus venenatis tempor. Pellentesque quis iaculis quam. Nam maximus felis vitae massa ullamcorper, at rhoncus arcu egestas. Praesent laoreet felis molestie nibh dapibus, a blandit nisl dictum. Cras vitae porta turpis, a varius tellus. Vivamus viverra tincidunt ipsum in vestibulum. Nulla elementum eros lacus, at fringilla. "
    }
  ]
    
  },
  {
    id: 2,
    title: "Testing 1",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae similique sequi ex quisquam ullam corrupti neque dolores ad provident magnam?",
    image: ComingSoon1,
    publishAt: "2024, March 10",
    link: "",
    slug: "testing-1",
    content: [
    {
      type: "paragraph",
      text: "React rendering can be confusing when dealing with children. Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae similique sequi ex quisquam ullam corrupti neque dolores ad provident magnam? Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt scelerisque lectus sollicitudin interdum. Maecenas ac varius magna. In at purus cursus, ultricies diam id, maximus diam. Vivamus sodales facilisis odio. Integer at turpis at leo pulvinar lacinia. Duis turpis leo, aliquet ac aliquet ut, accumsan quis diam. Etiam pulvinar quam quis ipsum ornare dignissim. Aliquam quis mattis diam. Sed molestie augue et mi interdum tristique. Nullam congue mi vel sapien ultrices, a auctor neque convallis. Nullam sit amet lacus nec massa pellentesque blandit ut eu massa. Duis tincidunt, ex nec posuere bibendum, eros leo laoreet augue, eu eleifend diam augue quis nulla. Vivamus finibus venenatis tempor. Pellentesque quis iaculis quam. Nam maximus felis vitae massa ullamcorper, at rhoncus arcu egestas. Praesent laoreet felis molestie nibh dapibus, a blandit nisl dictum. Cras vitae porta turpis, a varius tellus. Vivamus viverra tincidunt ipsum in vestibulum. Nulla elementum eros lacus, at fringilla. "
    },

    {
      type: "heading",
      text: "Why React Re-renders"
    },

    {
      type: "paragraph",
      text: "Whenever a parent component updates, React evaluates its children again.Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae similique sequi ex quisquam ullam corrupti neque dolores ad provident magnam? Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt scelerisque lectus sollicitudin interdum. Maecenas ac varius magna. In at purus cursus, ultricies diam id, maximus diam. Vivamus sodales facilisis odio. Integer at turpis at leo pulvinar lacinia. Duis turpis leo, aliquet ac aliquet ut, accumsan quis diam. Etiam pulvinar quam quis ipsum ornare dignissim. Aliquam quis mattis diam. Sed molestie augue et mi interdum tristique. Nullam congue mi vel sapien ultrices, a auctor neque convallis. Nullam sit amet lacus nec massa pellentesque blandit ut eu massa. Duis tincidunt, ex nec posuere bibendum, eros leo laoreet augue, eu eleifend diam augue quis nulla. Vivamus finibus venenatis tempor. Pellentesque quis iaculis quam. Nam maximus felis vitae massa ullamcorper, at rhoncus arcu egestas. Praesent laoreet felis molestie nibh dapibus, a blandit nisl dictum. Cras vitae porta turpis, a varius tellus. Vivamus viverra tincidunt ipsum in vestibulum. Nulla elementum eros lacus, at fringilla. "
    },

    {
      type: "image",
      src: SpaceCat
    },

    {
      type: "paragraph",
      text: "Understanding this behavior can significantly improve performance. Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae similique sequi ex quisquam ullam corrupti neque dolores ad provident magnam? Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt scelerisque lectus sollicitudin interdum. Maecenas ac varius magna. In at purus cursus, ultricies diam id, maximus diam. Vivamus sodales facilisis odio. Integer at turpis at leo pulvinar lacinia. Duis turpis leo, aliquet ac aliquet ut, accumsan quis diam. Etiam pulvinar quam quis ipsum ornare dignissim. Aliquam quis mattis diam. Sed molestie augue et mi interdum tristique. Nullam congue mi vel sapien ultrices, a auctor neque convallis. Nullam sit amet lacus nec massa pellentesque blandit ut eu massa. Duis tincidunt, ex nec posuere bibendum, eros leo laoreet augue, eu eleifend diam augue quis nulla. Vivamus finibus venenatis tempor. Pellentesque quis iaculis quam. Nam maximus felis vitae massa ullamcorper, at rhoncus arcu egestas. Praesent laoreet felis molestie nibh dapibus, a blandit nisl dictum. Cras vitae porta turpis, a varius tellus. Vivamus viverra tincidunt ipsum in vestibulum. Nulla elementum eros lacus, at fringilla. "
    }
  ]
  },
  {
    id: 3,
    title: "Testing 2",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae similique sequi ex quisquam ullam corrupti neque dolores ad provident magnam?",
    image: ComingSoon2,
    publishAt: "2024, January 15",
    link: "",
    slug: "testing-2",
    content: [
    {
      type: "paragraph",
      text: "React rendering can be confusing when dealing with children."
    },

    {
      type: "heading",
      text: "Why React Re-renders"
    },

    {
      type: "paragraph",
      text: "Whenever a parent component updates, React evaluates its children again."
    },

    {
      type: "image",
      src: SpaceCat
    },

    {
      type: "paragraph",
      text: "Understanding this behavior can significantly improve performance."
    }
  ]
  },
  {
    id: 4,
    title: "Tesing 3",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae similique sequi ex quisquam ullam corrupti neque dolores ad provident magnam? ",
    image: HeadsUp,
    publishAt: "2026, February 10",
    link: "",
    slug: "testing-3",
    content: [
          {
      type: "paragraph",
      text: "React rendering can be confusing when dealing with children."
    },

    {
      type: "heading",
      text: "Why React Re-renders"
    },

    {
      type: "paragraph",
      text: "Whenever a parent component updates, React evaluates its children again."
    },

    {
      type: "image",
      src: SpaceCat
    },

    {
      type: "paragraph",
      text: "Understanding this behavior can significantly improve performance."
    }
    ],
  },
  
]
