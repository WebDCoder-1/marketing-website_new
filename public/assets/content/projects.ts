import Ecommerce from "@/public/assets/projects/ecommerce.png"
import FoxTail from "@/public/assets/projects/coming-soon.png"
import Loopy from "@/public/assets/projects/loopy.png"
import MantineBoards from "@/public/assets/projects/mantine-boards.png"
import MiroClone from "@/public/assets/projects/miro-clone.png"
import MotionScape from "@/public/assets/projects/motion-scape.png"
import MusicApp from "@/public/assets/projects/music-app.png"
import PortfolioV2 from "@/public/assets/projects/portfolio-v2.png"
import RealHotel from "@/public/assets/projects/therealhotels.png"
import VSCode from "@/public/assets/projects/vscode.png"
import Marketing from "@/public/assets/projects/marketing.jpg"

import { StaticImageData } from "next/image"

export interface ProjectCardProps {
  id: number | string
  title: string
  desc: string
  image: string | StaticImageData  // 👈 fix here
  tag: string
  link: string
  className?: string
  delay?: number
  triggerOnce?: boolean
}
export const tags = ["All", "SEO", "SMM", "SEM", "Development", "Design"]

export const projects : ProjectCardProps[] = [
  {
    id: 1,
    title: "VSCode Portfolio",
    image: VSCode,
    desc: "My portfolio website styled like VSCode, developed with React and TypeScript.",
    tag: "Development",
    link: "https://www.google.com/"
  },
  {
    id: 2,
    title: "Portfolio V2",
    image: PortfolioV2,
    desc: "A refined and modern showcase of my work, sleek UI and better performance.",
    tag: "Design",
    link: ""
  },
  {
    id: 3,
    title: "Mantine Boards",
    image: MantineBoards,
    desc: "Responsive dashboards built with MantineUI, RemixJS, and modern tooling.",
    tag: "Development",
    link: ""
  },
  {
    id: 4,
    title: "Miro Clone",
    image: MiroClone,
    desc: "A collaborative whiteboard platform for brainstorming and planning.",
    tag: "Development",
    link: ""
  },
  {
    id: 5,
    title: "Loopy",
    image: Loopy,
    desc: "A fun and interactive looping video app built with React.",
    tag: "Development",
    link: ""
  },
  {
    id: 6,
    title: "Music App",
    image: MusicApp,
    desc: "A music streaming app with a sleek interface and powerful features.",
    tag: "Development",
    link: "https://spotify.com"
  },
  {
    id: 7,
    title: "Ecommerce Platform",
    image: Ecommerce,
    desc: "A full-featured ecommerce platform with shopping cart and payment integration.",
    tag: "Development",
    link: ""
  },
  {
    id: 8,
    title: "MotionScape",
    image: MotionScape,
    desc: "A dynamic video editing app with motion graphics capabilities.",
    tag: "Development",
    link: ""
  },
  {
    id: 9,
    title: "The Real Hotels",
    image: RealHotel,
    desc: "A hotel booking website with real-time availability and reviews.",
    tag: "SEO",
    link: ""
  },
  {
    id: 10,
    title: "FoxTail",
    image: FoxTail,
    desc: "A trendy fashion brand website with lookbooks and shopping features.",
    tag: "SMM",
    link: ""
  },
  {
    id: 11,
    title: "Advertising",
    image: Marketing,
    desc: "An advertising website with market tracking and predictions.",
    tag: "SEM",
    link: ""
  },
]