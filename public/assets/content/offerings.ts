import SEOIcon from "@/public/assets/svg/seo.svg";
import SEMIcon from "@/public/assets/svg/sem.svg";
import SoftwareIcon from "@/public/assets/svg/software.svg";
import SocialMediaIcon from "@/public/assets/svg/social-media.svg";

import TypescriptIcon from "@/public/assets/svg/techstack/typescript.svg";
import ReactIcon from "@/public/assets/svg/techstack/react.svg";
import FirebaseIcon from "@/public/assets/svg/techstack/firebase.svg";
import NextjsIcon from "@/public/assets/svg/techstack/next.svg";
import TailwindIcon from "@/public/assets/svg/techstack/tailwind.svg";
import JavascriptIcon from "@/public/assets/svg/techstack/javascript.svg";
import GraphQlIcon from "@/public/assets/svg/techstack/graphql.svg";
// import { FC, SVGProps } from "react";


// Define a type for the icon component
// type IconType = FC<SVGProps<SVGSVGElement>>;

export const offerings = [
  {
    "id": 1,
    "title": "Search Engine",
    "titleItalic": "Optimization",
    "description": "Improving website visibility and search engine rankings through comprehensive keyword research, on-page and off-page optimization, and ongoing performance analysis to ensure your business stands out in a competitive digital landscape.",
    "icon": SEOIcon,
    "image": "/assets/images/offerings/seo.webp"
  },
  {
    "id": 2,
    "title": "Search Engine",
    "titleItalic": "Marketing",
  "description": "Creating targeted advertising campaigns to increase visibility on search engines, driving qualified traffic and maximizing your return on investment through continuous monitoring and optimization.",
  "icon": SEMIcon,
  "image": "/assets/images/offerings/sem.jpg"
  },
  {
    "id": 3,
    "title": "Software",
    "titleItalic": "Consultancy",
  "description": "Providing expert advice and tailored solutions for software development projects, ensuring successful delivery, scalability, and alignment with your business objectives from start to finish.",
  "icon": SoftwareIcon,
  "image": "/assets/images/offerings/software.jpg"
  },
  {
    "id": 4,
    "title": "Social Media",
    "titleItalic": "Marketing",
  "description": "Crafting effective social media strategies to enhance brand presence, engage your target audience, and drive measurable results through creative content and data-driven campaign management.",
  "icon": SocialMediaIcon,
  "image": "/assets/images/offerings/social-media.webp"
},
{
    "id": 5,
    "title": "Lorem Ipsum",
    "titleItalic": "Dolor",
  "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "icon": SocialMediaIcon,
  "image": "/assets/images/offerings/social-media.webp"
},
{    "id": 6,
    "title": "Lorem Ipsum",
    "titleItalic": "Dolor",
  "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "icon": SocialMediaIcon,
  "image": "/assets/images/offerings/social-media.webp"
},
{    "id": 7,
    "title": "Lorem Ipsum",
    "titleItalic": "Dolor",
  "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "icon": SocialMediaIcon,
  "image": "/assets/images/offerings/social-media.webp"
},{    "id": 8,
    "title": "Lorem Ipsum",
    "titleItalic": "Dolor",
  "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "icon": SocialMediaIcon,
  "image": "/assets/images/offerings/social-media.webp"
}
]

export const TechStackData = [{
    "name": "React",
    "icon":  ReactIcon
    
}, {
    "name": "Next.js",
    "icon": NextjsIcon
}, {
    "name": "TypeScript",
    "icon": TypescriptIcon
}, {
    "name": "JavaScript",
    "icon": JavascriptIcon
}, {
    "name": "Tailwind CSS",
    "icon": TailwindIcon
}, {
    "name": "GraphQL",
    "icon": GraphQlIcon
}, {
    "name": "Firebase",
    "icon": FirebaseIcon
}]

// const iconMap = {
//   "@/public/assets/svg/seo.svg": SEOIcon,
//   "@/public/assets/svg/sem.svg": SEMIcon,
//   "@/public/assets/svg/software.svg": SoftwareIcon,
//   "@/public/assets/svg/social-media.svg": SocialMediaIcon,
// };

// export type IconKey = keyof typeof iconMap;